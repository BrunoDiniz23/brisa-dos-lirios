import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";

type Row = Record<string, unknown>;
type TableName = keyof Database["public"]["Tables"];

function createInitialStore(): Record<TableName, Row[]> {
  return {
    admin_emails: [],
    user_roles: [],
    profiles: [],
    shop_settings: [],
    products: [],
    local_suppliers: [],
    product_partnerships: [],
    supplier_sale_shares: [],
    surf_school_settings: [],
    lesson_requests: [],
    teacher_blocks: [],
    orders: [],
    order_items: [],
    posts: [],
    comments: [],
  };
}

// Shared in-memory store for fallback mode (resets on container restart).
const GLOBAL_STORE_KEY = "__brisaMockSupabaseStore";
function getStore(): Record<TableName, Row[]> {
  const g = globalThis as Record<string, unknown>;
  if (!g[GLOBAL_STORE_KEY]) {
    g[GLOBAL_STORE_KEY] = createInitialStore();
  }
  return g[GLOBAL_STORE_KEY] as Record<TableName, Row[]>;
}

const GLOBAL_FILES_KEY = "__brisaMockSupabaseFiles";
function getFiles(): Map<string, Blob> {
  const g = globalThis as Record<string, unknown>;
  if (!g[GLOBAL_FILES_KEY]) {
    g[GLOBAL_FILES_KEY] = new Map<string, Blob>();
  }
  return g[GLOBAL_FILES_KEY] as Map<string, Blob>;
}

function makeUuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function projectRow(store: Record<TableName, Row[]>, table: TableName, row: Row, cols?: string): Row {
  if (!cols || cols.trim() === "*") return { ...row };
  const out: Row = {};
  let i = 0;
  let depth = 0;
  let start = 0;
  const parts: string[] = [];
  while (i < cols.length) {
    const ch = cols[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    else if (ch === "," && depth === 0) {
      parts.push(cols.slice(start, i).trim());
      start = i + 1;
    }
    i++;
  }
  parts.push(cols.slice(start).trim());

  for (const part of parts) {
    if (!part) continue;
    const relMatch = /^([a-z_]+)\((.+)\)$/s.exec(part);
    if (relMatch) {
      const relName = relMatch[1];
      const relCols = relMatch[2];
      if (relName === "order_items" && table === "orders") {
        out[relName] = store.order_items
          .filter((item) => item["order_id"] === row["id"])
          .map((item) => projectRow(store, "order_items", item, relCols));
      } else if (relName === "profiles" && table === "comments") {
        const profile = store.profiles.find((p) => p["id"] === row["user_id"]);
        out[relName] = profile ? projectRow(store, "profiles", profile, relCols) : null;
      } else if (relName === "posts" && table === "comments") {
        const post = store.posts.find((p) => p["id"] === row["post_id"]);
        out[relName] = post ? projectRow(store, "posts", post, relCols) : null;
      }
      continue;
    }
    out[part] = row[part];
  }
  return out;
}

type FilterFn = (row: Row) => boolean;
type OrderSpec = { col: string; ascending: boolean };
type Op = "select" | "insert" | "update" | "delete";

type QueryResult<T = unknown> = {
  data: T;
  error: { message: string } | null;
  count: number | null;
};

class MockQueryBuilder implements PromiseLike<QueryResult> {
  private readonly table: TableName;
  private op: Op = "select";
  private selectCols: string | undefined;
  private selectOpts: { count?: string; head?: boolean } | undefined;
  private payload: Row | Row[] | undefined;
  private filters: FilterFn[] = [];
  private orders: OrderSpec[] = [];
  private maxRows: number | undefined;
  private mode: "many" | "single" | "maybeSingle" = "many";

  constructor(table: TableName) {
    this.table = table;
  }

  select(columns?: string, options?: { count?: string; head?: boolean }) {
    this.selectCols = columns;
    this.selectOpts = options;
    return this;
  }

  insert(values: Row | Row[]) {
    this.op = "insert";
    this.payload = values;
    return this;
  }

  update(values: Row) {
    this.op = "update";
    this.payload = values;
    return this;
  }

  delete() {
    this.op = "delete";
    return this;
  }

  eq(column: string, value: unknown) {
    this.filters.push((row) => row[column] === value);
    return this;
  }

  in(column: string, values: unknown[]) {
    const set = new Set(values);
    this.filters.push((row) => set.has(row[column]));
    return this;
  }

  order(column: string, options?: { ascending?: boolean }) {
    this.orders.push({ col: column, ascending: options?.ascending !== false });
    return this;
  }

  limit(n: number) {
    this.maxRows = n;
    return this;
  }

  single() {
    this.mode = "single";
    return this;
  }

  maybeSingle() {
    this.mode = "maybeSingle";
    return this;
  }

  private execute(): QueryResult {
    const store = getStore();
    const rows = store[this.table];
    if (!rows) return { data: null, error: { message: `Unknown table: ${this.table}` }, count: null };

    const now = new Date().toISOString();

    if (this.op === "insert") {
      const inputs = Array.isArray(this.payload) ? this.payload : this.payload ? [this.payload] : [];
      const inserted: Row[] = inputs.map((item) => {
        const record: Row = {
          id: makeUuid(),
          created_at: now,
          ...(this.table === "posts" ? { updated_at: now, related_product_slugs: [], published: false } : {}),
          ...(this.table === "orders" ? { status: "Novo" } : {}),
          ...(this.table === "comments" ? { hidden: false } : {}),
          ...(this.table === "products" ? { available: true, description: "", sort_order: 0 } : {}),
          ...item,
        };
        rows.push(record);
        return record;
      });
      const projected = inserted.map((r) => projectRow(store, this.table, r, this.selectCols));
      if (this.mode === "single") {
        return projected[0]
          ? { data: projected[0], error: null, count: 1 }
          : { data: null, error: { message: "No rows returned" }, count: 0 };
      }
      if (this.mode === "maybeSingle") {
        return { data: projected[0] ?? null, error: null, count: projected.length };
      }
      return { data: projected, error: null, count: projected.length };
    }

    const matched = rows.filter((r) => this.filters.every((fn) => fn(r)));

    if (this.op === "update") {
      const patch = (this.payload && !Array.isArray(this.payload) ? this.payload : {}) as Row;
      for (const r of matched) {
        Object.assign(r, patch);
        if (this.table === "posts" || this.table === "shop_settings") {
          r["updated_at"] = now;
        }
      }
      const projected = matched.map((r) => projectRow(store, this.table, r, this.selectCols));
      if (this.mode === "single") {
        return projected[0]
          ? { data: projected[0], error: null, count: 1 }
          : { data: null, error: { message: "No rows returned" }, count: 0 };
      }
      return { data: projected, error: null, count: projected.length };
    }

    if (this.op === "delete") {
      const keep = rows.filter((r) => !this.filters.every((fn) => fn(r)));
      store[this.table] = keep;
      return { data: matched, error: null, count: matched.length };
    }

    // SELECT
    const sorted = [...matched];
    if (this.orders.length > 0) {
      sorted.sort((a, b) => {
        for (const { col, ascending } of this.orders) {
          const av = a[col];
          const bv = b[col];
          if (av === bv) continue;
          if (av == null) return 1;
          if (bv == null) return -1;
          const cmp =
            typeof av === "number" && typeof bv === "number"
              ? av - bv
              : String(av).localeCompare(String(bv));
          if (cmp !== 0) return ascending ? cmp : -cmp;
        }
        return 0;
      });
    }

    const sliced = this.maxRows !== undefined ? sorted.slice(0, this.maxRows) : sorted;
    const count = this.selectOpts?.count ? matched.length : null;
    if (this.selectOpts?.head) {
      return { data: null, error: null, count };
    }

    const projected = sliced.map((r) => projectRow(store, this.table, r, this.selectCols));
    if (this.mode === "single") {
      return projected[0]
        ? { data: projected[0], error: null, count }
        : { data: null, error: { message: "No rows found" }, count };
    }
    if (this.mode === "maybeSingle") {
      return { data: projected[0] ?? null, error: null, count };
    }
    return { data: projected, error: null, count };
  }

  then<TResult1 = QueryResult, TResult2 = never>(
    onfulfilled?: ((value: QueryResult) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: unknown) => TResult2 | PromiseLike<TResult2>) | null,
  ): Promise<TResult1 | TResult2> {
    return Promise.resolve(this.execute()).then(onfulfilled ?? undefined, onrejected ?? undefined);
  }
}

let warned = false;
function warnMockActive() {
  if (warned) return;
  warned = true;
  console.warn("[AI Studio] Supabase env vars not configured — using in-memory mock data.");
}

const NOT_CONFIGURED_ERR = { message: "Configure SUPABASE_URL e SUPABASE_PUBLISHABLE_KEY para usar contas." };

export function createMockSupabaseClient(): SupabaseClient<Database> {
  warnMockActive();

  const mock = {
    from(table: TableName) {
      return new MockQueryBuilder(table);
    },
    async rpc(fn: string, _args?: Record<string, unknown>) {
      if (fn === "has_role" || fn === "team_is_owner") return { data: false, error: null };
      if (fn === "team_list") return { data: [], error: null };
      if (fn === "team_remove") return { data: false, error: null };
      return { data: null, error: null };
    },
    storage: {
      from(_bucket: string) {
        return {
          async upload(path: string, file: Blob) {
            getFiles().set(path, file);
            return { data: { path }, error: null };
          },
          async download(path: string) {
            const file = getFiles().get(path);
            if (!file) return { data: null, error: { message: "Not found" } };
            return { data: file, error: null };
          },
        };
      },
    },
    auth: {
      async getSession() {
        return { data: { session: null }, error: null };
      },
      async getUser() {
        return { data: { user: null }, error: null };
      },
      async getClaims(_token?: string) {
        return { data: null, error: null };
      },
      onAuthStateChange(_callback: unknown) {
        return { data: { subscription: { unsubscribe() {} } } };
      },
      async signInWithPassword() {
        return { data: { user: null, session: null }, error: NOT_CONFIGURED_ERR };
      },
      async signUp() {
        return { data: { user: null, session: null }, error: NOT_CONFIGURED_ERR };
      },
      async resetPasswordForEmail() {
        return { data: {}, error: NOT_CONFIGURED_ERR };
      },
      async updateUser() {
        return { data: { user: null }, error: NOT_CONFIGURED_ERR };
      },
      async signOut() {
        return { error: null };
      },
    },
  };

  return mock as unknown as SupabaseClient<Database>;
}

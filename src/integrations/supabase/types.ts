export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.2"
  }
  public: {
    Tables: {
      admin_emails: {
        Row: {
          access: string
          created_at: string
          email: string
          is_owner: boolean
        }
        ComputedFields: never
        Insert: {
          access?: string
          created_at?: string
          email: string
          is_owner?: boolean
        }
        Update: {
          access?: string
          created_at?: string
          email?: string
          is_owner?: boolean
        }
        Relationships: []
      }
      comments: {
        Row: {
          body: string
          created_at: string
          hidden: boolean
          id: string
          post_id: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          hidden?: boolean
          id?: string
          post_id: string
          user_id: string
        }
        Update: {
          body?: string
          created_at?: string
          hidden?: boolean
          id?: string
          post_id?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "comments_post_id_fkey"
            columns: ["post_id"]
            isOneToOne: false
            referencedRelation: "posts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "comments_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      lesson_requests: {
        Row: {
          created_at: string
          date: string
          id: string
          level: string
          modality_id: string
          modality_name: string
          note: string
          phone: string
          spot_id: string
          spot_name: string
          status: string
          student_name: string
          time: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          level: string
          modality_id: string
          modality_name: string
          note?: string
          phone?: string
          spot_id: string
          spot_name: string
          status?: string
          student_name: string
          time: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          level?: string
          modality_id?: string
          modality_name?: string
          note?: string
          phone?: string
          spot_id?: string
          spot_name?: string
          status?: string
          student_name?: string
          time?: string
        }
        Relationships: []
      }
      local_suppliers: {
        Row: {
          active: boolean
          contact: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          contact?: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          active?: boolean
          contact?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          id: string
          name: string
          order_id: string
          price_cents: number
          product_id: string | null
          quantity: number
        }
        ComputedFields: never
        Insert: {
          id?: string
          name: string
          order_id: string
          price_cents: number
          product_id?: string | null
          quantity: number
        }
        Update: {
          id?: string
          name?: string
          order_id?: string
          price_cents?: number
          product_id?: string | null
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          cep: string
          code: string
          created_at: string
          customer_name: string
          discount_cents: number
          id: string
          shipping_cents: number
          status: string
          subtotal_cents: number
          total_cents: number
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          cep: string
          code: string
          created_at?: string
          customer_name: string
          discount_cents: number
          id?: string
          shipping_cents: number
          status?: string
          subtotal_cents: number
          total_cents: number
          user_id?: string | null
        }
        Update: {
          cep?: string
          code?: string
          created_at?: string
          customer_name?: string
          discount_cents?: number
          id?: string
          shipping_cents?: number
          status?: string
          subtotal_cents?: number
          total_cents?: number
          user_id?: string | null
        }
        Relationships: []
      }
      posts: {
        Row: {
          body: string
          category: string
          cover_url: string | null
          created_at: string
          excerpt: string
          id: string
          published: boolean
          published_at: string | null
          related_product_slugs: string[]
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body?: string
          category?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          published?: boolean
          published_at?: string | null
          related_product_slugs?: string[]
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          body?: string
          category?: string
          cover_url?: string | null
          created_at?: string
          excerpt?: string
          id?: string
          published?: boolean
          published_at?: string | null
          related_product_slugs?: string[]
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      product_partnerships: {
        Row: {
          product_id: string
          supplier_id: string
          supplier_percent: number
        }
        ComputedFields: never
        Insert: {
          product_id: string
          supplier_id: string
          supplier_percent: number
        }
        Update: {
          product_id?: string
          supplier_id?: string
          supplier_percent?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_partnerships_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: true
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_partnerships_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "local_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      products: {
        Row: {
          available: boolean
          badge: string | null
          category: string
          created_at: string
          description: string
          id: string
          image_url: string | null
          name: string
          price_cents: number
          slug: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          available?: boolean
          badge?: string | null
          category: string
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          name: string
          price_cents: number
          slug: string
          sort_order?: number
        }
        Update: {
          available?: boolean
          badge?: string | null
          category?: string
          created_at?: string
          description?: string
          id?: string
          image_url?: string | null
          name?: string
          price_cents?: number
          slug?: string
          sort_order?: number
        }
        Relationships: []
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          display_name: string
          id: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
        }
        Relationships: []
      }
      shop_settings: {
        Row: {
          delivery_max_days: number
          delivery_min_days: number
          discount_percent: number
          id: boolean
          shipping_base_cents: number
          updated_at: string
          whatsapp: string
        }
        ComputedFields: never
        Insert: {
          delivery_max_days?: number
          delivery_min_days?: number
          discount_percent?: number
          id?: boolean
          shipping_base_cents?: number
          updated_at?: string
          whatsapp: string
        }
        Update: {
          delivery_max_days?: number
          delivery_min_days?: number
          discount_percent?: number
          id?: boolean
          shipping_base_cents?: number
          updated_at?: string
          whatsapp?: string
        }
        Relationships: []
      }
      supplier_sale_shares: {
        Row: {
          created_at: string
          order_id: string
          order_item_id: string
          paid_at: string | null
          sale_base_cents: number
          supplier_cents: number
          supplier_id: string
          supplier_name: string
          supplier_percent: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          order_id: string
          order_item_id: string
          paid_at?: string | null
          sale_base_cents: number
          supplier_cents: number
          supplier_id: string
          supplier_name: string
          supplier_percent: number
        }
        Update: {
          created_at?: string
          order_id?: string
          order_item_id?: string
          paid_at?: string | null
          sale_base_cents?: number
          supplier_cents?: number
          supplier_id?: string
          supplier_name?: string
          supplier_percent?: number
        }
        Relationships: [
          {
            foreignKeyName: "supplier_sale_shares_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_sale_shares_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: true
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "supplier_sale_shares_supplier_id_fkey"
            columns: ["supplier_id"]
            isOneToOne: false
            referencedRelation: "local_suppliers"
            referencedColumns: ["id"]
          },
        ]
      }
      surf_school_settings: {
        Row: {
          config: NonNullable<Json>
          id: boolean
          revision: number
        }
        ComputedFields: never
        Insert: {
          config: NonNullable<Json>
          id?: boolean
          revision?: number
        }
        Update: {
          config?: NonNullable<Json>
          id?: boolean
          revision?: number
        }
        Relationships: []
      }
      teacher_blocks: {
        Row: {
          created_at: string
          date: string
          id: string
          kind: string
          teacher_id: string
          time: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          date: string
          id?: string
          kind: string
          teacher_id: string
          time: string
        }
        Update: {
          created_at?: string
          date?: string
          id?: string
          kind?: string
          teacher_id?: string
          time?: string
        }
        Relationships: [
          {
            foreignKeyName: "teacher_blocks_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      team_add: { Args: { _email: string }; Returns: undefined }
      team_can_manage: { Args: Record<PropertyKey, never>; Returns: boolean }
      team_change_access: {
        Args: { _access: string; _email: string }
        Returns: boolean
      }
      team_is_owner: { Args: { _user_id: string }; Returns: boolean }
      team_list: {
        Args: Record<PropertyKey, never>
        Returns: {
          created_at: string
          email: string
          has_account: boolean
          is_owner: boolean
        }[]
      }
      team_members: {
        Args: Record<PropertyKey, never>
        Returns: {
          access: string
          email: string
          has_account: boolean
          is_owner: boolean
        }[]
      }
      team_registered_members: {
        Args: Record<PropertyKey, never>
        Returns: {
          access: string
          email: string
          has_account: boolean
          is_owner: boolean
        }[]
      }
      team_remove: { Args: { _email: string }; Returns: boolean }
      team_set_access: {
        Args: { _access: string; _email: string }
        Returns: boolean
      }
    }
    Enums: {
      app_role: "admin" | "user" | "professor"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user", "professor"],
    },
  },
} as const

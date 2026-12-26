import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle({
  glass = false,
  className,
}: {
  glass?: boolean;
  className?: string;
}) {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setDark(root.classList.contains("dark"));
    sync();
    // Mantém os dois botões (topo e rodapé) iguais.
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);
  const tone =
    className ??
    (glass
      ? "border-header-ink/20 text-header-ink hover:bg-header-ink/8"
      : "border-ocean-foreground/20 text-ocean-foreground hover:bg-ocean-foreground/10");
  return (
    <button
      type="button"
      aria-label={dark ? "Usar tema claro" : "Usar tema escuro"}
      onClick={() => {
        const next = !dark;
        document.documentElement.classList.toggle("dark", next);
        window.localStorage.setItem("brisa-tema", next ? "escuro" : "claro");
      }}
      className={`grid size-10 shrink-0 place-items-center rounded-full border transition-colors ${tone}`}
    >
      {dark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

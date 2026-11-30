import { useEffect, useState } from "react";
import { Moon, Sun } from "@phosphor-icons/react";

function getInitialTheme() {
  if (typeof document === "undefined") return "light";
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    const isDark = theme === "dark";
    document.documentElement.classList.toggle("dark", isDark);

    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* Si el navegador bloquea localStorage, el tema igual se aplica. */
    }

    const colors = isDark ? ["#0a1019", "#0a1019"] : ["#f6f7f9", "#f6f7f9"];
    document
      .querySelectorAll('meta[name="theme-color"]')
      .forEach((tag, index) => tag.setAttribute("content", colors[index] ?? colors[0]));
  }, [theme]);

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Activar tema claro" : "Activar tema oscuro"}
      aria-pressed={isDark}
      className="grid size-9 place-items-center rounded-[10px] border border-line text-muted transition-colors duration-200 hover:border-line-strong hover:text-ink"
    >
      {isDark ? (
        <Sun size={17} weight="bold" aria-hidden="true" />
      ) : (
        <Moon size={17} weight="bold" aria-hidden="true" />
      )}
    </button>
  );
}

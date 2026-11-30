import { useEffect, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react";
import ThemeToggle from "./ThemeToggle";
import { navigation, profile } from "../data";

export default function Nav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpen(false);
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = (event) => {
      if (event.matches) setOpen(false);
    };

    desktop.addEventListener("change", onDesktop);
    return () => desktop.removeEventListener("change", onDesktop);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-bg/85 backdrop-blur-md">
      <div className="shell flex h-[68px] items-center justify-between gap-5">
        <a
          href="#inicio"
          onClick={() => setOpen(false)}
          className="flex shrink-0 items-center gap-2.5"
          aria-label={`${profile.name}, ir al inicio`}
        >
          <span className="grid size-8 place-items-center rounded-[8px] bg-accent text-[15px] font-extrabold text-accent-contrast">
            E
          </span>
          <span className="text-[15px] font-bold tracking-tight">{profile.shortName}</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Navegación principal">
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[13.5px] font-medium text-muted transition-colors duration-200 hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#contacto" className="btn btn-primary hidden sm:inline-flex">
            Hablemos
            <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="grid size-9 place-items-center rounded-[10px] border border-line text-ink lg:hidden"
          >
            {open ? (
              <X size={18} weight="bold" aria-hidden="true" />
            ) : (
              <List size={18} weight="bold" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {open && (
        <div id="menu-movil" className="border-t border-line bg-bg lg:hidden">
          <nav className="shell flex flex-col py-3" aria-label="Navegación móvil">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line py-3 text-[15px] font-medium text-ink last:border-0"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#contacto"
              onClick={() => setOpen(false)}
              className="btn btn-primary mt-4 mb-2"
            >
              Hablemos
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

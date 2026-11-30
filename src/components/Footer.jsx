import { ArrowUp } from "@phosphor-icons/react";
import { profile } from "../data";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line py-10">
      <div className="shell flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          © {year} {profile.shortName}. {profile.location}.
        </p>

        <div className="flex flex-wrap items-center gap-5 text-sm">
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="font-medium text-muted transition-colors duration-200 hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="font-medium text-muted transition-colors duration-200 hover:text-ink"
          >
            Correo
          </a>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1 font-medium text-muted transition-colors duration-200 hover:text-ink"
          >
            Volver arriba
            <ArrowUp size={14} weight="bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

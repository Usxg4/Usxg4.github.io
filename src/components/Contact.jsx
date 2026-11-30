import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  EnvelopeSimple,
  GithubLogo,
  MapPin,
} from "@phosphor-icons/react";
import Reveal from "./Reveal";
import { profile } from "../data";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const timer = useRef(null);

  useEffect(() => {
    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, []);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      if (timer.current) window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contacto" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <div className="rounded-card border border-line bg-surface p-8 md:p-12 lg:p-16">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
              <div className="lg:col-span-7">
                <p className="inline-flex items-center gap-2 text-[13px] font-medium text-muted">
                  <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
                  Abierto a prácticas y proyectos de aprendizaje
                </p>
                <h2 className="mt-5 text-3xl font-semibold tracking-[-0.03em] md:text-4xl lg:text-[3rem]">
                  ¿Hablamos?
                </h2>
                <p className="mt-4 max-w-[50ch] text-[15px] leading-relaxed text-muted md:text-base">
                  Escríbeme si quieres compartir una oportunidad de práctica, un consejo o un
                  proyecto para seguir aprendiendo.
                </p>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <a href={`mailto:${profile.email}`} className="btn btn-primary w-full sm:w-auto">
                    Hablemos
                    <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary w-full sm:w-auto"
                  >
                    Ver GitHub
                    <GithubLogo size={16} weight="fill" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 lg:border-l lg:border-line lg:pl-10">
                <ul className="space-y-7">
                  <li>
                    <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                      <EnvelopeSimple size={15} weight="bold" className="text-accent" aria-hidden="true" />
                      Correo
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="mt-2 block text-[15px] font-semibold break-all transition-colors duration-200 hover:text-accent"
                    >
                      {profile.email}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="mt-2 inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors duration-200 hover:text-accent"
                    >
                      {copied ? (
                        <Check size={14} weight="bold" aria-hidden="true" />
                      ) : (
                        <Copy size={14} weight="bold" aria-hidden="true" />
                      )}
                      {copied ? "Copiado" : "Copiar correo"}
                    </button>
                  </li>

                  <li>
                    <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                      <GithubLogo size={15} weight="bold" className="text-accent" aria-hidden="true" />
                      GitHub
                    </p>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-[15px] font-semibold transition-colors duration-200 hover:text-accent"
                    >
                      github.com/{profile.githubUser}
                      <ArrowUpRight size={14} weight="bold" aria-hidden="true" />
                    </a>
                  </li>

                  <li>
                    <p className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                      <MapPin size={15} weight="bold" className="text-accent" aria-hidden="true" />
                      Ubicación
                    </p>
                    <p className="mt-2 text-[15px] font-semibold">{profile.location}</p>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

import { ArrowUpRight, GithubLogo } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import { projects } from "../data";

function ProjectCard({ project, featured = false, className = "" }) {
  return (
    <article
      className={`card group flex flex-col overflow-hidden ${
        featured ? "lg:flex-row" : ""
      } ${className}`}
    >
      <div
        className={`duotone shrink-0 ${
          featured
            ? "aspect-[16/10] border-b border-line lg:aspect-auto lg:min-h-[380px] lg:w-[55%] lg:border-r lg:border-b-0"
            : "aspect-[16/9] border-b border-line"
        }`}
      >
        <img
          src={project.image}
          alt={project.alt}
          width={featured ? 1400 : 900}
          height={featured ? 900 : 700}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div
        className={`flex flex-1 flex-col ${
          featured ? "p-6 md:p-9 lg:p-10" : "p-5 md:p-6"
        }`}
      >
        <div className="flex items-center justify-between gap-3">
          <span className="font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
            {project.tag}
          </span>
          {project.repo && (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              aria-label={`Abrir el repositorio de ${project.title} en GitHub`}
              className="grid size-8 place-items-center rounded-[8px] border border-line text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              <GithubLogo size={17} weight="fill" aria-hidden="true" />
            </a>
          )}
        </div>

        <h3
          className={`mt-2 font-semibold tracking-[-0.02em] ${
            featured ? "text-2xl md:text-3xl" : "text-xl"
          }`}
        >
          {project.title}
        </h3>
        <p
          className={`mt-2 max-w-[58ch] leading-relaxed text-muted ${
            featured ? "text-[15px]" : "text-sm"
          }`}
        >
          {project.description}
        </p>

        {featured && project.role && (
          <dl className="mt-6 grid grid-cols-2 gap-5 border-t border-line pt-5">
            <div>
              <dt className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                Rol
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
                Año
              </dt>
              <dd className="mt-1 text-sm font-medium text-ink">{project.year}</dd>
            </div>
          </dl>
        )}

        <div className="mt-auto flex flex-wrap items-end justify-between gap-4 pt-6">
          <p className="font-mono text-[11px] text-muted">{project.stack.join(" / ")}</p>
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noreferrer"
              className="text-link text-sm"
            >
              Ver repositorio
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          ) : (
            <span className="text-xs text-muted">Proyecto de clase</span>
          )}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const featured = projects.find((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section id="proyectos" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Proyectos</h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted md:text-base">
            Actividades de clase donde puse en práctica lo aprendido, desde páginas con HTML y
            CSS hasta aplicaciones full stack con Next.js, Express y PostgreSQL.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          {featured && (
            <Reveal className="lg:col-span-12">
              <ProjectCard project={featured} featured />
            </Reveal>
          )}
          {rest.map((project, index) => (
            <Reveal
              key={project.id}
              delay={0.06 + index * 0.06}
              className="lg:col-span-6"
            >
              <ProjectCard project={project} className="h-full" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

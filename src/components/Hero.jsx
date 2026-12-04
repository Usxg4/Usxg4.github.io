import { ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import { images } from "../data";

export default function Hero() {
  return (
    <section id="inicio" className="relative">
      <div className="shell grid items-start gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-14 lg:py-16 lg:pb-24">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow">Desarrollador de software en formación</p>
          <h1 className="mt-5 text-[2.05rem] leading-[1.06] font-semibold tracking-[-0.035em] sm:text-[3.15rem] lg:text-[3.7rem]">
            Aprendo construyendo <span className="text-accent">para la web.</span>
          </h1>
          <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-muted sm:text-lg">
            Estudiante de ADSO en el SENA. Practico HTML, CSS, JavaScript, React, Next.js,
            Node.js, Express y PostgreSQL en actividades de clase.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#proyectos" className="btn btn-primary">
              Ver proyectos
              <ArrowRight size={16} weight="bold" aria-hidden="true" />
            </a>
            <a href="#contacto" className="btn btn-secondary">
              Hablemos
              <ArrowUpRight size={15} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-5">
          <div className="duotone mx-auto aspect-[4/5] w-full max-w-[420px] rounded-card border border-line lg:ml-auto">
            <img
              src={images.hero.src}
              alt={images.hero.alt}
              width="1000"
              height="1250"
              fetchPriority="high"
              decoding="async"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

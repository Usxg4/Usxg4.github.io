import { BookOpenText, Code, GraduationCap, MapPin } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import { images, profile } from "../data";

const facts = [
  {
    icon: GraduationCap,
    label: "Formación",
    value: "ADSO, SENA (en curso)",
  },
  {
    icon: MapPin,
    label: "Ubicación",
    value: profile.location,
  },
  {
    icon: Code,
    label: "Enfoque",
    value: "Desarrollo web en formación",
  },
  {
    icon: BookOpenText,
    label: "Ahora",
    value: "React, Next.js y Node.js",
  },
];

export default function About() {
  return (
    <section id="sobre-mi" className="border-t border-line py-20 md:py-28">
      <div className="shell grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-5">
          <div className="duotone aspect-[4/3] rounded-card border border-line lg:aspect-[4/5]">
            <img
              src={images.about.src}
              alt={images.about.alt}
              width="1200"
              height="900"
              loading="lazy"
              decoding="async"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">
            Sobre mí
          </h2>
          <p className="mt-5 max-w-[62ch] text-[15px] leading-relaxed text-muted md:text-base">
            Soy Euliser Andrés Urrego Usuga, estudiante de Análisis y Desarrollo de Software en
            el SENA. Estoy en formación y uso cada actividad para practicar lo que voy
            aprendiendo.
          </p>
          <p className="mt-4 max-w-[62ch] text-[15px] leading-relaxed text-muted md:text-base">
            He trabajado con HTML, CSS, JavaScript, React, Next.js y Node.js en ejercicios de
            clase. Todavía estoy aprendiendo: construyo bases, practico con cada actividad y
            mejoro poco a poco la forma en que organizo el código.
          </p>

          <dl className="mt-9 grid gap-x-8 gap-y-7 sm:grid-cols-2">
            {facts.map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <dt className="flex items-center gap-2 font-mono text-[11px] tracking-[0.12em] text-muted uppercase">
                  <Icon size={15} weight="bold" className="text-accent" aria-hidden="true" />
                  {label}
                </dt>
                <dd className="mt-2 text-[15px] font-medium text-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

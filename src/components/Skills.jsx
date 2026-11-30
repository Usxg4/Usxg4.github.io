import { Code, Database, Terminal, Wrench } from "@phosphor-icons/react";
import Reveal from "./Reveal";
import { skillGroups } from "../data";

const icons = [Code, Terminal, Database, Wrench];

export default function Skills() {
  return (
    <section id="habilidades" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Habilidades</h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted md:text-base">
            Herramientas y temas que estoy practicando en las actividades del SENA.
          </p>
        </Reveal>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = icons[index % icons.length];
            return (
              <Reveal
                key={group.title}
                delay={index * 0.06}
                className="border-t border-line pt-5"
              >
                <div className="flex items-center gap-2.5">
                  <Icon size={19} weight="bold" className="text-accent" aria-hidden="true" />
                  <h3 className="text-base font-semibold tracking-[-0.01em]">{group.title}</h3>
                </div>
                <p className="mt-1.5 text-[13px] text-muted">{group.description}</p>
                <ul className="mt-4 space-y-2.5">
                  {group.items.map((item) => (
                    <li key={item} className="text-[15px] text-ink/90">
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import Reveal from "./Reveal";
import { timeline } from "../data";

export default function Experience() {
  return (
    <section id="formacion" className="border-t border-line py-20 md:py-28">
      <div className="shell">
        <Reveal>
          <h2 className="text-3xl font-semibold tracking-[-0.03em] md:text-4xl">Formación</h2>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-muted md:text-base">
            Mi proceso de aprendizaje en el SENA y las prácticas de cada trimestre.
          </p>
        </Reveal>

        <ol className="mt-10 border-t border-line">
          {timeline.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <li className="grid gap-2 border-b border-line py-7 md:grid-cols-[190px_1fr] md:gap-10">
                <span className="font-mono text-xs text-muted md:pt-1.5">{item.period}</span>
                <div>
                  <h3 className="text-lg font-semibold tracking-[-0.01em]">{item.title}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{item.place}</p>
                  <p className="mt-2 max-w-[62ch] text-[15px] leading-relaxed text-muted">
                    {item.description}
                  </p>
                </div>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react'
import { services } from '../data'
import { revealOnScroll } from '../lib/motion'
import SectionHeading from './SectionHeading'

/** Scene 05 — what he builds, one frame per service. */
export default function Services() {
  const rootRef = useRef<HTMLElement>(null)

  useEffect(() => revealOnScroll(rootRef.current!, '.reveal'), [])

  return (
    <section id="services" ref={rootRef} className="relative px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          scene="Scene 05 · Services"
          title="What I build for you."
          sub="From the first sketch to a live product — one developer, end to end."
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.title}
              className="reveal group overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] transition-colors hover:border-[#dc2626]/60"
            >
              <div className="overflow-hidden">
                <img
                  src={service.image}
                  alt={`${service.title} — illustration`}
                  width={900}
                  height={434}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/9] w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
              </div>
              <div className="p-5 sm:p-6">
                <h3 className="text-lg font-bold text-white">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {service.description}
                </p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {service.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-zinc-300"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

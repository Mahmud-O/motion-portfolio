import { portraits, socials } from '../data'

/** Credits roll: portrait, links, copyright. */
export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-12 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 text-center sm:flex-row sm:items-start sm:justify-between sm:text-left">
        <div className="flex flex-col items-center gap-4 sm:items-start">
          <img
            src={portraits.footer}
            alt="Mahmoud Osama — full-body portrait"
            width={300}
            height={520}
            loading="lazy"
            decoding="async"
            className="h-36 w-auto rounded-xl border border-white/10 object-cover object-top"
          />
          <p className="font-mono text-[11px] tracking-[0.3em] text-zinc-500 uppercase">
            Mahmoud Osama · Cairo, Egypt
          </p>
        </div>
        <nav aria-label="Footer" className="flex flex-col gap-2 text-sm">
          <a href="#intro" className="text-zinc-400 hover:text-white">Intro</a>
          <a href="#about" className="text-zinc-400 hover:text-white">About</a>
          <a href="#work" className="text-zinc-400 hover:text-white">Work</a>
          <a href="#journey" className="text-zinc-400 hover:text-white">Journey</a>
          <a href="#services" className="text-zinc-400 hover:text-white">Services</a>
          <a href="#contact" className="text-zinc-400 hover:text-white">Contact</a>
        </nav>
        <div className="flex flex-col gap-2 text-sm">
          <a href={socials.github} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white">GitHub ↗</a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white">LinkedIn ↗</a>
          <a href={socials.whatsapp} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white">WhatsApp ↗</a>
          <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white">Facebook ↗</a>
          <a href={`mailto:${socials.email}`} className="text-zinc-400 hover:text-white">{socials.email}</a>
        </div>
      </div>
      <p className="mt-10 text-center font-mono text-[11px] tracking-[0.25em] text-zinc-600 uppercase">
        © 2026 Mahmoud Osama · Directed, shot &amp; built by Mahmoud Osama
      </p>
    </footer>
  )
}

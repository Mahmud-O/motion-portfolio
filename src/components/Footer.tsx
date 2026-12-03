import { logo, portraits, socials } from '../data'

/**
 * The OLD footer's design, ported: red background, giant marquee watermark,
 * big portrait, Follow / Message buttons, real logo. The marquee text is
 * decorative (aria-hidden divs, never headings — the page keeps exactly 1 H1).
 * This is a footer only — the single Contact section lives above it.
 */
export default function Footer() {
  const year = new Date().getFullYear()
  const marqueeText =
    'WEB DEVELOPER • MAHMOUD OSAMA • FULLSTACK • MERN DEVELOPER • PORTFOLIO • '.repeat(3)

  const nav = [
    { name: 'Intro', href: '#intro' },
    { name: 'About', href: '#about' },
    { name: 'Work', href: '#work' },
    { name: 'Journey', href: '#journey' },
    { name: 'Services', href: '#services' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <footer className="relative z-30 w-full overflow-hidden rounded-t-[50px] border-t border-red-400/20 bg-[#dc2626] pt-16 pb-12 text-black shadow-[0_-20px_50px_rgba(220,38,38,0.15)] md:rounded-t-[100px]">
      {/* Massive infinite marquee background text */}
      <div
        className="pointer-events-none absolute top-8 left-0 z-0 flex w-full flex-col gap-0 overflow-hidden opacity-[0.06] select-none md:top-12"
        aria-hidden="true"
      >
        <div className="marquee-slide-left flex w-max whitespace-nowrap">
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {marqueeText}
          </div>
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {marqueeText}
          </div>
        </div>
        <div className="marquee-slide-right flex w-max whitespace-nowrap">
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {marqueeText}
          </div>
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {marqueeText}
          </div>
        </div>
        <div className="marquee-slide-left flex w-max whitespace-nowrap">
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {marqueeText}
          </div>
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {marqueeText}
          </div>
        </div>
        <div className="marquee-slide-right flex w-max whitespace-nowrap">
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {'FOLLOW ON LINKEDIN • '.repeat(8)}
          </div>
          <div className="pr-8 text-[14vw] leading-none font-black tracking-tighter text-black uppercase lg:text-[7.5vw]">
            {'FOLLOW ON LINKEDIN • '.repeat(8)}
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col items-center gap-12">
        {/* Profile card area */}
        <div className="z-10 mb-4 flex w-full flex-col items-center justify-center">
          <img
            src={portraits.footer}
            alt="Mahmoud Osama footer portrait"
            width={420}
            height={728}
            loading="lazy"
            decoding="async"
            className="mb-6 h-64 w-64 object-contain drop-shadow-[0_25px_35px_rgba(0,0,0,0.35)] select-none md:h-80 md:w-80 lg:h-[420px] lg:w-[420px]"
          />

          {/* Action buttons */}
          <div className="flex items-center gap-4">
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-black px-8 py-3.5 text-xs font-bold tracking-widest text-white uppercase shadow-lg transition-all hover:bg-zinc-900 hover:shadow-black/25 md:px-12 md:text-sm"
            >
              Follow
            </a>
            <a
              href={socials.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-xl bg-zinc-100 px-8 py-3.5 text-xs font-bold tracking-widest text-zinc-900 uppercase shadow-lg transition-all hover:bg-white hover:shadow-white/20 md:px-12 md:text-sm"
            >
              Message
            </a>
          </div>
        </div>

        {/* Logo and tagline — the real logo, large */}
        <div className="flex flex-col items-center text-center">
          <a href="#intro" aria-label="Mahmoud Osama — back to intro" className="select-none">
            <img
              src={logo.full}
              alt="Mahmoud Osama logo"
              width={375}
              height={375}
              loading="lazy"
              decoding="async"
              className="h-44 w-44 object-contain drop-shadow-[0_10px_25px_rgba(0,0,0,0.25)] sm:h-56 sm:w-56"
              draggable={false}
            />
          </a>
          <p className="mt-4 max-w-md px-4 text-sm leading-relaxed font-medium text-zinc-900 md:text-base">
            Crafting responsive, secure, and beautiful Full stack applications
            with modern layouts and fluid animations.
          </p>
        </div>

        {/* Navigation links */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4 px-2 md:gap-12">
          {nav.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs font-bold tracking-widest text-zinc-900 uppercase transition-colors duration-300 hover:text-white md:text-sm"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Socials row */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 px-2 font-mono text-[11px] tracking-[0.2em] text-zinc-800 uppercase">
          <a href={socials.github} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">GitHub ↗</a>
          <a href={socials.linkedin} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">LinkedIn ↗</a>
          <a href={socials.whatsapp} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">WhatsApp ↗</a>
          <a href={socials.facebook} target="_blank" rel="noopener noreferrer" className="transition hover:text-white">Facebook ↗</a>
          <a href={`mailto:${socials.email}`} className="transition hover:text-white">{socials.email}</a>
        </div>

        {/* Divider line */}
        <div className="mt-2 h-[1.5px] w-full max-w-4xl rounded-full bg-black/10" />

        {/* Copyright and legal links */}
        <div className="flex w-full max-w-4xl flex-col items-center justify-between gap-4 text-center text-xs font-bold text-zinc-800 md:flex-row md:text-left">
          <p className="px-4">© {year} Mahmoud Osama. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="transition-colors hover:text-white">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default function SectionHeading({
  scene,
  title,
  sub,
}: {
  scene: string
  title: string
  sub?: string
}) {
  return (
    <div className="reveal mb-10 sm:mb-14">
      <p className="mb-3 flex items-center gap-3 font-mono text-[11px] tracking-[0.3em] text-[#ef4444] uppercase">
        <span className="inline-block h-px w-8 bg-[#dc2626]" aria-hidden="true" />
        {scene}
      </p>
      <h2 className="text-4xl leading-[1.05] font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
        {title}
      </h2>
      {sub ? (
        <p className="mt-4 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
          {sub}
        </p>
      ) : null}
    </div>
  )
}

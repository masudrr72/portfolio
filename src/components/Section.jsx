import Reveal from './Reveal'

export default function Section({ id, eyebrow, title, intro, children }) {
  return (
    <section id={id} className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28" aria-labelledby={`${id}-title`}>
      <Reveal className="mb-12 max-w-2xl">
        <p className="mb-3 text-sm font-medium uppercase tracking-[0.2em] text-accent">{eyebrow}</p>
        <h2 id={`${id}-title`} className="font-display text-3xl font-semibold text-white sm:text-4xl">{title}</h2>
        {intro && <p className="mt-4 text-slate-400">{intro}</p>}
      </Reveal>
      {children}
    </section>
  )
}

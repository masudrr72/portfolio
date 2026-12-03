import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import Section from './Section'
import Reveal from './Reveal'
import { Icon, GithubIcon } from './Icon'
import { projects } from '../data/portfolio'

function Thumb({ p, large = false }) {
  return (
    <div className={`relative overflow-hidden bg-gradient-to-br ${p.accent} ${large ? 'h-44 sm:h-56' : 'h-44'}`} aria-hidden="true">
      <div className="absolute inset-0 bg-grid opacity-70" />
      <Icon name={p.icon} className="absolute right-5 top-5 h-16 w-16 text-white/20" />
      <ol className="absolute inset-x-5 bottom-5 flex items-center gap-1.5 text-[11px]">
        {p.pipeline.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className="rounded-md border border-white/15 bg-ink/60 px-2 py-1 text-slate-200 backdrop-blur">{s}</span>
            {i < p.pipeline.length - 1 && <span className="text-white/40">›</span>}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Links({ p }) {
  return (
    <div className="flex flex-wrap gap-3">
      <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-cyan-100">
        <GithubIcon className="h-4 w-4" /> View Repository
      </a>
      {p.demo && (
        <a href={p.demo} target="_blank" rel="noopener noreferrer" className="glass inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium text-white hover:bg-white/10">
          <Icon name="ExternalLink" className="h-4 w-4" /> Live Demo
        </a>
      )}
    </div>
  )
}

function Modal({ p, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [onClose])

  return (
    <motion.div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/80 p-0 backdrop-blur-sm sm:items-center sm:p-6" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div
        role="dialog" aria-modal="true" aria-labelledby="project-modal-title"
        layoutId={`card-${p.slug}`}
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-t-3xl border border-line bg-panel sm:rounded-3xl"
        transition={{ type: 'spring', stiffness: 260, damping: 30 }}
      >
        <button ref={closeRef} type="button" onClick={onClose} aria-label="Close project details" className="absolute right-4 top-4 z-10 rounded-full bg-ink/70 p-2 text-white backdrop-blur hover:bg-ink">
          <Icon name="X" className="h-5 w-5" />
        </button>
        <Thumb p={p} large />
        <div className="space-y-7 p-6 sm:p-9">
          <header>
            <p className="text-sm text-accent">{p.subtitle}</p>
            <h3 id="project-modal-title" className="mt-1 font-display text-2xl font-semibold text-white sm:text-3xl">{p.title}</h3>
          </header>
          <div><h4 className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">The problem</h4><p className="text-slate-300">{p.problem}</p></div>
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">My approach</h4>
            <ul className="space-y-2 text-slate-300">{p.approach.map((a) => <li key={a} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />{a}</li>)}</ul>
          </div>
          <div>
            <h4 className="mb-2 text-xs font-semibold uppercase tracking-widest text-slate-500">Outcomes</h4>
            <ul className="space-y-2 text-slate-300">{p.outcomes.map((a) => <li key={a} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent2" />{a}</li>)}</ul>
          </div>
          <div>
            <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-slate-500">Technologies</h4>
            <ul className="flex flex-wrap gap-2">{p.tech.map((t) => <li key={t} className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs text-slate-300">{t}</li>)}</ul>
          </div>
          <Links p={p} />
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function Projects() {
  const [selected, setSelected] = useState(null)
  const current = projects.find((p) => p.slug === selected)

  return (
    <Section id="projects" eyebrow="Featured Projects" title="Three projects that show how I work" intro="Each one is built end to end: data, validation, modeling or detection, and a deployed or presentable result. Open a card for the full breakdown.">
      <div className="grid gap-6 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.1}>
            <motion.article layoutId={`card-${p.slug}`} className="glass group flex h-full flex-col overflow-hidden rounded-3xl transition-colors duration-300 hover:border-accent/40" whileHover={{ y: -6 }}>
              <Thumb p={p} />
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs text-accent">{p.subtitle}</p>
                <h3 className="mt-1 font-display text-lg font-semibold leading-snug text-white">{p.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{p.summary}</p>
                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 5).map((t) => <li key={t} className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-300">{t}</li>)}
                  {p.tech.length > 5 && <li className="rounded-full bg-white/5 px-2.5 py-0.5 text-[11px] text-slate-500">+{p.tech.length - 5}</li>}
                </ul>
                <div className="mt-5 flex items-center justify-between">
                  <button type="button" onClick={() => setSelected(p.slug)} className="inline-flex items-center gap-1.5 text-sm font-medium text-white after:absolute after:inset-0 after:content-[''] hover:text-accent" aria-label={`Open details for ${p.title}`}>
                    View details <Icon name="ArrowUpRight" className="h-4 w-4" />
                  </button>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" aria-label={`${p.title} on GitHub`} className="relative z-10 rounded-full p-2 text-slate-400 hover:text-white"><GithubIcon className="h-5 w-5" /></a>
                </div>
              </div>
            </motion.article>
          </Reveal>
        ))}
      </div>
      <AnimatePresence>{current && <Modal p={current} onClose={() => setSelected(null)} />}</AnimatePresence>
    </Section>
  )
}

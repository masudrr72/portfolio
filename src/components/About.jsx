import Section from './Section'
import Reveal from './Reveal'
import { Icon } from './Icon'
import { about, aboutFacts } from '../data/portfolio'

export default function About() {
  return (
    <Section id="about" eyebrow="About" title="From nutrition science to data and machine learning">
      <div className="grid gap-10 lg:grid-cols-[1.3fr_1fr]">
        <div className="space-y-5 text-base leading-relaxed text-slate-300">
          {about.map((p, i) => <Reveal key={i} delay={i * 0.08}><p>{p}</p></Reveal>)}
        </div>
        <ul className="grid gap-3">
          {aboutFacts.map((f, i) => (
            <Reveal as="li" key={f.label} delay={i * 0.08} className="glass flex items-start gap-4 rounded-2xl p-4">
              <span className="rounded-xl bg-accent/10 p-2.5 text-accent"><Icon name={f.icon} className="h-5 w-5" /></span>
              <div><p className="text-xs uppercase tracking-wider text-slate-500">{f.label}</p><p className="text-sm text-slate-200">{f.value}</p></div>
            </Reveal>
          ))}
        </ul>
      </div>
    </Section>
  )
}

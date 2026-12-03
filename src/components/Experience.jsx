import Section from './Section'
import Reveal from './Reveal'
import { Icon } from './Icon'
import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <Section id="experience" eyebrow="Experience & Activities" title="Teaching, presenting and communicating">
      <div className="grid gap-5 md:grid-cols-3">
        {experience.map((x, i) => (
          <Reveal key={x.role} delay={i * 0.08} className="glass rounded-2xl p-6">
            <span className="inline-block rounded-xl bg-accent2/10 p-2.5 text-accent2"><Icon name="Briefcase" className="h-5 w-5" /></span>
            <h3 className="mt-4 font-display text-base font-semibold text-white">{x.role}</h3>
            <p className="mt-1 text-xs text-slate-500">{x.org}</p>
            <p className="mt-3 text-sm leading-relaxed text-slate-400">{x.text}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

import Section from './Section'
import Reveal from './Reveal'
import { Icon } from './Icon'
import { education } from '../data/portfolio'

export default function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Academic background and certification">
      <div className="grid gap-5 sm:grid-cols-2">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={(i % 2) * 0.08} className={`glass rounded-2xl p-6 ${i < 2 ? '' : 'sm:py-5'}`}>
            <div className="flex items-start justify-between gap-4">
              <span className="rounded-xl bg-accent/10 p-2.5 text-accent"><Icon name="GraduationCap" className="h-5 w-5" /></span>
              <span className="rounded-full border border-line px-3 py-1 text-xs text-slate-300">{e.date}</span>
            </div>
            <h3 className="mt-4 font-display text-base font-semibold text-white">{e.degree}</h3>
            {e.place && <p className="text-sm text-slate-400">{e.place}</p>}
            <p className="mt-2 text-sm text-accent">{e.detail}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

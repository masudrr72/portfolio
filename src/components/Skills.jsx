import Section from './Section'
import Reveal from './Reveal'
import { Icon } from './Icon'
import { skillGroups } from '../data/portfolio'

export default function Skills() {
  return (
    <Section id="skills" eyebrow="Technical Skills" title="Tools I use to turn data into working systems" intro="Everything here is something I have used in my projects or coursework.">
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} delay={(i % 3) * 0.08} className="glass group rounded-2xl p-6 transition duration-300 hover:-translate-y-1 hover:border-accent/40">
            <div className="mb-4 flex items-center gap-3">
              <span className="rounded-xl bg-accent/10 p-2.5 text-accent"><Icon name={g.icon} className="h-5 w-5" /></span>
              <div>
                <h3 className="font-display text-base font-semibold text-white">{g.title}</h3>
                {g.note && <p className="text-xs text-accent2">{g.note}</p>}
              </div>
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((s) => <li key={s} className="rounded-full border border-line bg-white/5 px-3 py-1 text-xs text-slate-300">{s}</li>)}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

import Section from './Section'
import Reveal from './Reveal'
import { Icon } from './Icon'
import { journey } from '../data/portfolio'

export default function Journey() {
  return (
    <Section id="journey" eyebrow="My Learning Journey" title="Learning by doing, one project at a time" intro="I did not follow a traditional computer science path. This is how I got here.">
      <ol className="relative space-y-6 border-l border-line pl-8 sm:pl-10">
        {journey.map((j, i) => (
          <Reveal as="li" key={j.title} delay={i * 0.06} className="relative">
            <span className="absolute -left-[3.05rem] top-1 grid h-9 w-9 place-items-center rounded-full border border-line bg-panel text-accent sm:-left-[3.3rem]"><Icon name={j.icon} className="h-4 w-4" /></span>
            <div className="glass rounded-2xl p-5">
              <h3 className="font-display text-base font-semibold text-white">{j.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{j.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

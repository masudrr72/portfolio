import Section from './Section'
import Reveal from './Reveal'
import { Icon, GithubIcon, LinkedinIcon } from './Icon'
import { profile } from '../data/portfolio'

const subject = encodeURIComponent('Opportunity for Masudur Rahman')

export default function Contact() {
  const items = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}?subject=${subject}`, icon: <Icon name="Mail" className="h-5 w-5" /> },
    { label: 'Phone', value: profile.phone, href: profile.phoneHref, icon: <Icon name="Phone" className="h-5 w-5" /> },
    { label: 'LinkedIn', value: 'masudur-rahman', href: profile.linkedin, icon: <LinkedinIcon className="h-5 w-5" />, external: true },
    { label: 'GitHub', value: 'masudrr72', href: profile.github, icon: <GithubIcon className="h-5 w-5" />, external: true },
  ]
  return (
    <Section id="contact" eyebrow="Contact" title="Let's talk" intro="I am looking for opportunities where I can apply data skills to real problems and keep learning inside a team.">
      <div className="grid gap-4 sm:grid-cols-2">
        {items.map((it, i) => (
          <Reveal key={it.label} delay={i * 0.06}>
            <a href={it.href} {...(it.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="glass flex items-center gap-4 rounded-2xl p-5 transition hover:-translate-y-1 hover:border-accent/40">
              <span className="rounded-xl bg-accent/10 p-3 text-accent">{it.icon}</span>
              <span><span className="block text-xs uppercase tracking-wider text-slate-500">{it.label}</span><span className="break-all text-sm text-slate-200">{it.value}</span></span>
            </a>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-8 flex flex-wrap gap-3">
        <a href={`mailto:${profile.email}?subject=${subject}`} className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-7 py-3.5 text-sm font-semibold text-ink transition hover:shadow-[0_0_30px_-4px_rgba(34,211,238,0.6)]">
          <Icon name="Mail" className="h-4 w-4" /> Send me an email
        </a>
        <a href={profile.resume} download="Masudur_Rahman_Resume.pdf" className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium text-white hover:bg-white/10">
          <Icon name="Download" className="h-4 w-4" /> Download Resume
        </a>
      </Reveal>
    </Section>
  )
}

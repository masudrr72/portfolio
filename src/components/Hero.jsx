import { motion } from 'motion/react'
import { profile } from '../data/portfolio'
import { Icon, GithubIcon, LinkedinIcon } from './Icon'

const fade = (i) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section id="top" className="mx-auto grid min-h-screen w-full max-w-6xl items-center gap-12 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
      <div>
        <motion.p {...fade(0)} className="mb-5 inline-flex items-center gap-2 rounded-full border border-line bg-white/5 px-3.5 py-1.5 text-xs text-slate-300">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" /><span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" /></span>
          Open to internships and entry-level roles
        </motion.p>
        <motion.p {...fade(1)} className="text-lg text-slate-400">Hi, I'm</motion.p>
        <motion.h1 {...fade(2)} className="font-display text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">{profile.name}</motion.h1>
        <motion.p {...fade(3)} className="text-gradient mt-4 font-display text-xl font-semibold sm:text-2xl">{profile.headline}</motion.p>
        <motion.p {...fade(4)} className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">{profile.intro}</motion.p>

        <motion.div {...fade(5)} className="mt-8 flex flex-wrap items-center gap-3">
          <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent to-accent2 px-6 py-3 text-sm font-semibold text-ink transition hover:shadow-[0_0_30px_-4px_rgba(34,211,238,0.6)]">
            View My Work <Icon name="ArrowUpRight" className="h-4 w-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
          <a href={profile.resume} download="Masudur_Rahman_Resume.pdf" className="glass inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium text-white transition hover:bg-white/10">
            <Icon name="Download" className="h-4 w-4" /> Download Resume
          </a>
          <a href="#contact" className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-medium text-slate-300 transition hover:text-white">
            <Icon name="Mail" className="h-4 w-4" /> Contact Me
          </a>
        </motion.div>

        <motion.div {...fade(6)} className="mt-8 flex gap-3">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile" className="glass rounded-full p-3 text-slate-300 transition hover:-translate-y-0.5 hover:text-white"><GithubIcon className="h-5 w-5" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile" className="glass rounded-full p-3 text-slate-300 transition hover:-translate-y-0.5 hover:text-white"><LinkedinIcon className="h-5 w-5" /></a>
        </motion.div>
      </div>

      <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }} className="relative mx-auto w-full max-w-sm">
        <div aria-hidden="true" className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-accent/40 via-transparent to-accent2/40 blur-xl" />
        <div className="glass relative overflow-hidden rounded-[2rem] p-2">
          <img src={profile.photo} srcSet={`${profile.photoSmall} 480w, ${profile.photo} 800w`} sizes="(min-width: 1024px) 384px, 90vw" width="800" height="800" alt="Portrait of Masudur Rahman" fetchPriority="high" className="aspect-square w-full rounded-[1.5rem] object-cover object-top" />
        </div>
        <motion.div animate={{ y: [0, -6, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }} className="absolute -bottom-5 -left-4 rounded-2xl border border-line bg-panel px-4 py-3 text-xs shadow-xl sm:-left-8">
          <p className="font-semibold text-white">3 end-to-end projects</p>
          <p className="text-slate-400">SQL, ML, MLOps</p>
        </motion.div>
      </motion.div>
    </section>
  )
}

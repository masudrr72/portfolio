import { profile } from '../data/portfolio'
import { Icon, GithubIcon, LinkedinIcon } from './Icon'

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-5 py-8 sm:flex-row sm:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display font-semibold text-white">{profile.name}</p>
          <p className="text-xs text-slate-500">{profile.headline}</p>
        </div>
        <div className="flex items-center gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="rounded-full p-2.5 text-slate-400 hover:text-white"><GithubIcon className="h-5 w-5" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="rounded-full p-2.5 text-slate-400 hover:text-white"><LinkedinIcon className="h-5 w-5" /></a>
          <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-full p-2.5 text-slate-400 hover:text-white"><Icon name="Mail" className="h-5 w-5" /></a>
          <a href="#top" aria-label="Back to top" className="ml-2 rounded-full border border-line p-2.5 text-slate-300 transition hover:-translate-y-0.5 hover:text-white"><Icon name="ArrowUp" className="h-5 w-5" /></a>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-slate-600">&copy; {new Date().getFullYear()} {profile.name}. All rights reserved.</p>
    </footer>
  )
}

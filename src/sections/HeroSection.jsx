import { motion } from 'framer-motion'
import { ArrowRight, Download, Mail, Send, Sparkles } from 'lucide-react'
import { FaGithub, FaLinkedin, FaHackerrank, FaCode } from 'react-icons/fa'
import useTyped from '../hooks/useTyped'
import { personalInfo } from '../constants/content'

const HeroSection = () => {
  const elRef = useTyped(['Full Stack Developer', 'Python Developer', 'AI & ML Enthusiast', 'Problem Solver'], {
    loop: true,
  })

  return (
    <section id="home" className="relative overflow-hidden px-4 py-20 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-[-10%] top-[-10%] h-64 w-64 rounded-full bg-cyan-500/20 blur-[120px]" />
        <div className="absolute bottom-0 right-[-5%] h-72 w-72 rounded-full bg-fuchsia-500/20 blur-[120px]" />
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <Sparkles size={16} />
            Building intelligent software systems & elegant interfaces
          </div>
          <h1 className="text-4xl font-semibold leading-tight text-white sm:text-6xl lg:text-7xl">
            Hi, I&apos;m <span className="text-cyan-300">{personalInfo.name}</span>
          </h1>
          <p className="mt-6 text-xl text-slate-300 sm:text-2xl">
            I&apos;m a <span ref={elRef} className="font-semibold text-cyan-300" />
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-400">{personalInfo.intro}</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-cyan-400 px-5 py-3 font-medium text-slate-950 transition hover:scale-105">View Projects <ArrowRight size={16} /></a>
            <a href="/resume.pdf" className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 font-medium text-white transition hover:bg-white/10">Download Resume <Download size={16} /></a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-fuchsia-400/30 bg-fuchsia-500/10 px-5 py-3 font-medium text-fuchsia-200 transition hover:bg-fuchsia-500/20">Contact Me <Mail size={16} /></a>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            {personalInfo.socialLinks.map((link) => {
              const Icon =
                link.label === 'GitHub'
                  ? FaGithub
                  : link.label === 'LinkedIn'
                    ? FaLinkedin
                    : link.label === 'Email'
                      ? Mail
                      : link.label === 'LeetCode'
                        ? FaCode
                        : FaHackerrank
              return (
                <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="rounded-full border border-white/10 bg-white/5 p-3 text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-300">
                  <Icon size={18} />
                </a>
              )
            })}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.1 }} className="relative">
          <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-[0_0_120px_rgba(56,189,248,0.12)] backdrop-blur-xl">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Developer Workspace</p>
                <p className="mt-2 text-xl font-semibold text-white">AI + Full Stack</p>
              </div>
              <div className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-sm text-emerald-300">Online</div>
            </div>
            <div className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-slate-950/80 p-3">
              <img src="/src/assets/profile-photo.svg" alt="Ajay Kumar Sah" className="h-full w-full rounded-[1.2rem] object-cover" />
            </div>
            <div className="mt-6 flex items-center gap-3 text-slate-400">
              <Send size={18} className="text-cyan-300" />
              <span>Open for opportunities and collaborations</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default HeroSection

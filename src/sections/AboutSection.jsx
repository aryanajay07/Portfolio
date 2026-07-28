import { motion } from 'framer-motion'
import { BrainCircuit, Rocket, GraduationCap, Sparkles } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { personalInfo } from '../constants/content'

const features = [
  { title: 'Passion for AI & software engineering', icon: BrainCircuit, text: 'I enjoy creating systems that bridge intelligent automation with real user value.' },
  { title: 'Love for impactful applications', icon: Rocket, text: 'I focus on products that deliver measurable improvements to users and businesses.' },
  { title: 'Continuous learning mindset', icon: Sparkles, text: 'Every project is a chance to learn deeper, build faster, and refine craft.' },
  { title: 'Strong academic excellence', icon: GraduationCap, text: 'My journey has been shaped by consistent achievement, scholarships, and recognitions.' },
]

const AboutSection = () => (
  <section id="about" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="About" title="Crafting impact with code, research, and design" description="I blend engineering depth with product intuition to build smart and beautiful digital experiences." />
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <AnimatedCard className="lg:col-span-2">
          <div className="grid gap-8 lg:grid-cols-[1fr_0.8fr]">
            <div>
              <p className="text-lg leading-8 text-slate-300">{personalInfo.intro}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                {personalInfo.stats.map((stat) => (
                  <div key={stat.label} className="rounded-2xl border border-white/10 bg-slate-950/60 px-5 py-4">
                    <div className="text-2xl font-semibold text-white">{stat.value}</div>
                    <div className="mt-1 text-sm text-slate-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-[1.5rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 p-6">
              <h3 className="text-2xl font-semibold text-white">Why this work matters</h3>
              <p className="mt-4 text-base leading-7 text-slate-300">I am motivated by building systems that feel elegant, scale responsibly, and solve meaningful problems in everyday life.</p>
            </div>
          </div>
        </AnimatedCard>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-2">
          {features.map((item, index) => {
            const Icon = item.icon
            return (
              <AnimatedCard key={item.title} delay={index * 0.08}>
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-400/10 text-cyan-300">
                  <Icon size={22} />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-400">{item.text}</p>
              </AnimatedCard>
            )
          })}
        </div>
      </div>
    </div>
  </section>
)

export default AboutSection

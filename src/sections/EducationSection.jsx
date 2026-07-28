import { motion } from 'framer-motion'
import { GraduationCap, Sparkles } from 'lucide-react'
import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { education } from '../constants/content'

const EducationSection = () => (
  <section id="education" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="Education" title="Milestones shaped by curiosity and excellence" description="Each chapter of my academic journey reflects growth, discipline, and a deepening interest in technology." />
      <div className="relative mt-10 space-y-8">
        <div className="absolute left-6 top-0 h-full w-px bg-gradient-to-b from-cyan-400/60 via-fuchsia-400/40 to-transparent" />
        {education.map((item, index) => (
          <motion.div key={item.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.5, delay: index * 0.08 }} className="relative ml-2 pl-14">
            <div className={`absolute left-0 top-1 flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br ${item.accent}`}>
              <GraduationCap size={20} className="text-white" />
            </div>
            <AnimatedCard className="!p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm uppercase tracking-[0.3em] text-cyan-300">{item.period}</p>
                </div>
                <div className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-sm text-cyan-200">
                  <Sparkles size={14} className="mr-1 inline" />
                  Achievement
                </div>
              </div>
              <p className="mt-5 text-base leading-8 text-slate-400">{item.details}</p>
            </AnimatedCard>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default EducationSection

import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { skills } from '../constants/content'

const SkillsSection = () => (
  <section id="skills" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="Skills" title="A toolkit built for modern product development" description="From full-stack web apps to AI-driven experiences, these are the technologies I use to build confidently." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {skills.map((group, index) => (
          <AnimatedCard key={group.category} delay={index * 0.06}>
            <h3 className="text-xl font-semibold text-white">{group.category}</h3>
            <div className="mt-5 flex flex-wrap gap-3">
              {group.items.map((item) => (
                <span key={item} className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-cyan-200">
                  {item}
                </span>
              ))}
            </div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  </section>
)

export default SkillsSection

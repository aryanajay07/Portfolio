import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { timeline } from '../constants/content'

const ExperienceSection = () => (
  <section id="experience" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="Experience" title="A timeline of growth, teaching, and future ambition" description="My experience spans academics, mentorship, and a steadily growing professional journey in software engineering." />
      <div className="grid gap-6 md:grid-cols-2">
        {timeline.map((item, index) => (
          <AnimatedCard key={item.role} delay={index * 0.06}>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">{item.period}</p>
            <h3 className="mt-3 text-xl font-semibold text-white">{item.role}</h3>
            <p className="mt-4 text-base leading-8 text-slate-400">{item.description}</p>
          </AnimatedCard>
        ))}
      </div>
    </div>
  </section>
)

export default ExperienceSection

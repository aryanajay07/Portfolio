import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { techShowcase } from '../constants/content'

const TechnologyShowcase = () => (
  <section id="tech" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="Technology Showcase" title="Tools and platforms that shape how I build" description="A curated view of the modern stack that powers my projects and experiments." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {techShowcase.map((tech, index) => (
          <AnimatedCard key={tech} delay={index * 0.04}>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 text-center text-lg font-semibold text-white transition hover:border-cyan-400/40 hover:text-cyan-200">
              {tech}
            </div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  </section>
)

export default TechnologyShowcase

import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { projects } from '../constants/content'
import { ArrowUpRight } from 'lucide-react'

const ProjectsSection = () => (
  <section id="projects" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="Projects" title="Selected work with depth, polish, and thoughtful UX" description="These projects reflect my range across AI, web applications, and product-minded engineering." />
      <div className="grid gap-6 lg:grid-cols-2">
        {projects.map((project, index) => (
          <AnimatedCard key={project.name} delay={index * 0.08}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">{project.type}</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">{project.name}</h3>
              </div>
              <div className="rounded-full border border-white/10 bg-white/5 p-2 text-slate-400">
                <ArrowUpRight size={18} />
              </div>
            </div>
            <div className="mt-6 h-40 rounded-[1.4rem] border border-white/10 bg-gradient-to-br from-cyan-500/10 via-slate-900/80 to-fuchsia-500/10" />
            <p className="mt-6 text-base leading-8 text-slate-400">{project.description}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {project.tech.map((tech) => (
                <span key={tech} className="rounded-full border border-white/10 bg-slate-950/70 px-3 py-2 text-sm text-slate-300">{tech}</span>
              ))}
            </div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  </section>
)

export default ProjectsSection

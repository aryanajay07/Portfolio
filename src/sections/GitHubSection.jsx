import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'

const GitHubSection = () => (
  <section id="github" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="GitHub" title="Open-source momentum and continuous building" description="A quick look at coding activity, streaks, and project consistency." />
      <div className="grid gap-6 lg:grid-cols-[1fr_0.9fr]">
        <AnimatedCard>
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">GitHub Statistics</p>
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              {['120+ Contributions', '15 Repositories', '7 Streaks'].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center text-white">{item}</div>
              ))}
            </div>
          </div>
        </AnimatedCard>
        <AnimatedCard>
          <div className="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-6">
            <p className="text-sm uppercase tracking-[0.3em] text-cyan-300">Recent Repositories</p>
            <div className="mt-6 space-y-4">
              {['TraffiSight', 'Finance Manager', 'SajiloMart'].map((repo) => (
                <div key={repo} className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-slate-300">
                  <span>{repo}</span>
                  <span className="text-sm text-cyan-300">Active</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedCard>
      </div>
    </div>
  </section>
)

export default GitHubSection

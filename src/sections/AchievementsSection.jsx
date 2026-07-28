import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { achievements } from '../constants/content'

const AchievementsSection = () => (
  <section id="achievements" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="Achievements" title="Honors that reflect consistency and ambition" description="Recognition earned through dedication, scholarship, and participation in the broader tech community." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {achievements.map((achievement, index) => (
          <AnimatedCard key={achievement} delay={index * 0.04}>
            <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 to-fuchsia-500/10 p-5 text-center text-white">
              <p className="text-lg font-semibold">{achievement}</p>
            </div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  </section>
)

export default AchievementsSection

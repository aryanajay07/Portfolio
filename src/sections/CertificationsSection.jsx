import SectionTitle from '../components/SectionTitle'
import AnimatedCard from '../components/AnimatedCard'
import { certifications } from '../constants/content'

const CertificationsSection = () => (
  <section id="certifications" className="px-4 py-24 sm:px-6 lg:px-8">
    <div className="mx-auto max-w-7xl">
      <SectionTitle eyebrow="Certifications" title="Credentials and learning milestones" description="A growing portfolio of professional learning across widely respected platforms." />
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-5">
        {certifications.map((cert, index) => (
          <AnimatedCard key={cert} delay={index * 0.05}>
            <div className="rounded-2xl border border-white/10 bg-slate-950/70 p-5 text-center text-white">
              <p className="text-lg font-semibold">{cert}</p>
            </div>
          </AnimatedCard>
        ))}
      </div>
    </div>
  </section>
)

export default CertificationsSection

import { BrowserRouter } from 'react-router-dom'
import { Helmet, HelmetProvider } from 'react-helmet-async'
import MainLayout from './layouts/MainLayout'
import HeroSection from './sections/HeroSection'
import AboutSection from './sections/AboutSection'
import EducationSection from './sections/EducationSection'
import SkillsSection from './sections/SkillsSection'
import ProjectsSection from './sections/ProjectsSection'
import ExperienceSection from './sections/ExperienceSection'
import CertificationsSection from './sections/CertificationsSection'
import AchievementsSection from './sections/AchievementsSection'
import GitHubSection from './sections/GitHubSection'
import TechnologyShowcase from './sections/TechnologyShowcase'
import ContactSection from './sections/ContactSection'

function App() {
  return (
    <HelmetProvider>
      <BrowserRouter>
        <Helmet>
          <title>Ajay Kumar Sah | Developer Portfolio</title>
          <meta name="description" content="Premium developer portfolio for Ajay Kumar Sah — full-stack developer, Python engineer, and AI/ML enthusiast." />
          <meta property="og:title" content="Ajay Kumar Sah | Developer Portfolio" />
          <meta property="og:description" content="Premium developer portfolio for Ajay Kumar Sah — full-stack developer, Python engineer, and AI/ML enthusiast." />
          <meta property="og:type" content="website" />
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content="Ajay Kumar Sah | Developer Portfolio" />
          <meta name="twitter:description" content="Premium developer portfolio for Ajay Kumar Sah — full-stack developer, Python engineer, and AI/ML enthusiast." />
        </Helmet>
        <MainLayout>
          <HeroSection />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection />
          <ExperienceSection />
          <CertificationsSection />
          <AchievementsSection />
          <GitHubSection />
          <TechnologyShowcase />
          <ContactSection />
        </MainLayout>
      </BrowserRouter>
    </HelmetProvider>
  )
}

export default App

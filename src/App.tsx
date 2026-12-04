import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { ProblemSection } from './components/ProblemSection'
import { NetworkSimulator } from './components/NetworkSimulator'
import { AppMobileSection } from './components/app-mobile/AppMobileSection'
import { InfraSection } from './components/InfraSection'
import { CocreacionSection } from './components/CocreacionSection'
import { DesarrolloSection } from './components/DesarrolloSection'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <div className="min-h-screen">
      <Nav />
      <Hero />
      <ProblemSection />
      <NetworkSimulator />
      <AppMobileSection />
      <InfraSection />
      <CocreacionSection />
      <DesarrolloSection />
      <Footer />
    </div>
  )
}

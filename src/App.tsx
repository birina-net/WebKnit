import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { PortfolioSection } from './components/PortfolioSection';
import { CapabilitiesSection } from './components/CapabilitiesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#021517] text-[#F4F7F7]">
      <Navbar onStartProject={() => scrollToSection('contact')} />

      <main>
        <HeroSection onExploreWork={() => scrollToSection('work')} />

        <PortfolioSection />

        <CapabilitiesSection onStartProject={() => scrollToSection('contact')} />

        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

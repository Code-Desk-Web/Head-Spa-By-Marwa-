import { AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesJourney } from './components/ServicesJourney';
import { SessionTypesSection } from './components/SessionTypesSection';
import { FullBodyMassageSection } from './components/FullBodyMassageSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#1E1E20] text-[#F9F7F4]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesJourney />
        <SessionTypesSection />
        <FullBodyMassageSection />
      </main>
      <FooterSection />
    </div>
  );
}

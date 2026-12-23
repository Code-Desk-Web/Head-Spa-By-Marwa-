import { AboutSection } from './components/AboutSection';
import { FooterSection } from './components/FooterSection';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServicesJourney } from './components/ServicesJourney';
import { SessionTypesSection } from './components/SessionTypesSection';

export default function App() {
  return (
    <div className="min-h-screen bg-[#1E1E20] text-[#F9F7F4]">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesJourney />
        <SessionTypesSection />
      </main>
      <FooterSection />
    </div>
  );
}

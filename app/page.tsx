import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import JourneySection from './components/JourneySection';
import FlowerGardenSection from './components/FlowerGardenSection';
import MapSection from './components/MapSection';
import StartingPointSection from './components/StartingPointSection';
import HanbokInfoSection from './components/HanbokInfoSection';
import FinalCTASection from './components/FinalCTASection';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main style={{ background: '#000000' }}>
      <NavBar />
      <HeroSection />
      <JourneySection />
      <FlowerGardenSection />
      {/* MapSection has built-in black↔white gradient transitions */}
      <MapSection />
      <StartingPointSection />
      <HanbokInfoSection />
      <div id="cta">
        <FinalCTASection />
      </div>
      <Footer />
    </main>
  );
}

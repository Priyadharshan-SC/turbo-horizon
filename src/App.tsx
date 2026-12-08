import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { ScrollProgress } from './components/ScrollProgress';
import { GlobalSpotlight } from './components/GlobalSpotlight';
import { HeroSection } from './components/HeroSection';
import { MissionBriefing } from './components/MissionBriefing';
import { TracksSection } from './components/TracksSection';
import { TimelineSection } from './components/TimelineSection';
import { PrizeSection } from './components/PrizeSection';
import { RegistrationSection } from './components/RegistrationSection';
import { EquipmentChecklist } from './components/EquipmentChecklist';
import { VenueSection } from './components/VenueSection';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { RegistrationModal } from './components/RegistrationModal';

export function App() {
  const [registrationModalOpen, setRegistrationModalOpen] = useState(false);

  const openRegistration = () => setRegistrationModalOpen(true);

  return (
    <div className="min-h-screen w-full bg-[#080A0D] text-[#F5F5F5] flex flex-col relative">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#F5C518] focus:text-[#080A0D] focus:font-mono-tech focus:text-xs focus:font-bold"
      >
        Skip to main content
      </a>

      <ScrollProgress />
      <GlobalSpotlight />
      <Navbar onOpenRegistration={openRegistration} />

      <main id="main-content" className="flex-1 w-full">
        <HeroSection onOpenRegistration={openRegistration} />
        <MissionBriefing />
        <TracksSection />
        <TimelineSection />
        <PrizeSection />
        <RegistrationSection onOpenRegistration={openRegistration} />
        <EquipmentChecklist />
        <VenueSection />
        <FAQSection />
        <FinalCTA onOpenRegistration={openRegistration} />
      </main>

      <Footer />

      <RegistrationModal
        isOpen={registrationModalOpen}
        onClose={() => setRegistrationModalOpen(false)}
      />
    </div>
  );
}

export default App;

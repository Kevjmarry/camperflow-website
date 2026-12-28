import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import ProblemSection from '@/components/ProblemSection';
import OutcomesSection from '@/components/OutcomesSection';
import AddOnMomentSection from '@/components/AddOnMomentSection';
import OperationsMomentSection from '@/components/OperationsMomentSection';
import ChecklistMomentSection from '@/components/ChecklistMomentSection';
import GuestExperienceMomentSection from '@/components/GuestExperienceMomentSection';
import FounderSection from '@/components/FounderSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import FleetLinks from '@/components/FleetLinks';
import FreeSetupSection from '@/components/FreeSetupSection';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';
import HomeJsonLd from '@/components/HomeJsonLd';
import {pageMetadata} from '@/lib/metadata';

export function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  return pageMetadata(params, 'home');
}

export default function LocalePage() {
  return (
    <div
      className="homepage relative overflow-hidden"
      style={{ background: '#eef4ff' }}
    >
      <style>{`
        .homepage .ribbon-root { mix-blend-mode: multiply; }
        .homepage main, .homepage footer { position: relative; z-index: 25; }
      `}</style>
      <HomeJsonLd />
      <AnimatedRibbon />
      <Navbar />
      <main>

        {/* ── 1. Hero ────────────────────────────────────────────────── */}
        <HeroSection />

        {/* ── 2. Three outcomes ──────────────────────────────────────── */}
        <OutcomesSection />

        {/* ── 3. Problem ─────────────────────────────────────────────── */}
        <ProblemSection />

        {/* ── 4. Founder credibility ─────────────────────────────────── */}
        <FounderSection />

        {/* ── 5. Operations Moment ───────────────────────────────────── */}
        <OperationsMomentSection />

        {/* ── 6. Checklist Moment ────────────────────────────────────── */}
        <ChecklistMomentSection />

        {/* ── 7. Guest Experience Moment ─────────────────────────────── */}
        <GuestExperienceMomentSection />

        {/* ── 8. Add-on: Online booking ──────────────────────────────── */}
        {/* TODO(screenshot): booking widget on a sample website — pass src/width/height when ready */}
        <AddOnMomentSection which="booking" href="/online-booking" url="online-booking" calcLink />

        {/* ── 9. Add-on: Digital contracts ───────────────────────────── */}
        {/* TODO(screenshot): contract signing on a tablet — pass src/width/height when ready */}
        <AddOnMomentSection which="contracts" href="/contracts" url="contracts" reverse />

        {/* ── 10. Free setup service ─────────────────────────────────── */}
        <FreeSetupSection location="home_free_setup" />

        {/* ── 11. Links to the landing page for each kind of fleet ───── */}
        <FleetLinks className="pt-4 pb-10" />

        {/* ── 12. Final CTA ──────────────────────────────────────────── */}
        <FinalCtaSection />

      </main>
      <ScrollObserver />
      <Footer />
    </div>
  );
}

import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import AnimatedRibbon from '@/components/AnimatedRibbon';
import ProblemSection from '@/components/ProblemSection';
import OperationsMomentSection from '@/components/OperationsMomentSection';
import ChecklistMomentSection from '@/components/ChecklistMomentSection';
import GuestExperienceMomentSection from '@/components/GuestExperienceMomentSection';
import FounderSection from '@/components/FounderSection';
import FinalCtaSection from '@/components/FinalCtaSection';
import Footer from '@/components/Footer';
import ScrollObserver from '@/components/ScrollObserver';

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
      <AnimatedRibbon />
      <Navbar />
      <main>

        {/* ── 1. Hero ────────────────────────────────────────────────── */}
        <HeroSection />

        {/* ── 2. Problem ─────────────────────────────────────────────── */}
        <ProblemSection />

        {/* ── 3. Founder credibility ─────────────────────────────────── */}
        <FounderSection />

        {/* ── 4. Operations Moment ───────────────────────────────────── */}
        <OperationsMomentSection />

        {/* ── 5. Checklist Moment ────────────────────────────────────── */}
        <ChecklistMomentSection />

        {/* ── 6. Guest Experience Moment ─────────────────────────────── */}
        <GuestExperienceMomentSection />

        {/* ── 7. Final CTA ───────────────────────────────────────────── */}
        <FinalCtaSection />

      </main>
      <ScrollObserver />
      <Footer />
    </div>
  );
}

import { useState } from 'react';
import { AudienceSection } from './components/AudienceSection';
import { CurriculumSection } from './components/CurriculumSection';
import { FaqSection } from './components/FaqSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { MociPdfSection } from './components/MociPdfSection';
import { PackagesSection } from './components/PackagesSection';
import { SpecificationsSection } from './components/SpecificationsSection';
import { SubjectPreviewSection } from './components/SubjectPreviewSection';
import { Toast } from './components/Toast';
import { ZoomModal } from './components/ZoomModal';
import { EXTERNAL_LINKS } from './data/content';
import { useClipboard } from './hooks/useClipboard';
import { useToast } from './hooks/useToast';
import type { SubjectDetail } from './types/worksheet';

export default function App() {
  const { toast, showToast } = useToast();
  const { copyText } = useClipboard(showToast);

  const [zoomSubject, setZoomSubject] = useState<SubjectDetail | null>(null);

  const handleCopyMociLink = () => {
    void copyText(
      EXTERNAL_LINKS.mociPdf,
      'Tautan mocipdf.isparmo.com disalin!'
    );
  };

  return (
    <div className="min-h-screen bg-warm-50 text-slate-900">
      <Header />

      <main id="top">
        <HeroSection />
        <AudienceSection />
        <CurriculumSection />
        <SubjectPreviewSection onZoomPreview={setZoomSubject} />
        <MociPdfSection
          onCopyMociLink={handleCopyMociLink}
          onNotify={showToast}
        />
        <PackagesSection />
        <SpecificationsSection />
        <FaqSection />
      </main>

      <Footer />

      <ZoomModal
        subject={zoomSubject}
        onClose={() => setZoomSubject(null)}
      />

      <Toast toast={toast} />
    </div>
  );
}

import { useState } from 'react';

import { About } from './components/About';
import { BackToTop } from './components/BackToTop';
import { CounterSection } from './components/CounterSection';
import { CursorGlow } from './components/CursorGlow';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Gallery } from './components/Gallery';
import { Hero } from './components/Hero';
import { JoinSection } from './components/JoinSection';
import { Lightbox } from './components/Lightbox';
import { MobileMenu } from './components/MobileMenu';
import { NavBar } from './components/NavBar';
import { ParticlesCanvas } from './components/ParticlesCanvas';
import { QuoteSection } from './components/QuoteSection';
import { SeasonTimeline } from './components/SeasonTimeline';
import { Specs } from './components/Specs';
import { Sponsors } from './components/Sponsors';
import { Ticker } from './components/Ticker';
import { Values } from './components/Values';
import {
  defaultEmblem,
  gallerySlots,
  navigableSectionIds,
  navItems,
  tickerItems,
} from './data/siteContent';
import { useActiveSection } from './hooks/useActiveSection';
import { useGalleryImages } from './hooks/useGalleryImages';
import { useStoredString } from './hooks/useStoredString';
import { readFileAsDataUrl, validateImageFile } from './lib/uploads';

const galleryUploadSlotIds = gallerySlots.filter(slot => slot.id !== 0).map(slot => slot.id);

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Something went wrong. Please try again.';
}

async function loadImageFromFile(file: File) {
  validateImageFile(file);
  return readFileAsDataUrl(file);
}

function App() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);
  const [emblem, setEmblem] = useStoredString(defaultEmblem);
  const activeSection = useActiveSection(navigableSectionIds);
  const { images, setGalleryImage } = useGalleryImages(galleryUploadSlotIds);

  const handleEmblemUpload = async (file: File) => {
    try {
      const imageSrc = await loadImageFromFile(file);
      setEmblem(imageSrc);
    } catch (error) {
      window.alert(getErrorMessage(error));
    }
  };

  const handleGalleryUpload = async (slotId: number, file: File) => {
    try {
      const imageSrc = await loadImageFromFile(file);
      const saved = setGalleryImage(slotId, imageSrc);

      if (!saved) {
        throw new Error('Error saving image. Storage might be full.');
      }
    } catch (error) {
      window.alert(getErrorMessage(error));
    }
  };

  return (
    <div id="top" className="bg-deep text-copy relative min-h-svh overflow-x-hidden">
      <ParticlesCanvas />
      <CursorGlow />
      <Lightbox imageSrc={lightboxSrc} onClose={() => setLightboxSrc(null)} />
      <NavBar
        emblem={emblem}
        items={navItems}
        activeSection={activeSection}
        mobileOpen={mobileOpen}
        onToggleMenu={() => setMobileOpen(current => !current)}
      />
      <MobileMenu
        items={navItems}
        activeSection={activeSection}
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <main className="relative z-10">
        <Hero emblem={emblem} onUpload={handleEmblemUpload} />
        <Ticker items={tickerItems} />
        <About emblem={emblem} />
        <CounterSection />
        <Specs />
        <Values />
        <SeasonTimeline />
        <Gallery
          emblem={emblem}
          slots={gallerySlots}
          images={images}
          onUpload={handleGalleryUpload}
          onOpenLightbox={setLightboxSrc}
        />
        <QuoteSection />
        <Sponsors />
        <Faq />
        <JoinSection />
      </main>

      <Footer emblem={emblem} />
      <BackToTop />
    </div>
  );
}

export default App;

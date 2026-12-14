import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ServiceCards } from './components/ServiceCards';
import { DoctorsSection } from './components/DoctorsSection';
import { PriceAndAboutSection } from './components/PriceAndAboutSection';
import { AIConsultantChat } from './components/AIConsultantChat';
import { BookingModal, ModalMode } from './components/BookingModal';
import { CLINIC_INFO } from './data/clinicData';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [modalPreset, setModalPreset] = useState<string | undefined>(undefined);

  useEffect(() => {
    const ids = ['home', 'services', 'doctors', 'about', 'prices', 'contacts'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 140;
      for (let i = ids.length - 1; i >= 0; i -= 1) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(ids[i]);
          return;
        }
      }
      setActiveSection('home');
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const openCallback = () => {
    setModalPreset(undefined);
    setModalMode('callback');
  };

  const openAppointment = (preset?: string) => {
    setModalPreset(preset);
    setModalMode('appointment');
  };

  return (
    <>
      <Header
        activeSection={activeSection}
        onOpenCallback={openCallback}
        onOpenAppointment={openAppointment}
      />

      <main>
        <HeroSection onOpenAppointment={openAppointment} />
        <ServiceCards onSelectService={(name) => openAppointment(name)} />
        <DoctorsSection onBookDoctor={(doc) => openAppointment(doc)} />
        <PriceAndAboutSection onOpenAppointment={openAppointment} />
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-inner">
            <span>
              © {new Date().getFullYear()} {CLINIC_INFO.fullName} · {CLINIC_INFO.addressLine1},{' '}
              {CLINIC_INFO.addressLine2}
            </span>
            <span>
              Запись: <a href={CLINIC_INFO.phoneHref}>{CLINIC_INFO.phoneDisplay}</a> ·{' '}
              <a href={CLINIC_INFO.vkUrl} target="_blank" rel="noreferrer">
                {CLINIC_INFO.vkHandle}
              </a>
            </span>
          </div>
        </div>
      </footer>

      <AIConsultantChat onOpenAppointment={openAppointment} />

      <BookingModal
        key={`${modalMode ?? 'closed'}-${modalPreset ?? ''}`}
        mode={modalMode}
        presetTopic={modalPreset}
        onClose={() => setModalMode(null)}
      />
    </>
  );
}

export default App;

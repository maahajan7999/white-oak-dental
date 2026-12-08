import { useEffect, useState } from 'react';
import { Route, Routes, useLocation } from 'react-router';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { WhatsAppModal } from './components/WhatsAppModal';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PrivacyPage } from './pages/PrivacyPage';
import { ServicesPage } from './pages/ServicesPage';
import { ThankYouPage } from './pages/ThankYouPage';

export default function App() {
  const [whatsAppOpen, setWhatsAppOpen] = useState<boolean>(false);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F6F3] text-[#0E0F10]">
      <Header />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage onWhatsAppClick={() => setWhatsAppOpen(true)} />} />
          <Route
            path="/services"
            element={<ServicesPage onWhatsAppClick={() => setWhatsAppOpen(true)} />}
          />
          <Route path="/about" element={<AboutPage />} />
          <Route
            path="/contact"
            element={<ContactPage onWhatsAppClick={() => setWhatsAppOpen(true)} />}
          />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />

      <WhatsAppModal open={whatsAppOpen} onClose={() => setWhatsAppOpen(false)} />
    </div>
  );
}

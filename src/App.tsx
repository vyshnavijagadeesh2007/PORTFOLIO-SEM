import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { AchievementsSection } from './components/AchievementsSection';
import { CertificationsSection } from './components/CertificationsSection';
import { ContactSection } from './components/ContactSection';
import { EducationSection } from './components/EducationSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PrintableResume } from './components/PrintableResume';
import { ProjectsSection } from './components/ProjectsSection';
import { ResumeSection } from './components/ResumeSection';
import { SkillsSection } from './components/SkillsSection';
import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  type AchievementItem,
  type CertificationItem,
} from './data/portfolio';

const CERTS_STORAGE_KEY = 'vyshnavi_portfolio_certifications_v1';
const ACHIEVEMENTS_STORAGE_KEY = 'vyshnavi_portfolio_achievements_v1';

function readStoredList<T>(key: string, fallback: T[]): T[] {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as T[]) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [certifications, setCertifications] = useState<CertificationItem[]>(() =>
    readStoredList(CERTS_STORAGE_KEY, CERTIFICATIONS)
  );
  const [achievements, setAchievements] = useState<AchievementItem[]>(() =>
    readStoredList(ACHIEVEMENTS_STORAGE_KEY, ACHIEVEMENTS)
  );
  const [toast, setToast] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CERTS_STORAGE_KEY,
        JSON.stringify(certifications)
      );
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [certifications]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        ACHIEVEMENTS_STORAGE_KEY,
        JSON.stringify(achievements)
      );
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [achievements]);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSaveCertification = useCallback((item: CertificationItem) => {
    setCertifications((prev) => {
      const exists = prev.some((c) => c.id === item.id);
      return exists ? prev.map((c) => (c.id === item.id ? item : c)) : [...prev, item];
    });
  }, []);

  const handleDeleteCertification = useCallback((id: string) => {
    setCertifications((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const handleSaveAchievement = useCallback((item: AchievementItem) => {
    setAchievements((prev) => {
      const exists = prev.some((a) => a.id === item.id);
      return exists ? prev.map((a) => (a.id === item.id ? item : a)) : [...prev, item];
    });
  }, []);

  const handleDeleteAchievement = useCallback((id: string) => {
    setAchievements((prev) => prev.filter((a) => a.id !== id));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="no-print min-h-screen bg-transparent text-[#F2F4FB]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[#7A5AF8] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content">
          <HeroSection
            certifications={certifications}
            achievements={achievements}
            onDownloadNotify={notify}
          />
          <AboutSection />
          <EducationSection />
          <SkillsSection />
          <ProjectsSection onNotify={notify} />
          <CertificationsSection
            items={certifications}
            onSaveItem={handleSaveCertification}
            onDeleteItem={handleDeleteCertification}
            onNotify={notify}
          />
          <AchievementsSection
            items={achievements}
            onSaveItem={handleSaveAchievement}
            onDeleteItem={handleDeleteAchievement}
            onNotify={notify}
          />
          <ResumeSection
            certifications={certifications}
            achievements={achievements}
            onNotify={notify}
          />
          <ContactSection onNotify={notify} />
        </main>

        <Footer />

        {/* Subtle accessible toast confirmation for downloads / copy / edits */}
        <AnimatePresence>
          {toast && (
            <motion.div
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="fixed bottom-5 right-5 z-50 rounded-xl border border-[rgba(139,107,255,0.45)] bg-[#101733]/95 px-4 py-2.5 text-xs font-medium text-[#F4F6FD] shadow-lg backdrop-blur-md"
            >
              {toast}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Dedicated clean white sheet when user prints resume */}
      <PrintableResume
        certifications={certifications}
        achievements={achievements}
      />
    </MotionConfig>
  );
}

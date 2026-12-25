import { useCallback, useEffect, useState } from 'react';
import App from './App';
import { ServicePage } from './components/ServicePage';
import { matchServiceSlug, type ServiceSlug } from './data/servicePages';

const HOME_TITLE = 'Sri Sri Ayurveda Wellness Centre Thrissur | Wellness & Massage';
const HOME_DESCRIPTION =
  'Authentic Ayurvedic massage, Panchakarma & Nadi Pariksha in Thrissur. Experienced doctors, peaceful wellness center & transparent packages. Book today.';
const HOME_CANONICAL = 'https://www.srisriayu.com/';

function syncHomeHeadMeta() {
  document.title = HOME_TITLE;
  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };
  setMeta('meta[name="description"]', HOME_DESCRIPTION);
  setMeta('meta[property="og:title"]', HOME_TITLE);
  setMeta('meta[property="og:description"]', HOME_DESCRIPTION);
  setMeta('meta[property="og:url"]', HOME_CANONICAL);
  setMeta('meta[name="twitter:title"]', HOME_TITLE);
  setMeta('meta[name="twitter:description"]', HOME_DESCRIPTION);
  const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalEl) canonicalEl.setAttribute('href', HOME_CANONICAL);
}

export function RouterApp() {
  const [activeSlug, setActiveSlug] = useState<ServiceSlug | null>(() =>
    matchServiceSlug(window.location.pathname)
  );

  useEffect(() => {
    const handlePopState = () => {
      const nextSlug = matchServiceSlug(window.location.pathname);
      setActiveSlug(nextSlug);
      if (!nextSlug) syncHomeHeadMeta();
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = useCallback((target: string) => {
    const [pathPart, hashPart] = target.split('#');
    const normalizedPath = pathPart || '/';
    const nextUrl = hashPart ? `${normalizedPath}#${hashPart}` : normalizedPath;

    window.history.pushState({}, '', nextUrl);
    const nextSlug = matchServiceSlug(normalizedPath);
    setActiveSlug(nextSlug);

    if (!nextSlug) {
      syncHomeHeadMeta();
      if (hashPart) {
        window.requestAnimationFrame(() => {
          window.setTimeout(() => {
            const el = document.getElementById(hashPart);
            if (el) {
              el.scrollIntoView({ behavior: 'smooth' });
            }
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }
  }, []);

  if (activeSlug) {
    return <ServicePage slug={activeSlug} onNavigate={navigate} />;
  }

  return <App onNavigate={navigate} />;
}

import { useEffect, useRef, useState } from 'react';
import {
  Phone,
  MapPin,
  Clock,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Star,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import {
  CLINIC_INFO,
  WELLNESS_PACKAGES,
  GOOGLE_REVIEWS,
  type WellnessPackage,
} from '../data/clinicData';
import {
  SERVICE_PAGES,
  SERVICE_PAGE_LIST,
  type ServiceSlug,
} from '../data/servicePages';
import { PackageBookingModal } from './PackageBookingModal';
import { PosterModal } from './PosterModal';
import {
  InstagramIcon,
  FacebookIcon,
  YouTubeIcon,
  WhatsAppIcon,
} from './ClinicIcons';

interface ServicePageProps {
  slug: ServiceSlug;
  onNavigate: (path: string) => void;
}

function updateHeadMeta(title: string, description: string, canonicalUrl: string) {
  document.title = title;

  const setMeta = (selector: string, content: string) => {
    const el = document.querySelector<HTMLMetaElement>(selector);
    if (el) el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:url"]', canonicalUrl);
  setMeta('meta[name="twitter:title"]', title);
  setMeta('meta[name="twitter:description"]', description);

  const canonicalEl = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (canonicalEl) {
    canonicalEl.setAttribute('href', canonicalUrl);
  }
}

export function ServicePage({ slug, onNavigate }: ServicePageProps) {
  const page = SERVICE_PAGES[slug];
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [bookingPkg, setBookingPkg] = useState<{
    name: string;
    malayalamName?: string;
    setting?: string;
  } | null>(null);
  const [activePosterPkg, setActivePosterPkg] = useState<WellnessPackage | null>(null);

  useEffect(() => {
    const canonicalUrl = `${CLINIC_INFO.websiteUrl}${page.path}`;
    updateHeadMeta(page.seoTitle, page.seoDescription, canonicalUrl);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
  }, [page]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesDropdownOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setServicesDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const relatedPackages = page.relatedPackageIds
    .map((id) => WELLNESS_PACKAGES.find((p) => p.id === id))
    .filter((p): p is WellnessPackage => Boolean(p));

  const relatedReviews = page.reviewIds
    .map((id) => GOOGLE_REVIEWS.find((r) => r.id === id))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  const otherServices = SERVICE_PAGE_LIST.filter((item) => item.slug !== slug);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, path: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setServicesDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen bg-[#FAFAF7] text-[#1A241E]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#E2E6DF] bg-[#FAFAF7]/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1E4631]"
          >
            <span className="inline-flex h-10 w-16 shrink-0 items-center justify-center overflow-hidden">
              <img
                src={CLINIC_INFO.logoImage}
                alt="SriSri Ayurveda logo"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[2.25] object-contain mix-blend-multiply"
              />
            </span>
            <span className="font-display text-lg font-semibold tracking-tight text-[#1A241E]">
              {CLINIC_INFO.brandShort}
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-5 text-sm font-medium text-[#3F4B43]"
          >
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-[#1E4631] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Home
            </a>

            {/* Services Dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setServicesDropdownOpen((prev) => !prev)}
                aria-expanded={servicesDropdownOpen}
                aria-haspopup="menu"
                className="inline-flex items-center gap-1 font-semibold text-[#1E4631] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
              >
                Services
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform ${
                    servicesDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {servicesDropdownOpen && (
                <div
                  role="menu"
                  className="absolute left-0 top-full mt-2 w-80 rounded-xl border border-[#D4DAD0] bg-white p-2 shadow-lg"
                >
                  {SERVICE_PAGE_LIST.map((svc) => {
                    const isActive = svc.slug === slug;
                    return (
                      <a
                        key={svc.slug}
                        role="menuitem"
                        href={svc.path}
                        onClick={(e) => handleLinkClick(e, svc.path)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`block rounded-lg px-3 py-2.5 transition-colors ${
                          isActive
                            ? 'bg-[#EDF5EF] text-[#1E4631]'
                            : 'text-[#1A241E] hover:bg-[#F4F7F2]'
                        }`}
                      >
                        <span className="flex items-center justify-between gap-2">
                          <span className="text-sm font-semibold">{svc.navLabel}</span>
                          <span className="rounded bg-[#E5F0E8] px-1.5 py-0.5 text-[10px] font-semibold text-[#163625]">
                            {svc.shortTag}
                          </span>
                        </span>
                        <span className="mt-0.5 block text-xs text-[#556158] line-clamp-2">
                          {svc.anchorText}
                        </span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>

            <a
              href="/#packages"
              onClick={(e) => handleLinkClick(e, '/#packages')}
              className="hover:text-[#1E4631] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Packages
            </a>
            <a
              href="/#home-care"
              onClick={(e) => handleLinkClick(e, '/#home-care')}
              className="hover:text-[#1E4631] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Home Care
            </a>
            <a
              href="/#location"
              onClick={(e) => handleLinkClick(e, '/#location')}
              className="hover:text-[#1E4631] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              Location
            </a>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href={CLINIC_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SriSri Ayurveda on Instagram"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#3F4B43] transition-colors hover:border-[#1E4631] hover:text-[#1E4631]"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a
              href={CLINIC_INFO.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SriSri Ayurveda on Facebook"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#3F4B43] transition-colors hover:border-[#1E4631] hover:text-[#1E4631]"
            >
              <FacebookIcon className="h-4 w-4" />
            </a>
            <a
              href={CLINIC_INFO.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="SriSri Ayurveda on YouTube"
              className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#3F4B43] transition-colors hover:border-[#1E4631] hover:text-[#1E4631]"
            >
              <YouTubeIcon className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() =>
                setBookingPkg({
                  name: page.bookingDefaultName,
                  malayalamName: page.malayalamSubtitle,
                  setting: 'Thrissur Clinic',
                })
              }
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#1E4631] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#163625] whitespace-nowrap shrink-0"
            >
              Book Visit
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E6DF] text-[#1A241E] md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-[#E2E6DF] bg-[#FAFAF7] px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-2 text-sm font-medium text-[#1A241E]">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="py-1.5 hover:text-[#1E4631]"
              >
                Home
              </a>
              <div className="rounded-lg border border-[#E2E6DF] bg-white p-2.5">
                <p className="px-1 pb-1.5 text-[11px] font-semibold tracking-wide text-[#B45F27] uppercase">
                  Our Services
                </p>
                <div className="flex flex-col gap-1">
                  {SERVICE_PAGE_LIST.map((svc) => (
                    <a
                      key={svc.slug}
                      href={svc.path}
                      onClick={(e) => handleLinkClick(e, svc.path)}
                      className={`rounded-md px-2 py-1.5 text-sm ${
                        svc.slug === slug
                          ? 'bg-[#EDF5EF] font-semibold text-[#1E4631]'
                          : 'hover:bg-[#F4F7F2]'
                      }`}
                    >
                      {svc.navLabel}{' '}
                      <span className="text-xs text-[#556158]">· {svc.shortTag}</span>
                    </a>
                  ))}
                </div>
              </div>
              <a
                href="/#packages"
                onClick={(e) => handleLinkClick(e, '/#packages')}
                className="py-1.5 hover:text-[#1E4631]"
              >
                All Wellness Packages
              </a>
              <a
                href="/#location"
                onClick={(e) => handleLinkClick(e, '/#location')}
                className="py-1.5 hover:text-[#1E4631]"
              >
                Location &amp; Hours
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setBookingPkg({
                    name: page.bookingDefaultName,
                    malayalamName: page.malayalamSubtitle,
                    setting: 'Thrissur Clinic',
                  });
                }}
                className="mt-1 inline-flex items-center justify-center rounded-lg bg-[#1E4631] px-4 py-2.5 text-sm font-medium text-white"
              >
                {page.primaryCtaLabel}
              </button>
            </nav>
          </div>
        )}
      </header>

      <main>
        {/* Hero Section */}
        <section className="border-b border-[#E2E6DF] bg-[#F4F7F2]">
          <div className="mx-auto max-w-6xl px-4 pt-6 pb-12 sm:px-6 lg:px-8 lg:pt-8 lg:pb-14">
            {/* Breadcrumbs */}
            <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs text-[#556158]">
              <a
                href="/"
                onClick={(e) => handleLinkClick(e, '/')}
                className="inline-flex items-center gap-1 hover:text-[#1E4631] hover:underline"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Home
              </a>
              <span aria-hidden="true">/</span>
              <span>Services</span>
              <span aria-hidden="true">/</span>
              <span className="font-medium text-[#1A241E]">{page.navLabel}</span>
            </nav>

            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  {page.eyebrow}
                </p>
                <h1
                  className="mt-2.5 font-display font-semibold tracking-tight text-[#1A241E] text-balance"
                  style={{ fontSize: 'clamp(1.95rem, 3.6vw, 3rem)', lineHeight: 1.14 }}
                >
                  {page.h1}
                </h1>
                <p className="mt-2 font-malayalam text-sm font-medium text-[#1E4631] sm:text-base">
                  {page.malayalamSubtitle}
                </p>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#3F4B43]">
                  {page.intro}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      setBookingPkg({
                        name: page.bookingDefaultName,
                        malayalamName: page.malayalamSubtitle,
                        setting: 'Thrissur Clinic',
                      })
                    }
                    className="inline-flex items-center gap-2 rounded-lg bg-[#1E4631] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#163625]"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#6EE79E]" />
                    {page.primaryCtaLabel}
                  </button>
                  <a
                    href={CLINIC_INFO.telHref}
                    className="inline-flex items-center gap-2 rounded-lg border border-[#C8D4C9] bg-white px-4 py-3 text-sm font-medium text-[#1A241E] transition-colors hover:border-[#1E4631] hover:text-[#1E4631]"
                  >
                    <Phone className="h-4 w-4 text-[#1E4631]" />
                    Call {CLINIC_INFO.phoneDisplay}
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-[#4A564D] sm:text-sm">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5 text-[#1E4631]" />
                    Kunnath Lane, near Thiruvambady Temple, Thrissur
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{CLINIC_INFO.googleRating} ★ on Google Reviews</span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="overflow-hidden rounded-2xl border border-[#D4E2D8] bg-white p-2.5 shadow-sm">
                  <img
                    src={page.heroImage}
                    alt={page.heroImageAlt}
                    referrerPolicy="no-referrer"
                    className="h-64 w-full rounded-xl object-cover object-center sm:h-80"
                  />
                  <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1 text-xs">
                    <span className="font-semibold text-[#1A241E]">
                      {CLINIC_INFO.doctorName} · BAMS, PGDACT, PGDAN
                    </span>
                    <span className="text-[#556158]">Mon–Sat 9 AM–6:30 PM</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Key Facts Strip */}
            <div className="mt-8 grid grid-cols-2 divide-y divide-[#D4E2D8] rounded-xl border border-[#D4E2D8] bg-white sm:grid-cols-4 sm:divide-x sm:divide-y-0">
              {page.keyFacts.map((fact) => (
                <div key={fact.label} className="px-5 py-4">
                  <p className="text-[11px] font-semibold tracking-wide text-[#B45F27] uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 font-display text-xl font-semibold text-[#1A241E]">
                    {fact.value}
                  </p>
                  <p className="mt-0.5 text-xs text-[#556158]">{fact.note}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Consultation Modes (In-Clinic & Online — Nadi Pariksha page) */}
        {page.consultationModes && page.consultationModes.length > 0 && (
          <section className="border-b border-[#E2E6DF] bg-white py-14 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  Booking Options
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                  {page.consultationModesHeading ?? 'Choose in-clinic or online consultation'}
                </h2>
              </div>
              <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {page.consultationModes.map((mode) => (
                  <article
                    key={mode.id}
                    className="flex flex-col justify-between rounded-xl border border-[#D4E2D8] bg-[#F5F9F6] p-6"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md bg-[#1E4631] px-2.5 py-1 text-[11px] font-semibold text-white">
                          {mode.badge}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A564D]">
                          <Clock className="h-3.5 w-3.5 text-[#1E4631]" />
                          {mode.duration}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-semibold text-[#1A241E]">
                        {mode.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#3F4B43]">
                        {mode.description}
                      </p>
                      <ul className="mt-4 space-y-2 text-sm text-[#2C3A31]">
                        {mode.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-2">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4631]" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="mt-5 flex flex-wrap gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() =>
                          setBookingPkg({
                            name: mode.bookingName,
                            setting: `${mode.duration} · ${mode.badge}`,
                          })
                        }
                        className="inline-flex items-center gap-2 rounded-lg bg-[#1E4631] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163625]"
                      >
                        <WhatsAppIcon className="h-4 w-4 text-[#6EE79E]" />
                        {mode.ctaLabel}
                      </button>
                      <a
                        href={CLINIC_INFO.telHref}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#C8D4C9] bg-white px-4 py-2.5 text-sm font-medium text-[#1A241E] hover:border-[#1E4631] hover:text-[#1E4631]"
                      >
                        <Phone className="h-4 w-4 text-[#1E4631]" />
                        Call Clinic
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Treatment Details, Duration & Pricing */}
        <section className="bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                Treatments, Duration &amp; Pricing
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                {page.offeringsHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A564D] sm:text-base">
                {page.offeringsSubheading}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
              {page.offerings.map((item) => (
                <article
                  key={item.id}
                  className={`flex flex-col justify-between rounded-xl border p-5 ${
                    item.isStartingPrice
                      ? 'border-[#1E4631] bg-[#F2F7F4]'
                      : 'border-[#E2E6DF] bg-[#FAFAF7]'
                  }`}
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-semibold text-[#1A241E]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 font-malayalam text-xs font-medium text-[#1E4631]">
                          {item.malayalamName}
                        </p>
                      </div>
                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-semibold whitespace-nowrap ${
                          item.isStartingPrice
                            ? 'bg-[#1E4631] text-white'
                            : 'border border-[#D4DAD0] bg-white text-[#1A241E]'
                        }`}
                      >
                        {item.priceLabel}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#3F4B43]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE3DB] pt-3.5 text-xs">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[#4A564D]">
                      <span className="inline-flex items-center gap-1 font-medium text-[#1A241E]">
                        <Clock className="h-3.5 w-3.5 text-[#1E4631]" />
                        {item.duration}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{item.focus}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        setBookingPkg({
                          name: item.name,
                          malayalamName: item.malayalamName,
                          setting: `${item.duration} · ${item.priceLabel}`,
                        })
                      }
                      className="inline-flex items-center gap-1.5 font-semibold text-[#1E4631] hover:underline underline-offset-4"
                    >
                      Book Session
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-xl border border-[#D4E2D8] bg-[#F5F9F6] px-5 py-4 text-sm leading-relaxed text-[#2C3A31]">
              <strong className="font-semibold text-[#1E4631]">Transparent Fee Policy:</strong>{' '}
              {page.pricingNote}
            </div>
          </div>
        </section>

        {/* Conditions Supported (optional) */}
        {page.conditionsSupported && page.conditionsSupported.length > 0 && (
          <section className="border-t border-[#E2E6DF] bg-[#F4F7F2] py-12 sm:py-14">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  Health Conditions Supported
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                  {page.conditionsHeading}
                </h2>
                {page.conditionsSubheading && (
                  <p className="mt-2 text-sm text-[#4A564D] sm:text-base">
                    {page.conditionsSubheading}
                  </p>
                )}
              </div>
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {page.conditionsSupported.map((cond) => (
                  <div
                    key={cond}
                    className="flex items-start gap-2.5 rounded-xl border border-[#D4E2D8] bg-white px-4 py-3.5 text-sm font-medium text-[#1A241E]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#1E4631]" />
                    <span>{cond}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Step-by-Step Care Process (optional) */}
        {page.careProcess && page.careProcess.length > 0 && (
          <section className="border-t border-[#E2E6DF] bg-white py-14 sm:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl">
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  How It Works
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                  {page.processHeading}
                </h2>
                {page.processSubheading && (
                  <p className="mt-2 text-sm text-[#4A564D] sm:text-base">
                    {page.processSubheading}
                  </p>
                )}
              </div>
              <div
                className={`mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 ${
                  page.careProcess.length === 4 ? 'lg:grid-cols-4' : 'lg:grid-cols-3'
                }`}
              >
                {page.careProcess.map((s) => (
                  <article
                    key={s.step}
                    className="rounded-xl border border-[#E2E6DF] bg-[#FAFAF7] p-5"
                  >
                    <span className="inline-block rounded-md bg-[#E5F0E8] px-2.5 py-1 text-xs font-semibold text-[#163625]">
                      {s.step}
                    </span>
                    <h3 className="mt-3 font-display text-base font-semibold text-[#1A241E]">
                      {s.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A564D]">{s.detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Why Choose SriSri Ayurveda & Hygiene Environment */}
        <section className="border-t border-[#E2E6DF] bg-[#FAFAF7] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                Care Approach
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                {page.benefitsHeading}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A564D] sm:text-base">
                {page.benefitsSubheading}
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {page.benefits.map((b) => (
                <div
                  key={b.title}
                  className="rounded-xl border border-[#E2E6DF] bg-white p-5"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#1E4631]" />
                  <h3 className="mt-3 font-display text-base font-semibold text-[#1A241E]">
                    {b.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A564D]">{b.detail}</p>
                </div>
              ))}
            </div>

            {page.hygienePoints && page.hygienePoints.length > 0 && (
              <div className="mt-8 rounded-2xl border border-[#D4E2D8] bg-[#F4F7F2] p-6">
                <div className="flex items-center gap-2 text-[#1E4631]">
                  <ShieldCheck className="h-5 w-5" />
                  <h3 className="font-display text-lg font-semibold text-[#1A241E]">
                    {page.hygieneHeading ?? 'Hygiene & Clinic Environment'}
                  </h3>
                </div>
                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {page.hygienePoints.map((hp) => (
                    <div key={hp.title} className="rounded-xl border border-[#D4E2D8] bg-white p-4">
                      <h4 className="font-display text-sm font-semibold text-[#1A241E]">
                        {hp.title}
                      </h4>
                      <p className="mt-1 text-xs leading-relaxed text-[#4A564D]">{hp.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Doctor Trust Band */}
            <div className="mt-10 rounded-2xl border border-[#1C402B] bg-[#1C402B] p-6 text-white sm:p-8">
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="text-xs font-semibold tracking-wide text-[#D7E9DC] uppercase">
                    Supervised by {CLINIC_INFO.doctorName} ({CLINIC_INFO.doctorMalayalam})
                  </p>
                  <h3 className="mt-1.5 font-display text-xl font-semibold sm:text-2xl">
                    {page.doctorHighlightTitle}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    {page.doctorHighlightText}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-white/95">
                    {page.doctorHighlightPoints.map((pt) => (
                      <li key={pt} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6EE79E]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col gap-3 lg:col-span-5 lg:items-end">
                  <button
                    type="button"
                    onClick={() =>
                      setBookingPkg({
                        name: page.bookingDefaultName,
                        malayalamName: page.malayalamSubtitle,
                        setting: 'Doctor-Supervised Session',
                      })
                    }
                    className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-[#1C402B] transition-colors hover:bg-[#F2F4F0] sm:w-auto"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#1E8E4B]" />
                    {page.primaryCtaLabel}
                  </button>
                  <a
                    href="/#achievements"
                    onClick={(e) => handleLinkClick(e, '/#achievements')}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#D7E9DC] hover:text-white hover:underline underline-offset-4"
                  >
                    View Doctor Qualifications &amp; Awards
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Related Wellness Packages */}
        <section className="border-t border-[#E2E6DF] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  Recommended Packages
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                  Popular packages that include these therapies
                </h2>
              </div>
              <a
                href="/#packages"
                onClick={(e) => handleLinkClick(e, '/#packages')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4631] hover:underline underline-offset-4 shrink-0"
              >
                View all {WELLNESS_PACKAGES.length} packages
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {relatedPackages.map((pkg) => (
                <article
                  key={pkg.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E6DF] bg-[#FAFAF7] p-4"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setActivePosterPkg(pkg)}
                      className="block h-44 w-full overflow-hidden rounded-lg bg-[#EFEFEA]"
                    >
                      <img
                        src={pkg.poster}
                        alt={pkg.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain p-1 transition-transform duration-200 hover:scale-[1.03]"
                      />
                    </button>
                    <p className="mt-3 text-[11px] font-semibold text-[#B45F27] uppercase">
                      {pkg.setting}
                    </p>
                    <h3 className="mt-0.5 font-display text-base font-semibold text-[#1A241E]">
                      {pkg.name}
                    </h3>
                    {pkg.malayalamName && (
                      <p className="font-malayalam text-xs text-[#1E4631]">
                        {pkg.malayalamName}
                      </p>
                    )}
                    <p className="mt-2 text-xs leading-relaxed text-[#4A564D]">
                      {pkg.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setBookingPkg({
                          name: pkg.name,
                          malayalamName: pkg.malayalamName,
                          setting: pkg.setting,
                        })
                      }
                      className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#1E4631] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163625]"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5 text-[#6EE79E]" />
                      Book This Package
                    </button>
                    <button
                      type="button"
                      onClick={() => setActivePosterPkg(pkg)}
                      className="text-xs font-medium text-[#1E4631] hover:underline underline-offset-4"
                    >
                      View full steps &amp; poster
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Patient Reviews */}
        <section className="border-t border-[#E2E6DF] bg-[#FAFAF7] py-14 sm:py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  Google Reviews · {CLINIC_INFO.googleRating} / 5
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                  What Thrissur patients say
                </h2>
              </div>
              <a
                href={CLINIC_INFO.googleBusinessUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1E4631] hover:underline underline-offset-4 shrink-0"
              >
                Verify on Google
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {relatedReviews.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2E6DF] bg-white p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'fill-[#EAB308] text-[#EAB308]'
                                : 'fill-transparent text-[#D4DAD0]'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-[#556158]">{review.timeAgo}</span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#2A352E]">
                      &ldquo;{review.text}&rdquo;
                    </p>
                  </div>
                  <p className="mt-4 border-t border-[#E2E6DF] pt-3 text-xs font-medium text-[#556158]">
                    {review.authorLabel}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FAQs */}
        <section className="border-t border-[#E2E6DF] bg-white py-14 sm:py-16">
          <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                Frequently Asked Questions
              </p>
              <h2 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1A241E] sm:text-3xl">
                Common questions before your visit
              </h2>
            </div>

            <div className="mt-8 space-y-3">
              {page.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-xl border border-[#E2E6DF] bg-[#FAFAF7] p-5 open:border-[#1E4631]/40 open:bg-[#F5F9F6]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base font-semibold text-[#1A241E]">
                    <span>{faq.question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-[#1E4631] transition-transform duration-200 group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#3F4B43]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Explore Other Services & Location CTA */}
        <section className="border-t border-[#E2E6DF] bg-[#F4F7F2] py-12 sm:py-14">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  Explore Other Core Services
                </p>
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {otherServices.map((svc) => (
                    <a
                      key={svc.slug}
                      href={svc.path}
                      onClick={(e) => handleLinkClick(e, svc.path)}
                      className="group flex flex-col justify-between rounded-xl border border-[#D4E2D8] bg-white p-5 transition-colors hover:border-[#1E4631]"
                    >
                      <div>
                        <span className="text-[11px] font-semibold text-[#B45F27] uppercase">
                          {svc.shortTag}
                        </span>
                        <h3 className="mt-1 font-display text-base font-semibold text-[#1A241E] group-hover:text-[#1E4631]">
                          {svc.anchorText}
                        </h3>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#4A564D]">
                          {svc.cardSummary}
                        </p>
                      </div>
                      <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E4631]">
                        View service details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#D4E2D8] bg-white p-5 lg:col-span-5">
                <p className="text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
                  Visit Our Thrissur Clinic
                </p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#1A241E]">
                  {CLINIC_INFO.brandFull}
                </h3>
                <div className="mt-3 space-y-1 text-sm text-[#3F4B43]">
                  {CLINIC_INFO.addressLines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
                <div className="mt-3 space-y-1 text-xs text-[#556158]">
                  {CLINIC_INFO.hours.map((h) => (
                    <p key={h.day}>
                      <span className="font-semibold text-[#1A241E]">{h.day}:</span> {h.time}
                    </p>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2.5">
                  <a
                    href={CLINIC_INFO.telHref}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3.5 py-2 text-xs font-semibold text-[#1A241E] hover:border-[#1E4631] hover:text-[#1E4631]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#1E4631]" />
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  <a
                    href={CLINIC_INFO.googleBusinessUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3.5 py-2 text-xs font-semibold text-[#1A241E] hover:border-[#1E4631] hover:text-[#1E4631]"
                  >
                    Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[#E2E6DF] bg-white py-8">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-16 shrink-0 items-center justify-center overflow-hidden">
              <img
                src={CLINIC_INFO.logoImage}
                alt="SriSri Ayurveda logo"
                referrerPolicy="no-referrer"
                className="h-full w-full scale-[2.25] object-contain mix-blend-multiply"
              />
            </span>
            <div>
              <p className="font-display text-sm font-semibold text-[#1A241E]">
                {CLINIC_INFO.brandFull} · {CLINIC_INFO.malayalamBrand}
              </p>
              <p className="text-xs text-[#556158]">
                {CLINIC_INFO.doctorName} · Kunnath Ln, Near Thiruvambady Temple, Thrissur ·{' '}
                {CLINIC_INFO.phoneDisplay} · {CLINIC_INFO.websiteDomain}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#556158]">
            <a
              href="/"
              onClick={(e) => handleLinkClick(e, '/')}
              className="hover:text-[#1E4631]"
            >
              Home
            </a>
            {SERVICE_PAGE_LIST.map((svc) => (
              <a
                key={svc.slug}
                href={svc.path}
                onClick={(e) => handleLinkClick(e, svc.path)}
                className="hover:text-[#1E4631]"
              >
                {svc.navLabel}
              </a>
            ))}
            <a
              href={CLINIC_INFO.googleBusinessUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1E4631]"
            >
              Google Business Profile
            </a>
          </div>
        </div>
      </footer>

      <PackageBookingModal
        isOpen={Boolean(bookingPkg)}
        onClose={() => setBookingPkg(null)}
        packageName={bookingPkg?.name ?? ''}
        malayalamName={bookingPkg?.malayalamName}
        setting={bookingPkg?.setting}
      />

      <PosterModal
        isOpen={Boolean(activePosterPkg)}
        onClose={() => setActivePosterPkg(null)}
        title={activePosterPkg?.name ?? ''}
        subtitle={
          activePosterPkg?.malayalamName
            ? `${activePosterPkg.malayalamName} · ${activePosterPkg.setting}`
            : activePosterPkg?.setting
        }
        image={activePosterPkg?.poster ?? ''}
        secondaryImage={activePosterPkg?.secondaryPoster}
        description={activePosterPkg?.fullDescription}
        malayalamNote={activePosterPkg?.malayalamNote}
        includedItems={activePosterPkg?.includedSteps}
        idealFor={activePosterPkg?.idealFor}
        onBookPackage={
          activePosterPkg
            ? () => {
                setBookingPkg({
                  name: activePosterPkg.name,
                  malayalamName: activePosterPkg.malayalamName,
                  setting: activePosterPkg.setting,
                });
              }
            : undefined
        }
      />
    </div>
  );
}

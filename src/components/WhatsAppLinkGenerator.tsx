import { useState } from 'react';
import { Copy, Check, ExternalLink, ChevronDown, RotateCcw, Link2 } from 'lucide-react';
import {
  CLINIC_INFO,
  WELLNESS_PACKAGES,
  buildWhatsAppDeepLink,
  buildPackageWhatsAppMessage,
  buildPackageWhatsAppLink,
} from '../data/clinicData';

export function WhatsAppLinkGenerator() {
  const [selectedPkgId, setSelectedPkgId] = useState(WELLNESS_PACKAGES[0]?.id ?? '');
  const [phoneInput, setPhoneInput] = useState(`91${CLINIC_INFO.phoneRaw}`);
  const [customMessage, setCustomMessage] = useState(() => {
    const first = WELLNESS_PACKAGES[0];
    return first ? buildPackageWhatsAppMessage(first.name, first.malayalamName) : '';
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showAllLinks, setShowAllLinks] = useState(false);

  const selectedPkg =
    WELLNESS_PACKAGES.find((pkg) => pkg.id === selectedPkgId) ?? WELLNESS_PACKAGES[0];

  const handlePackageChange = (pkgId: string) => {
    setSelectedPkgId(pkgId);
    const nextPkg = WELLNESS_PACKAGES.find((pkg) => pkg.id === pkgId);
    if (nextPkg) {
      setCustomMessage(buildPackageWhatsAppMessage(nextPkg.name, nextPkg.malayalamName));
    }
  };

  const handleResetMessage = () => {
    if (!selectedPkg) return;
    setCustomMessage(buildPackageWhatsAppMessage(selectedPkg.name, selectedPkg.malayalamName));
  };

  const activeMessage = customMessage.trim()
    ? customMessage.trim()
    : selectedPkg
      ? buildPackageWhatsAppMessage(selectedPkg.name, selectedPkg.malayalamName)
      : '';

  const generatedUrl = buildWhatsAppDeepLink(activeMessage, phoneInput);

  const copyToClipboard = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === key ? null : prev));
      }, 2000);
    } catch {
      // Clipboard fallback for restricted contexts
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedId(key);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === key ? null : prev));
      }, 2000);
    }
  };

  const handleCopyAll = () => {
    const allLines = WELLNESS_PACKAGES.map((pkg) => {
      const link = buildPackageWhatsAppLink(pkg, phoneInput);
      return `${pkg.name}: ${link}`;
    }).join('\n');
    void copyToClipboard(allLines, 'all-packages');
  };

  return (
    <div
      id="whatsapp-link-generator"
      className="mt-10 rounded-2xl border border-[#D4E2D8] bg-[#F5F9F6] p-5 sm:p-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#B45F27] uppercase">
            <Link2 className="h-3.5 w-3.5" />
            WhatsApp Deep Link Generator
          </p>
          <h3 className="mt-1 font-display text-xl font-semibold text-[#1A241E]">
            Direct package links for wa.me/{phoneInput.replace(/\D/g, '') || `91${CLINIC_INFO.phoneRaw}`}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#3F4B43] sm:text-sm">
            Generate or copy a direct WhatsApp booking link pre-filled with any package name.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#D4DAD0] bg-white px-3 py-2 text-xs font-semibold text-[#1A241E] transition-colors hover:border-[#1E4631] hover:text-[#1E4631]"
          >
            {copiedId === 'all-packages' ? (
              <>
                <Check className="h-3.5 w-3.5 text-[#1E8E4B]" />
                Copied All {WELLNESS_PACKAGES.length}
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                Copy All Links
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => setShowAllLinks((prev) => !prev)}
            aria-expanded={showAllLinks}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#1E4631]/25 bg-white px-3 py-2 text-xs font-semibold text-[#1E4631] transition-colors hover:border-[#1E4631] hover:bg-[#EDF5EF]"
          >
            {showAllLinks ? 'Hide All Packages' : `View All ${WELLNESS_PACKAGES.length} Links`}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-200 ${
                showAllLinks ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>
      </div>

      {/* Interactive Single Package Generator */}
      <div className="mt-5 grid grid-cols-1 gap-4 rounded-xl border border-[#DCE5DE] bg-white p-4 sm:p-5 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor="wa-gen-package"
                className="block text-xs font-semibold text-[#1A241E]"
              >
                Select Package
              </label>
              <select
                id="wa-gen-package"
                value={selectedPkgId}
                onChange={(e) => handlePackageChange(e.target.value)}
                className="mt-1 w-full rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3 py-2 text-xs font-medium text-[#1A241E] focus:border-[#1E4631] focus:bg-white focus:outline-none sm:text-sm"
              >
                {WELLNESS_PACKAGES.map((pkg) => (
                  <option key={pkg.id} value={pkg.id}>
                    {pkg.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="wa-gen-phone"
                className="block text-xs font-semibold text-[#1A241E]"
              >
                WhatsApp Number
              </label>
              <input
                id="wa-gen-phone"
                type="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder={`91${CLINIC_INFO.phoneRaw}`}
                className="mt-1 w-full rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3 py-2 text-xs font-medium text-[#1A241E] focus:border-[#1E4631] focus:bg-white focus:outline-none sm:text-sm"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="wa-gen-message"
                className="block text-xs font-semibold text-[#1A241E]"
              >
                Pre-filled Message
              </label>
              <button
                type="button"
                onClick={handleResetMessage}
                className="inline-flex items-center gap-1 text-[11px] font-medium text-[#556158] hover:text-[#1E4631]"
              >
                <RotateCcw className="h-3 w-3" />
                Reset default
              </button>
            </div>
            <textarea
              id="wa-gen-message"
              rows={2}
              value={customMessage}
              onChange={(e) => setCustomMessage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3 py-2 text-xs leading-relaxed text-[#1A241E] focus:border-[#1E4631] focus:bg-white focus:outline-none sm:text-sm"
            />
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-xl border border-[#E2E6DF] bg-[#FAFAF7] p-4 lg:col-span-6">
          <div>
            <p className="text-xs font-semibold text-[#1E4631]">
              Generated Deep Link ({selectedPkg?.name})
            </p>
            <div className="mt-2 max-h-24 overflow-y-auto rounded-lg border border-[#E2E6DF] bg-white px-3 py-2 font-mono text-xs break-all text-[#2C3A31] select-all">
              {generatedUrl}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => void copyToClipboard(generatedUrl, 'single-link')}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#1E4631] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163625]"
            >
              {copiedId === 'single-link' ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Link Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Deep Link
                </>
              )}
            </button>
            <a
              href={generatedUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#96D9AE] bg-[#EFFAF3] px-4 py-2 text-xs font-semibold text-[#116333] transition-colors hover:border-[#1E8E4B] hover:bg-[#E1F5E8]"
            >
              Open in WhatsApp
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>
      </div>

      {/* Expandable List of All Package Deep Links */}
      {showAllLinks && (
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2">
          {WELLNESS_PACKAGES.map((pkg) => {
            const pkgLink = buildPackageWhatsAppLink(pkg, phoneInput);
            const isCopied = copiedId === pkg.id;
            return (
              <div
                key={pkg.id}
                className="flex flex-col justify-between gap-2.5 rounded-xl border border-[#DCE5DE] bg-white p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-sm font-semibold text-[#1A241E]">{pkg.name}</p>
                    {pkg.malayalamName && (
                      <span className="text-xs font-medium text-[#1E4631]">
                        {pkg.malayalamName}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 truncate rounded border border-[#E2E6DF] bg-[#FAFAF7] px-2.5 py-1.5 font-mono text-[11px] text-[#3F4B43]">
                    {pkgLink}
                  </p>
                </div>

                <div className="flex items-center justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => void copyToClipboard(pkgLink, pkg.id)}
                    className="inline-flex items-center gap-1 rounded-md border border-[#D4DAD0] bg-[#FAFAF7] px-2.5 py-1 text-xs font-medium text-[#1A241E] transition-colors hover:border-[#1E4631] hover:bg-white"
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-3 w-3 text-[#1E8E4B]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        Copy
                      </>
                    )}
                  </button>
                  <a
                    href={pkgLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-[#96D9AE] bg-[#EFFAF3] px-2.5 py-1 text-xs font-medium text-[#116333] transition-colors hover:border-[#1E8E4B] hover:bg-[#E1F5E8]"
                  >
                    Open
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

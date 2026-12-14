import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  X,
  Calendar,
  Clock,
  User,
  CheckCircle2,
  ExternalLink,
  Phone,
  Copy,
  Check,
} from 'lucide-react';
import { CLINIC_INFO, buildWhatsAppDeepLink } from '../data/clinicData';

interface PackageBookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  packageName: string;
  malayalamName?: string;
  setting?: string;
  selectedItems?: string[];
}

const GENDER_OPTIONS = ['Female', 'Male', 'Other'] as const;

const TIME_SLOTS_AM_PM = [
  '8:00 AM',
  '8:30 AM',
  '9:00 AM',
  '9:30 AM',
  '10:00 AM',
  '10:30 AM',
  '11:00 AM',
  '11:30 AM',
  '12:00 PM',
  '12:30 PM',
  '1:00 PM',
  '1:30 PM',
  '2:00 PM',
  '2:30 PM',
  '3:00 PM',
  '3:30 PM',
  '4:00 PM',
  '4:30 PM',
  '5:00 PM',
] as const;

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  if (!year || !month || !day) return isoDate;
  const dateObj = new Date(year, month - 1, day);
  return dateObj.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function PackageBookingModal({
  isOpen,
  onClose,
  packageName,
  malayalamName,
  setting,
  selectedItems,
}: PackageBookingModalProps) {
  const [patientName, setPatientName] = useState('');
  const [gender, setGender] = useState<(typeof GENDER_OPTIONS)[number] | ''>('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedMessage, setSubmittedMessage] = useState('');
  const [copiedMsg, setCopiedMsg] = useState(false);
  const waAnchorRef = useRef<HTMLAnchorElement>(null);

  const todayIso = new Date().toISOString().split('T')[0];

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg('');
    setSubmittedUrl(null);
    setSubmittedMessage('');
    setCopiedMsg(false);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, packageName, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = patientName.trim();

    if (cleanedName.length < 2) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!gender) {
      setErrorMsg('Please select your gender.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please choose your preferred date.');
      return;
    }
    if (!preferredTime) {
      setErrorMsg('Please choose your preferred time.');
      return;
    }

    setErrorMsg('');

    const lines = [
      `Namaskaram SriSri Ayurveda Thrissur,`,
      `I would like to book the ${packageName} package:`,
      `Name: ${cleanedName}`,
      `Gender: ${gender}`,
      `Preferred Date: ${formatReadableDate(preferredDate)}`,
      `Preferred Time: ${preferredTime}`,
    ];

    if (selectedItems && selectedItems.length > 0) {
      lines.push(`Selected Items: ${selectedItems.join(', ')}`);
    }

    const messageText = lines.join('\n');
    const waUrl = buildWhatsAppDeepLink(messageText);
    setSubmittedMessage(messageText);
    setSubmittedUrl(waUrl);

    if (waAnchorRef.current) {
      waAnchorRef.current.href = waUrl;
      waAnchorRef.current.click();
    }
  };

  const handleCopyMessage = async () => {
    if (!submittedMessage) return;
    try {
      await navigator.clipboard.writeText(submittedMessage);
      setCopiedMsg(true);
      window.setTimeout(() => setCopiedMsg(false), 2000);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-5"
      role="dialog"
      aria-modal="true"
      aria-label={`Book ${packageName}`}
      onClick={onClose}
    >
      <div
        className="relative flex w-full max-w-md flex-col overflow-hidden rounded-2xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-3 border-b border-[#E2E6DF] bg-[#FAFAF7] px-5 py-4">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold tracking-wide text-[#B45F27] uppercase">
              Book Package via WhatsApp
            </p>
            <h3 className="mt-0.5 font-display text-lg font-semibold text-[#1A241E]">
              {packageName}
            </h3>
            {(malayalamName || setting) && (
              <p className="mt-0.5 text-xs text-[#1E4631]">
                {[malayalamName, setting].filter(Boolean).join(' · ')}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking popup"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E6DF] bg-white text-[#1A241E] transition-colors hover:bg-[#F2F4F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Hidden anchor triggered on valid form submit to connect directly to WhatsApp without window.open */}
        <a
          ref={waAnchorRef}
          href={submittedUrl ?? CLINIC_INFO.whatsappBase}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden"
          aria-hidden="true"
          tabIndex={-1}
        >
          Open WhatsApp
        </a>

        {/* Body */}
        {submittedUrl ? (
          <div className="space-y-4 p-5 sm:p-6">
            <div className="rounded-xl border border-[#CFE0D4] bg-[#F2F7F4] p-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#1E4631]" />
                <div>
                  <p className="text-sm font-semibold text-[#1A241E]">
                    Connecting you to WhatsApp…
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#3F4B43]">
                    Your booking details for <strong>{packageName}</strong> (Name:{' '}
                    {patientName.trim()}, Gender: {gender},{' '}
                    {formatReadableDate(preferredDate)} at {preferredTime}) are ready to send to{' '}
                    <strong>{CLINIC_INFO.phoneDisplay}</strong>.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-2.5">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E4631] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163625]"
              >
                Open WhatsApp Now
                <ExternalLink className="h-4 w-4" />
              </a>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href={`https://web.whatsapp.com/send?phone=91${CLINIC_INFO.phoneRaw}&text=${encodeURIComponent(
                    submittedMessage
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3 py-2 text-xs font-semibold text-[#1A241E] transition-colors hover:border-[#1E4631] hover:bg-white"
                >
                  Open WhatsApp Web
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() => void handleCopyMessage()}
                  className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3 py-2 text-xs font-semibold text-[#1A241E] transition-colors hover:border-[#1E4631] hover:bg-white"
                >
                  {copiedMsg ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#1E8E4B]" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Message
                    </>
                  )}
                </button>
              </div>
              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => setSubmittedUrl(null)}
                  className="font-medium text-[#556158] hover:text-[#1A241E] hover:underline"
                >
                  Edit Details
                </button>
                <a
                  href={CLINIC_INFO.telHref}
                  className="inline-flex items-center gap-1 font-medium text-[#1E4631] hover:underline"
                >
                  <Phone className="h-3.5 w-3.5" />
                  Call {CLINIC_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-5 sm:p-6" noValidate>
            {selectedItems && selectedItems.length > 0 && (
              <div className="rounded-lg border border-[#DCE5DE] bg-[#F5F9F6] px-3 py-2 text-xs text-[#1F3A2B]">
                <span className="font-semibold text-[#1E4631]">
                  {selectedItems.length} treatment steps included
                </span>{' '}
                in your WhatsApp request.
              </div>
            )}

            <div>
              <label
                htmlFor="pkg-booking-name"
                className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1A241E]"
              >
                <User className="h-3.5 w-3.5 text-[#1E4631]" />
                Name <span className="text-[#B45F27]">*</span>
              </label>
              <input
                id="pkg-booking-name"
                type="text"
                required
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3.5 py-2.5 text-sm text-[#1A241E] placeholder:text-[#8A948D] focus:border-[#1E4631] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <span className="mb-1.5 block text-xs font-semibold text-[#1A241E]">
                Gender <span className="text-[#B45F27]">*</span>
              </span>
              <div
                role="radiogroup"
                aria-label="Gender"
                className="grid grid-cols-3 gap-2"
              >
                {GENDER_OPTIONS.map((option) => {
                  const isSelected = gender === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setGender(option)}
                      className={`rounded-lg border px-3 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                        isSelected
                          ? 'border-[#1E4631] bg-[#EDF5EF] text-[#1E4631]'
                          : 'border-[#D4DAD0] bg-[#FAFAF7] text-[#3F4B43] hover:border-[#9EB0A3] hover:bg-white'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="pkg-booking-date"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1A241E]"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#1E4631]" />
                  Preferred Date <span className="text-[#B45F27]">*</span>
                </label>
                <input
                  id="pkg-booking-date"
                  type="date"
                  required
                  min={todayIso}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="w-full rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3 py-2.5 text-sm text-[#1A241E] focus:border-[#1E4631] focus:bg-white focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="pkg-booking-time"
                  className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-[#1A241E]"
                >
                  <Clock className="h-3.5 w-3.5 text-[#1E4631]" />
                  Preferred Time <span className="text-[#B45F27]">*</span>
                </label>
                <select
                  id="pkg-booking-time"
                  required
                  value={preferredTime}
                  onChange={(e) => setPreferredTime(e.target.value)}
                  className="w-full rounded-lg border border-[#D4DAD0] bg-[#FAFAF7] px-3 py-2.5 text-sm text-[#1A241E] focus:border-[#1E4631] focus:bg-white focus:outline-none"
                >
                  <option value="">Select time (AM / PM)</option>
                  {TIME_SLOTS_AM_PM.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="rounded-lg border border-[#E5C5B5] bg-[#FDF4EF] px-3 py-2 text-xs font-medium text-[#9A3F13]"
              >
                {errorMsg}
              </p>
            )}

            <div className="pt-1">
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#1E4631] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163625]"
              >
                Submit &amp; Connect on WhatsApp
                <ExternalLink className="h-4 w-4 text-[#6EE79E]" />
              </button>
              <p className="mt-2 text-center text-[11px] text-[#556158]">
                Clinic hours: Mon–Sat 9:00 AM – 6:30 PM · Sun by prior appointment
              </p>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

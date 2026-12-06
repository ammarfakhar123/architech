import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { siteConfig } from '../config/siteConfig';

interface ContactInquiryFormProps {
  defaultProjectType?: string;
  variant?: 'dark' | 'light';
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  projectType: string;
  projectLocation: string;
  projectDescription: string;
}

const PROJECT_TYPES = [
  'Architectural Design',
  'Interior Design',
  'Construction',
  'Residential Design',
  'Commercial Architecture',
  'Design Consultancy',
];

export function ContactInquiryForm({
  defaultProjectType = 'Architectural Design',
  variant = 'dark',
}: ContactInquiryFormProps) {
  const isDark = variant === 'dark';
  const [form, setForm] = useState<FormState>({
    fullName: '',
    email: '',
    phone: '',
    projectType: defaultProjectType,
    projectLocation: '',
    projectDescription: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const validate = (): boolean => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      next.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!/^[+\d\s()-]{7,}$/.test(form.phone.trim())) {
      next.phone = 'Please enter a valid contact phone number.';
    }
    if (!form.projectLocation.trim()) {
      next.projectLocation = 'Please enter the city or sector (e.g., DHA Lahore).';
    }
    if (!form.projectDescription.trim() || form.projectDescription.trim().length < 10) {
      next.projectDescription = 'Please briefly describe your plot size, scope, or timeline.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('submitting');
    setStatusMessage('');

    try {
      if (siteConfig.contactEndpoint) {
        const res = await fetch(siteConfig.contactEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            ...form,
            submittedAt: new Date().toISOString(),
            studio: siteConfig.fullName,
          }),
        });
        if (!res.ok) {
          throw new Error(`Submission failed (${res.status})`);
        }
      } else {
        // Configurable endpoint not yet supplied: simulate clean async confirmation for client preview
        await new Promise((r) => setTimeout(r, 600));
      }

      setStatus('success');
      setStatusMessage(
        'Thank you. Your architectural inquiry has been recorded—our DHA Lahore consultancy team will respond shortly.'
      );
      setForm({
        fullName: '',
        email: '',
        phone: '',
        projectType: defaultProjectType,
        projectLocation: '',
        projectDescription: '',
      });
    } catch {
      setStatus('error');
      setStatusMessage(
        `We could not transmit the form automatically. Please reach us directly on ${siteConfig.phoneDisplay} or WhatsApp.`
      );
    }
  };

  const inputBase = isDark
    ? 'w-full rounded-[10px] bg-white/[0.06] border border-white/15 px-4 py-3.5 text-[14.5px] text-[#F4F1EB] placeholder:text-[#F4F1EB]/35 focus:border-[#D1343D] focus:bg-white/[0.09] focus:outline-none transition-colors'
    : 'w-full rounded-[10px] bg-white/80 border border-[#191B20]/15 px-4 py-3.5 text-[14.5px] text-[#191B20] placeholder:text-[#191B20]/40 focus:border-[#B1111A] focus:bg-white focus:outline-none transition-colors';

  const labelBase = `block text-[10px] font-semibold tracking-[0.18em] uppercase mb-2 ${
    isDark ? 'text-[#F4F1EB]/60' : 'text-[#191B20]/65'
  }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="mm-fullName" className={labelBase}>
            Full Name *
          </label>
          <input
            id="mm-fullName"
            name="fullName"
            type="text"
            value={form.fullName}
            onChange={(e) => setForm({ ...form, fullName: e.target.value })}
            placeholder="Your full name"
            className={inputBase}
            aria-invalid={Boolean(errors.fullName)}
          />
          {errors.fullName ? (
            <p className="mt-1.5 text-[12px] text-[#D1343D]">{errors.fullName}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="mm-email" className={labelBase}>
            Email Address *
          </label>
          <input
            id="mm-email"
            name="email"
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@domain.com"
            className={inputBase}
            aria-invalid={Boolean(errors.email)}
          />
          {errors.email ? (
            <p className="mt-1.5 text-[12px] text-[#D1343D]">{errors.email}</p>
          ) : null}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="mm-phone" className={labelBase}>
            Phone Number *
          </label>
          <input
            id="mm-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="+92 3XX XXXXXXX"
            className={inputBase}
            aria-invalid={Boolean(errors.phone)}
          />
          {errors.phone ? (
            <p className="mt-1.5 text-[12px] text-[#D1343D]">{errors.phone}</p>
          ) : null}
        </div>

        <div>
          <label htmlFor="mm-projectType" className={labelBase}>
            Project Type *
          </label>
          <select
            id="mm-projectType"
            name="projectType"
            value={form.projectType}
            onChange={(e) => setForm({ ...form, projectType: e.target.value })}
            className={inputBase}
          >
            {PROJECT_TYPES.map((t) => (
              <option
                key={t}
                value={t}
                className={isDark ? 'bg-[#16181E] text-[#F4F1EB]' : 'bg-white text-[#191B20]'}
              >
                {t}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="mm-location" className={labelBase}>
          Project Location *
        </label>
        <input
          id="mm-location"
          name="projectLocation"
          type="text"
          value={form.projectLocation}
          onChange={(e) => setForm({ ...form, projectLocation: e.target.value })}
          placeholder="e.g. DHA Phase 6 Lahore, Gulberg, Islamabad"
          className={inputBase}
          aria-invalid={Boolean(errors.projectLocation)}
        />
        {errors.projectLocation ? (
          <p className="mt-1.5 text-[12px] text-[#D1343D]">{errors.projectLocation}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="mm-description" className={labelBase}>
          Project Description *
        </label>
        <textarea
          id="mm-description"
          name="projectDescription"
          rows={4}
          value={form.projectDescription}
          onChange={(e) => setForm({ ...form, projectDescription: e.target.value })}
          placeholder="Share plot size (e.g. 1 Kanal, 2 Kanal), architectural style, or consultancy goals..."
          className={inputBase}
          aria-invalid={Boolean(errors.projectDescription)}
        />
        {errors.projectDescription ? (
          <p className="mt-1.5 text-[12px] text-[#D1343D]">{errors.projectDescription}</p>
        ) : null}
      </div>

      {status === 'success' && (
        <div
          role="status"
          className={`flex items-start gap-3 rounded-[10px] p-4 text-[13.5px] ${
            isDark
              ? 'bg-emerald-950/50 border border-emerald-500/30 text-emerald-200'
              : 'bg-emerald-50 border border-emerald-700/20 text-emerald-900'
          }`}
        >
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-emerald-500" />
          <span>{statusMessage}</span>
        </div>
      )}

      {status === 'error' && (
        <div
          role="alert"
          className={`flex items-start gap-3 rounded-[10px] p-4 text-[13.5px] ${
            isDark
              ? 'bg-red-950/50 border border-red-500/30 text-red-200'
              : 'bg-red-50 border border-red-700/20 text-red-900'
          }`}
        >
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#D1343D]" />
          <span>{statusMessage}</span>
        </div>
      )}

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className={`inline-flex items-center gap-3 px-7 py-4 rounded-[10px] text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer disabled:opacity-60 ${
            isDark
              ? 'bg-[#F4F1EB] text-[#0E0F12] hover:bg-[#D9D1C7]'
              : 'bg-[#191B20] text-[#F4F1EB] hover:bg-[#B1111A]'
          }`}
        >
          <span>{status === 'submitting' ? 'Sending Inquiry...' : 'Submit Inquiry'}</span>
          <ArrowRight className="w-4 h-4" />
        </button>

        <span
          className={`text-[11px] tracking-[0.12em] uppercase ${
            isDark ? 'text-[#F4F1EB]/45' : 'text-[#5A5D66]'
          }`}
        >
          Direct Studio Line: {siteConfig.phoneDisplay}
        </span>
      </div>
    </form>
  );
}

import { useCallback, useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRightIcon, CheckIcon, PhoneIcon } from './Icon';
import { trackEvent } from '../lib/analytics';

type FormValues = {
  name: string;
  phone: string;
  locality: string;
  interest: 'plumbing' | 'electrical' | 'both' | '';
  tenure: '' | 'homeowner' | 'tenant';
  timing: string;
  problems: string;
};

const INITIAL: FormValues = {
  name: '',
  phone: '',
  locality: '',
  interest: '',
  tenure: '',
  timing: '',
  problems: '',
};

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

type Errors = Partial<Record<keyof FormValues, string>>;

function validate(values: FormValues): Errors {
  const errors: Errors = {};
  if (!values.name.trim() || values.name.trim().length < 2) {
    errors.name = 'Please share your full name.';
  }
  // Indian mobile numbers: 10 digits starting 6-9, with optional +91/0 prefix.
  const digits = values.phone.replace(/\D/g, '');
  const normalised = digits.startsWith('91') && digits.length === 12
    ? digits.slice(2)
    : digits.startsWith('0') && digits.length === 11
      ? digits.slice(1)
      : digits;
  if (!/^[6-9]\d{9}$/.test(normalised)) {
    errors.phone = 'Enter a valid 10-digit Indian mobile number.';
  }
  if (!values.locality.trim()) {
    errors.locality = 'Locality or PIN code helps us plan the visit.';
  }
  if (!values.interest) {
    errors.interest = 'Pick at least one area of interest.';
  }
  return errors;
}

export function DemoForm() {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string>('');
  const startedRef = useRef(false);

  // Web3Forms access key. It is designed to be public (it can only send to the
  // inbox it was created for), so it is fine to ship in the client bundle.
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();
  const configured = Boolean(accessKey && accessKey.length > 0);

  const setField = <K extends keyof FormValues>(key: K, value: FormValues[K]) => {
    if (!startedRef.current) {
      startedRef.current = true;
      trackEvent('demo_form_started');
    }
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  };

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === 'submitting') return;

    const form = e.currentTarget;
    // Honeypot: if the hidden "company" field has anything in it, treat it as spam
    // but acknowledge successfully so the bot can't learn from the response.
    const hp = (form.elements.namedItem('company') as HTMLInputElement | null)?.value;
    if (hp) {
      setStatus('success');
      return;
    }

    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    if (!configured) {
      setStatus('error');
      setErrorMessage(
        'The form has not been configured yet. Please set VITE_WEB3FORMS_ACCESS_KEY. See the README for setup instructions.',
      );
      trackEvent('demo_form_submission_failed', { reason: 'not_configured' });
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const payload = {
        // Web3Forms settings: these shape the notification email.
        access_key: accessKey,
        subject: `New SelfClap demo request: ${values.name.trim()} (${values.locality.trim()})`,
        from_name: 'SelfClap website',
        // Submission fields.
        name: values.name.trim(),
        phone: values.phone.trim(),
        locality: values.locality.trim(),
        interest: values.interest,
        tenure: values.tenure || 'not_specified',
        timing: values.timing.trim(),
        problems: values.problems.trim(),
        source: 'fixwise-landing',
        submittedAt: new Date().toISOString(),
      };

      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      // Web3Forms answers 200 with { success: true, ... } when the email is sent.
      const result = (await res.json().catch(() => null)) as
        | { success?: boolean; message?: string }
        | null;
      if (!res.ok || !result?.success) {
        throw new Error(result?.message || `Request failed with status ${res.status}`);
      }

      setStatus('success');
      setValues(INITIAL);
      trackEvent('demo_form_submission_success', { interest: payload.interest });
    } catch (err) {
      setStatus('error');
      setErrorMessage(
        "We couldn't submit your request right now. Please check your connection and try again, or call us directly.",
      );
      trackEvent('demo_form_submission_failed', {
        reason: err instanceof Error ? err.message : 'unknown',
      });
    }
  }

  if (status === 'success') {
    return (
      <DemoShell>
        <div role="status" className="flex flex-col items-start gap-4 py-4">
          <span className="grid h-[72px] w-[72px] place-items-center rounded-full border-[3px] border-ink bg-leaf">
            <CheckIcon size={36} strokeWidth={3} aria-hidden />
          </span>
          <p className="text-[13px] font-extrabold uppercase tracking-[0.08em] text-amber-deep">
            Level 01 unlocked
          </p>
          <h3 className="text-4xl leading-tight tracking-tight">Thank you for your interest!</h3>
          <p className="text-[17px] leading-relaxed text-ink-muted">
            We've received your request. Our team will get in touch with you
            shortly.
          </p>
          <button
            type="button"
            className="btn-ghost mt-2 rounded-xl"
            onClick={() => {
              setStatus('idle');
              startedRef.current = false;
            }}
          >
            Submit another response
          </button>
        </div>
      </DemoShell>
    );
  }

  return (
    <DemoShell>
          <form
            noValidate
            onSubmit={onSubmit}
            aria-labelledby="demo-form-heading"
          >
            <h3 id="demo-form-heading" className="sr-only">
              Demo request form
            </h3>

            {/* Honeypot: hidden from users, catches bots that fill every field. */}
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="company">Company (leave blank)</label>
              <input
                id="company"
                name="company"
                type="text"
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="name"
                label="Full name"
                required
                error={errors.name}
                input={
                  <input
                    id="name"
                    type="text"
                    autoComplete="name"
                    className={`input ${errors.name ? 'input-error' : ''}`}
                    value={values.name}
                    onChange={(e) => setField('name', e.target.value)}
                    placeholder="e.g. Priya Sharma"
                  />
                }
              />

              <Field
                id="phone"
                label="Mobile number"
                required
                error={errors.phone}
                input={
                  <input
                    id="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    className={`input ${errors.phone ? 'input-error' : ''}`}
                    value={values.phone}
                    onChange={(e) => setField('phone', e.target.value)}
                    placeholder="e.g. 9876543210"
                  />
                }
              />
            </div>

            <div className="mt-4">
              <Field
                id="locality"
                label="Locality or PIN code"
                required
                error={errors.locality}
                input={
                  <input
                    id="locality"
                    type="text"
                    autoComplete="postal-code"
                    className={`input ${errors.locality ? 'input-error' : ''}`}
                    value={values.locality}
                    onChange={(e) => setField('locality', e.target.value)}
                    placeholder="e.g. Indiranagar / 560038"
                  />
                }
              />
            </div>

            <fieldset className="mt-5">
              <legend className="label">
                Areas of interest — pick your power set{' '}
                <span className="text-red-600">*</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {(
                  [
                    { v: 'plumbing', label: 'Plumbing' },
                    { v: 'electrical', label: 'Electrical safety & basics' },
                    { v: 'both', label: 'Both — the full set' },
                  ] as const
                ).map((o) => {
                  const selected = values.interest === o.v;
                  return (
                    <label
                      key={o.v}
                      className={`flex min-h-[56px] cursor-pointer items-center justify-center rounded-xl border-2 px-4 py-3 text-center text-[15px] transition has-[:focus-visible]:ring-[3px] has-[:focus-visible]:ring-amber-brand ${
                        selected
                          ? 'border-ink bg-amber-brand font-bold text-ink shadow-[3px_3px_0_#0A0F1F]'
                          : 'border-ink/25 bg-white font-semibold text-ink hover:border-ink'
                      }`}
                    >
                      <input
                        type="radio"
                        name="interest"
                        value={o.v}
                        checked={selected}
                        onChange={() => setField('interest', o.v)}
                        className="sr-only"
                      />
                      {o.label}
                    </label>
                  );
                })}
              </div>
              {errors.interest && (
                <p className="mt-2 text-xs font-medium text-red-600">
                  {errors.interest}
                </p>
              )}
            </fieldset>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <Field
                id="tenure"
                label="Homeowner or tenant? (optional)"
                input={
                  <select
                    id="tenure"
                    className="input"
                    value={values.tenure}
                    onChange={(e) =>
                      setField('tenure', e.target.value as FormValues['tenure'])
                    }
                  >
                    <option value="">Prefer not to say</option>
                    <option value="homeowner">Homeowner</option>
                    <option value="tenant">Tenant</option>
                  </select>
                }
              />
              <Field
                id="timing"
                label="Preferred demonstration timing (optional)"
                input={
                  <input
                    id="timing"
                    type="text"
                    className="input"
                    value={values.timing}
                    onChange={(e) => setField('timing', e.target.value)}
                    placeholder="e.g. Weekend mornings"
                  />
                }
              />
            </div>

            <div className="mt-4">
              <Field
                id="problems"
                label="What household maintenance problems do you frequently encounter? (optional)"
                input={
                  <textarea
                    id="problems"
                    rows={3}
                    className="input resize-y"
                    value={values.problems}
                    onChange={(e) => setField('problems', e.target.value)}
                    placeholder="e.g. Dripping taps, flush tank issues, flickering lights…"
                  />
                }
              />
            </div>

            {status === 'error' && (
              <div
                role="alert"
                className="mt-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                {errorMessage}
              </div>
            )}

            {!configured && status !== 'error' && (
              <div
                role="status"
                className="mt-5 rounded-xl border-2 border-amber-brand bg-cream p-4 text-xs text-ink"
              >
                <strong className="font-semibold">Setup pending:</strong>{' '}
                <code className="rounded bg-white/70 px-1">
                  VITE_WEB3FORMS_ACCESS_KEY
                </code>{' '}
                is not configured. Submissions will show an error until the
                access key is set. See the README for setup.
              </div>
            )}

            <button
              type="submit"
              className="btn-hero mt-6 w-full font-display text-xl"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending…' : 'Request My Free Demo'}
              {status !== 'submitting' && <ArrowRightIcon size={20} strokeWidth={2.6} />}
            </button>

            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              By submitting this form, you agree to be contacted regarding the
              SelfClap pilot programme. Your details will only be used for this
              purpose.
            </p>
          </form>
    </DemoShell>
  );
}

/**
 * Dark "mission briefing" section. "#demo" links land on the section top.
 * Desktop: intro + reassurance on the left, form on the right.
 * Phones: the intro, the ticks and the call-back card become a short swipeable,
 * auto-advancing carousel above the form, so the form is already in view.
 */
function DemoShell({ children }: { children: ReactNode }) {
  return (
    <section
      id="demo"
      className="relative scroll-mt-[73px] overflow-hidden bg-ink pb-20 pt-6 text-white md:py-28"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(#1D2747_1.2px,transparent_1.2px)] [background-size:22px_22px]"
      />
      <div className="container-tight relative grid items-start gap-8 lg:grid-cols-12 lg:gap-14">
        {/* min-w-0: a grid item otherwise grows to fit the carousel's full scroll width */}
        <div className="min-w-0 lg:hidden">
          <IntroCarousel />
        </div>

        <div className="hidden lg:col-span-5 lg:block">
          <DemoIntro />
          <DemoTicks className="mt-7" />
          <TalkCard className="mt-8" />
        </div>

        <div className="relative lg:col-span-7">
          <div aria-hidden className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-[28px] bg-amber-brand" />
          <div className="relative rounded-[28px] border-[3px] border-ink bg-white p-6 text-ink sm:p-8">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

function DemoIntro() {
  return (
    <div>
      <span className="inline-flex rounded-full bg-amber-brand px-3.5 py-2 text-[13px] font-extrabold uppercase tracking-wide text-ink">
        Level 01 · Your free demo
      </span>
      <h2 className="mt-4 text-[clamp(2rem,5.4vw,4.5rem)] leading-[0.98] tracking-[-0.035em] [text-wrap:balance] md:mt-6">
        Interested in learning these skills?
      </h2>
      <p className="mt-3 text-base leading-relaxed text-[#C9D0E4] md:mt-5 md:text-[17px]">
        We're shaping our Bengaluru pilot with households like yours. Book a
        free demo and help us build something useful.
      </p>
    </div>
  );
}

const DEMO_TICKS = [
  'A short, no-obligation conversation',
  'An at-home demonstration where it makes sense',
  'Your feedback shapes the pilot programme',
];

function DemoTicks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-col gap-3 text-base ${className}`}>
      {DEMO_TICKS.map((b) => (
        <li key={b} className="flex items-center gap-3">
          <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-leaf text-ink">
            <CheckIcon size={16} strokeWidth={3} aria-hidden />
          </span>
          {b}
        </li>
      ))}
    </ul>
  );
}

function TalkCard({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3.5 rounded-2xl border-[1.5px] border-ink-line bg-ink-soft p-5 ${className}`}>
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-amber-brand text-ink">
        <PhoneIcon size={22} strokeWidth={2.2} aria-hidden />
      </span>
      <div>
        <p className="text-xs font-bold uppercase tracking-wide text-ink-mist">Prefer to talk?</p>
        <p className="font-semibold">We'll call you back once you submit the form.</p>
      </div>
    </div>
  );
}

const SLIDE_MS = 4500; // time each slide stays before advancing
const RESUME_MS = 8000; // pause after someone swipes or taps a dot

/**
 * Phone-only carousel: native horizontal scroll-snap (so swiping just works),
 * auto-advancing right to left. Pauses after any touch, and doesn't auto-advance
 * at all for people who ask for reduced motion.
 */
function IntroCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const pausedUntil = useRef(0);

  const slides: { label: string; content: ReactNode }[] = [
    { label: 'Interested in learning these skills?', content: <DemoIntro /> },
    {
      label: 'What the demo is',
      content: (
        <div>
          <p className="mb-4 font-display text-2xl font-extrabold tracking-tight">What to expect</p>
          <DemoTicks />
        </div>
      ),
    },
    { label: 'Prefer to talk?', content: <TalkCard /> },
  ];

  const goTo = useCallback((i: number) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollTo({ left: i * el.clientWidth, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => {
      const el = trackRef.current;
      if (!el || Date.now() < pausedUntil.current || document.hidden) return;
      if (el.getBoundingClientRect().bottom < 0) return; // not on screen
      const next = (Math.round(el.scrollLeft / el.clientWidth) + 1) % slides.length;
      goTo(next);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [goTo, slides.length]);

  const pause = () => {
    pausedUntil.current = Date.now() + RESUME_MS;
  };

  return (
    <div role="region" aria-roledescription="carousel" aria-label="About the free demo">
      <div
        ref={trackRef}
        onScroll={(e) => {
          const el = e.currentTarget;
          setActive(Math.round(el.scrollLeft / el.clientWidth));
        }}
        onPointerDown={pause}
        onTouchStart={pause}
        className="flex snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s, i) => (
          <div
            key={s.label}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}: ${s.label}`}
            className="flex w-full min-w-0 shrink-0 snap-start items-center"
          >
            <div className="w-full">{s.content}</div>
          </div>
        ))}
      </div>

      <div className="mt-2 flex items-center gap-1">
        {slides.map((s, i) => (
          <button
            key={s.label}
            type="button"
            aria-label={`Show slide ${i + 1}: ${s.label}`}
            aria-current={active === i}
            onClick={() => {
              pause();
              goTo(i);
            }}
            className="grid h-11 min-w-[32px] place-items-center"
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                active === i ? 'w-7 bg-amber-brand' : 'w-2 bg-ink-line'
              }`}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

function Field({
  id,
  label,
  required,
  error,
  input,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  input: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label">
        {label}
        {required && <span className="ml-1 text-red-600">*</span>}
      </label>
      {input}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}

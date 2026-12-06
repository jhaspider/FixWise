import { useRef, useState, type FormEvent } from 'react';
import { CheckIcon, PhoneIcon } from './Icon';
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

  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  const configured = Boolean(endpoint && endpoint.length > 0);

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
        'The form endpoint has not been configured yet. Please set VITE_FORMSPREE_ENDPOINT. See the README for setup instructions.',
      );
      trackEvent('demo_form_submission_failed', { reason: 'not_configured' });
      return;
    }

    setStatus('submitting');
    setErrorMessage('');

    try {
      const payload = {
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

      const res = await fetch(endpoint!, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        throw new Error(`Request failed with status ${res.status}`);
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
      <section id="demo" className="py-20 md:py-28">
        <div className="container-tight">
          <div className="mx-auto max-w-2xl card text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-leaf-soft text-leaf">
              <CheckIcon size={28} />
            </div>
            <h2 className="mt-5 font-display text-2xl font-semibold text-ink sm:text-3xl">
              Thank you for your interest!
            </h2>
            <p className="mt-3 text-base text-ink-muted">
              We've received your request. Our team will get in touch with you
              shortly to arrange your free demonstration.
            </p>
            <button
              type="button"
              className="btn-ghost mt-6"
              onClick={() => {
                setStatus('idle');
                startedRef.current = false;
              }}
            >
              Submit another response
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="demo" className="py-20 md:py-28">
      <div className="container-tight">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="pill">Request a demo</span>
            <h2 className="mt-4 text-3xl font-semibold text-ink sm:text-4xl">
              Interested in learning these skills?
            </h2>
            <p className="mt-4 text-lg text-ink-muted">
              We are speaking with Bengaluru households to understand their
              needs and shape our pilot programme. Request a free demonstration
              and help us build something useful.
            </p>

            <ul className="mt-8 space-y-3 text-sm text-ink">
              {[
                'A short, no-obligation conversation.',
                'An at-home demonstration where it makes sense.',
                'Your feedback shapes the pilot programme.',
              ].map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckIcon size={18} className="mt-0.5 shrink-0 text-leaf" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card ring-1 ring-ink/5">
              <div className="grid h-10 w-10 place-items-center rounded-xl bg-amber-soft text-ink">
                <PhoneIcon size={20} />
              </div>
              <div>
                <p className="text-xs font-medium uppercase tracking-wide text-ink-muted">
                  Prefer to talk?
                </p>
                <p className="text-sm font-semibold text-ink">
                  We'll call you back once you submit the form.
                </p>
              </div>
            </div>
          </div>

          <form
            noValidate
            onSubmit={onSubmit}
            aria-labelledby="demo-form-heading"
            className="card lg:col-span-7"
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
                    placeholder="Priya Sharma"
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
                    placeholder="98765 43210"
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
                    placeholder="Indiranagar / 560038"
                  />
                }
              />
            </div>

            <fieldset className="mt-5">
              <legend className="label">
                Areas of interest <span className="text-red-500">*</span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {(
                  [
                    { v: 'plumbing', label: 'Plumbing' },
                    { v: 'electrical', label: 'Electrical safety & basics' },
                    { v: 'both', label: 'Both' },
                  ] as const
                ).map((o) => {
                  const selected = values.interest === o.v;
                  return (
                    <label
                      key={o.v}
                      className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-medium transition ${
                        selected
                          ? 'border-amber-brand bg-amber-soft/60 text-ink'
                          : 'border-ink/15 bg-white text-ink-muted hover:border-ink/30'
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
                    placeholder="Dripping taps, flush tank issues, flickering lights…"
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
                className="mt-5 rounded-xl border border-amber-brand/30 bg-amber-soft/40 p-4 text-xs text-ink"
              >
                <strong className="font-semibold">Setup pending:</strong>{' '}
                <code className="rounded bg-white/70 px-1">
                  VITE_FORMSPREE_ENDPOINT
                </code>{' '}
                is not configured. Submissions will show an error until the
                endpoint is set. See the README for setup.
              </div>
            )}

            <button
              type="submit"
              className="btn-primary mt-6 w-full sm:w-auto"
              disabled={status === 'submitting'}
            >
              {status === 'submitting' ? 'Sending…' : 'Request My Free Demo'}
            </button>

            <p className="mt-4 text-xs leading-relaxed text-ink-muted">
              By submitting this form, you agree to be contacted regarding the
              FixWise pilot programme. Your details will only be used for this
              purpose.
            </p>
          </form>
        </div>
      </div>
    </section>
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
        {required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {input}
      {error && (
        <p className="mt-1.5 text-xs font-medium text-red-600">{error}</p>
      )}
    </div>
  );
}

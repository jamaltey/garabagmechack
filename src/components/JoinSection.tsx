import { useState, type ChangeEvent, type FormEvent } from 'react';

import { formDefaults, roleItems, subteamOptions } from '../data/siteContent';
import { prependStoredMessage } from '../lib/storage';
import type { ContactFormStatus, ContactFormValues, StoredMessage } from '../types/site';

import { Reveal } from './Reveal';
import { SectionHeader } from './SectionHeader';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const suspiciousPatterns = [/<script/i, /javascript:/i, /on\w+=/i];

function createStatus(type: ContactFormStatus['type'], message: string): ContactFormStatus {
  return { type, message };
}

function validateForm(values: ContactFormValues) {
  if (!values.name.trim() || values.name.trim().length < 2) {
    return createStatus('error', 'Please enter your name with at least 2 characters.');
  }

  if (!emailPattern.test(values.email.trim())) {
    return createStatus('error', 'Please enter a valid email address.');
  }

  if (!values.message.trim() || values.message.trim().length < 10) {
    return createStatus('error', 'Please write a message with at least 10 characters.');
  }

  const hasSuspiciousContent = suspiciousPatterns.some(pattern =>
    [values.name, values.email, values.message].some(value => pattern.test(value))
  );

  if (hasSuspiciousContent) {
    return createStatus(
      'error',
      'Invalid characters detected. Remove any HTML or JavaScript snippets and try again.'
    );
  }

  return null;
}

function statusClasses(type: ContactFormStatus['type']) {
  if (type === 'success') {
    return 'border-emerald-400/25 bg-emerald-400/10 text-emerald-200';
  }

  if (type === 'error') {
    return 'border-rose-400/25 bg-rose-400/10 text-rose-200';
  }

  if (type === 'loading') {
    return 'border-primary/25 bg-primary/10 text-primary';
  }

  return 'hidden';
}

export function JoinSection() {
  const [values, setValues] = useState(formDefaults);
  const [status, setStatus] = useState<ContactFormStatus>(createStatus('idle', ''));

  const updateField = (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = event.target;

    setValues(current => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationError = validateForm(values);

    if (validationError) {
      setStatus(validationError);
      return;
    }

    setStatus(createStatus('loading', 'Saving your message...'));
    await new Promise(resolve => window.setTimeout(resolve, 350));

    const entry: StoredMessage = {
      id: Date.now(),
      name: values.name.trim(),
      email: values.email.trim(),
      subteam: values.subteam || 'Not specified',
      message: values.message.trim(),
      date: new Date().toLocaleString('en-US'),
      source: 'client',
    };

    const saved = prependStoredMessage(entry);

    if (!saved) {
      setStatus(createStatus('error', 'Unable to save your message locally. Please try again.'));
      return;
    }

    setValues(formDefaults);
    setStatus(createStatus('success', "Message saved locally. We'll be in touch soon."));
  };

  return (
    <section id="join" className="bg-deep px-6 py-22 md:px-8">
      <div className="mx-auto max-w-6xl">
        <SectionHeader tag="Join Us" title="Join" highlight="Mechack" />
        <div className="grid gap-10 lg:grid-cols-[1fr_1.05fr]">
          <Reveal>
            <div className="space-y-5">
              <h3 className="font-display text-2xl font-black tracking-[0.14em] text-white uppercase">
                We are looking for people like you.
              </h3>
              <p className="text-copy/72 text-base leading-8">
                Whether you want to write autonomous code, design chassis, wire electronics, or tell
                our story, there is a place for you on Mechack 9030.
              </p>
              <p className="text-copy/45 text-sm font-semibold tracking-[0.28em] uppercase">
                Open positions this season
              </p>
              <div className="space-y-3">
                {roleItems.map((role, index) => (
                  <div
                    key={role.label}
                    className="border-primary bg-panel/92 text-copy/76 rounded-[1.4rem] border-l-4 px-5 py-4"
                    style={{ transitionDelay: `${index * 50}ms` }}
                  >
                    <p className="text-sm font-semibold tracking-[0.24em] text-white uppercase">
                      {role.icon} {role.label}
                    </p>
                    <p className="text-copy/58 mt-2 text-sm">{role.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal>
            <div className="bg-panel/92 rounded-[2rem] border border-white/10 p-7 shadow-[0_24px_60px_rgba(0,0,0,0.24)] sm:p-8">
              <h3 className="font-display text-2xl font-black tracking-[0.12em] text-white uppercase">
                Get In Touch
              </h3>
              <p className="text-copy/58 mt-3 text-sm leading-7">
                This frontend prototype stores submissions in your browser so the full UI flow can
                be tested without backend wiring.
              </p>

              <form className="mt-8 space-y-4" onSubmit={handleSubmit} noValidate>
                <label className="block">
                  <span className="text-copy/40 mb-2 block text-xs font-semibold tracking-[0.24em] uppercase">
                    Full Name *
                  </span>
                  <input
                    type="text"
                    name="name"
                    value={values.name}
                    onChange={updateField}
                    className="border-primary/20 bg-deep/90 text-copy placeholder:text-copy/30 focus:border-primary w-full rounded-2xl border px-4 py-3 text-sm transition-colors duration-200 outline-none"
                    placeholder="Your name"
                    autoComplete="name"
                  />
                </label>

                <label className="block">
                  <span className="text-copy/40 mb-2 block text-xs font-semibold tracking-[0.24em] uppercase">
                    Email *
                  </span>
                  <input
                    type="email"
                    name="email"
                    value={values.email}
                    onChange={updateField}
                    className="border-primary/20 bg-deep/90 text-copy placeholder:text-copy/30 focus:border-primary w-full rounded-2xl border px-4 py-3 text-sm transition-colors duration-200 outline-none"
                    placeholder="you@email.com"
                    autoComplete="email"
                  />
                </label>

                <label className="block">
                  <span className="text-copy/40 mb-2 block text-xs font-semibold tracking-[0.24em] uppercase">
                    I am interested in
                  </span>
                  <select
                    name="subteam"
                    value={values.subteam}
                    onChange={updateField}
                    className="border-primary/20 bg-deep/90 text-copy focus:border-primary w-full rounded-2xl border px-4 py-3 text-sm transition-colors duration-200 outline-none"
                  >
                    <option value="">Select a subteam</option>
                    {subteamOptions.map(option => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block">
                  <span className="text-copy/40 mb-2 block text-xs font-semibold tracking-[0.24em] uppercase">
                    Message *
                  </span>
                  <textarea
                    name="message"
                    value={values.message}
                    onChange={updateField}
                    rows={5}
                    className="border-primary/20 bg-deep/90 text-copy placeholder:text-copy/30 focus:border-primary w-full rounded-2xl border px-4 py-3 text-sm transition-colors duration-200 outline-none"
                    placeholder="Tell us about yourself..."
                  />
                </label>

                <button
                  type="submit"
                  className="from-primary to-secondary w-full rounded-full bg-gradient-to-r px-6 py-4 text-sm font-semibold tracking-[0.26em] text-white uppercase shadow-[0_18px_42px_rgba(30,144,255,0.26)] transition-transform duration-200 hover:-translate-y-1"
                >
                  {status.type === 'loading' ? 'Saving...' : 'Send Message'}
                </button>

                <div
                  className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${statusClasses(status.type)}`}
                  role="alert"
                  aria-live="polite"
                >
                  {status.message}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

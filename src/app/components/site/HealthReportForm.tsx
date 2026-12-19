'use client';

import { useState } from 'react';

const TO = 'ward.matt@me.com';

/* No form backend yet (static site): this composes the request as an email.
   Swap the submit handler for Formspree / a Worker once one is chosen. */
export default function HealthReportForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const line = (k: string, label: string) => `${label}: ${String(f.get(k) ?? '').trim()}`;
    const body = [
      'Please send me a complimentary Dealer Health Report (early access).',
      '',
      line('name', 'Name'),
      line('dealership', 'Dealership or dealer group'),
      line('position', 'Position'),
      line('email', 'Email'),
      line('phone', 'Phone'),
      line('crm', 'CRM platform'),
      line('stores', 'Number of dealerships'),
    ].join('\n');
    const subject = `Dealer Health Report request: ${String(f.get('dealership') ?? '').trim()}`;
    window.location.href = `mailto:${TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form className="req" onSubmit={onSubmit}>
      <label>
        Name
        <input name="name" autoComplete="name" required />
      </label>
      <label>
        Dealership or dealer group
        <input name="dealership" autoComplete="organization" required />
      </label>
      <label>
        Position
        <input name="position" autoComplete="organization-title" placeholder="Dealer principal, GM…" />
      </label>
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Phone
        <input name="phone" type="tel" autoComplete="tel" />
      </label>
      <label>
        CRM platform
        <input name="crm" placeholder="The CRM your store runs on" />
      </label>
      <label>
        Number of dealerships
        <select name="stores" defaultValue="">
          <option value="" disabled>
            Choose one
          </option>
          <option>1</option>
          <option>2–5</option>
          <option>6–15</option>
          <option>16+</option>
        </select>
      </label>
      <div className="req-full req-actions">
        <button type="submit" className="btn btn-primary btn-lg">
          Request early access
        </button>
        <p className="req-note" role="status">
          {sent
            ? 'Your email app should open with the request filled in. Send it and we’ll be in touch.'
            : 'Opens your email app with the request filled in. Or call 425-985-8227.'}
        </p>
      </div>
    </form>
  );
}

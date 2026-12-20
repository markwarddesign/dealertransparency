'use client';

import { useState } from 'react';
import Link from 'next/link';
import Wordmark from './Wordmark';

const links = [
  { href: '/whisp', label: 'Whisp Drive' },
  { href: '/radar', label: 'RADAR' },
  { href: '/bos', label: 'BOS' },
  { href: '/pace', label: 'PACE' },
  { href: '/miles', label: 'MILES' },
  { href: '/consulting', label: '4WARD' },
];

const TALK = 'mailto:ward.matt@me.com?subject=Let%E2%80%99s%20talk%20strategy';

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        background: 'var(--color-night)',
        color: 'var(--color-on-night)',
        borderBottom: '1px solid #2a3038',
      }}
    >
      <nav
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: '0 var(--space-6)',
          height: 'var(--nav-h)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <Link
          href="/"
          onClick={close}
          aria-label="Dealer Transparency home"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            alignSelf: 'stretch',
            minHeight: '44px',
            paddingRight: 'var(--space-4)',
            color: 'var(--color-on-night)',
            cursor: 'pointer',
          }}
        >
          <Wordmark size={20} />
        </Link>

        {/* desktop */}
        <div className="hidden md:flex" style={{ alignItems: 'center', gap: 'var(--space-8)' }}>
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="nav-link"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={TALK}
            className="btn btn-primary"
          >
            Let&rsquo;s talk
          </a>
        </div>

        {/* mobile toggle */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
          aria-expanded={open}
          style={{
            background: 'transparent',
            border: 'none',
            color: 'var(--color-on-night)',
            padding: 'var(--space-2)',
            cursor: 'pointer',
          }}
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? (
              <path strokeLinecap="round" d="M6 6l12 12M6 18L18 6" />
            ) : (
              <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* mobile menu */}
      {open && (
        <div
          className="md:hidden"
          style={{
            borderTop: '1px solid #2a3038',
            padding: 'var(--space-4) var(--space-6) var(--space-6)',
            display: 'grid',
            gap: 'var(--space-3)',
            background: 'var(--color-night)',
          }}
        >
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={close}
              className="nav-link nav-link-lg"
            >
              {l.label}
            </Link>
          ))}
          <a
            href={TALK}
            className="btn btn-primary"
            onClick={close}
            style={{ justifyContent: 'center', marginTop: 'var(--space-2)' }}
          >
            Let&rsquo;s talk
          </a>
        </div>
      )}
    </header>
  );
}

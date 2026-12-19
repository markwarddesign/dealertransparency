import Link from 'next/link';
import Wordmark from './Wordmark';

const links = [
  { href: '/whisp', label: 'Whisp Drive' },
  { href: '/radar', label: 'RADAR' },
  { href: '/bos', label: 'BOS' },
  { href: '/pace', label: 'PACE' },
  { href: '/miles', label: 'MILES' },
  { href: '/consulting', label: '4WARD' },
  { href: 'mailto:ward.matt@me.com', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: '1px solid #2a3038',
        background: '#0d0f12',
        color: 'var(--color-on-night-muted)',
      }}
    >
      <div
        style={{
          maxWidth: '1240px',
          margin: '0 auto',
          padding: 'var(--space-16) var(--space-6) var(--space-10)',
          display: 'grid',
          gap: 'var(--space-10)',
        }}
      >
        {/* top row — brand + links */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 'var(--space-8)',
          }}
          className="footer-grid"
        >
          <div style={{ display: 'grid', gap: 'var(--space-4)' }}>
            <Link href="/" aria-label="Dealer Transparency home" style={{ color: 'var(--color-on-night)' }}>
              <Wordmark size={26} />
            </Link>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-on-night-muted)', maxWidth: '40ch', margin: 0, lineHeight: 1.55 }}>
              Every stage. Every opportunity. Built from real dealership experience. 425-985-8227
            </p>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-6)', alignItems: 'center' }}>
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="nav-link">
                {l.label}
              </Link>
            ))}
          </div>
        </div>

        {/* bottom row — copyright + patent mark */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
            borderTop: '1px solid #2a3038',
            paddingTop: 'var(--space-6)',
          }}
        >
          <p style={{ fontSize: 'var(--text-xs)', color: 'var(--color-on-night-faint)', margin: 0 }}>
            © {new Date().getFullYear()} Dealer Transparency. All rights reserved.
          </p>
          <img
            src="/patent-pending.svg"
            alt="Patent pending"
            style={{ height: '64px', width: 'auto', opacity: 0.7 }}
          />
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr auto !important;
            align-items: end !important;
          }
        }
      `}</style>
    </footer>
  );
}

import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'RADAR — Long-cycle follow-up inside your CRM | Dealer Transparency',
  description:
    'RADAR is rules-based follow-up inside your CRM that keeps working cold and lost leads long after salespeople, AI tools and CRM rules stop.',
};

export default function RadarLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}

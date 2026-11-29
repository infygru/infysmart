import type { Metadata } from 'next';
import AutomationQuoteForm from './AutomationQuoteForm';

export const metadata: Metadata = {
  title: 'Get a Free Gate & Building Automation Quote | Infysmart',
  description: 'Request a free automation quote for sliding gates, rolling shutters, boom barriers, access control or video door phones. Expert engineers will call within 24 hours.',
  keywords: [
    'free automation quote',
    'gate motor installation quote',
    'rolling shutter motor price',
    'boom barrier cost estimate',
    'access control system quote',
    'building automation quote',
  ],
  alternates: { canonical: 'https://infysmart.com/get-quote/automation' },
  openGraph: {
    title: 'Get a Free Gate & Automation Quote | Infysmart',
    description: 'Free quote for gate motors, rolling shutters, boom barriers & access control. Expert calls within 24 hours.',
    url: 'https://infysmart.com/get-quote/automation',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Get a Free Automation Quote — Infysmart' }],
  },
};

export default function AutomationQuotePage() {
  return <AutomationQuoteForm />;
}

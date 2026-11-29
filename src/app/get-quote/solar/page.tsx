import type { Metadata } from 'next';
import SolarQuoteForm from './SolarQuoteForm';

export const metadata: Metadata = {
  title: 'Get a Free Solar Panel Quote & ROI Report | Infysmart',
  description: 'Request a free solar installation quote with ROI calculation and subsidy eligibility check. On-grid, off-grid & hybrid systems. Up to ₹78,000 PM Surya Ghar subsidy available.',
  keywords: [
    'free solar panel quote',
    'solar installation cost estimate',
    'solar ROI calculation',
    'PM Surya Ghar subsidy eligibility',
    'solar system price Tamil Nadu',
    'free solar survey',
  ],
  alternates: { canonical: 'https://infysmart.com/get-quote/solar' },
  openGraph: {
    title: 'Get a Free Solar Quote & ROI Report | Infysmart',
    description: 'Free solar installation quote with savings calculation and subsidy check. Expert calls within 24 hours.',
    url: 'https://infysmart.com/get-quote/solar',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Get a Free Solar Quote — Infysmart' }],
  },
};

export default function SolarQuotePage() {
  return <SolarQuoteForm />;
}

import type { Metadata } from 'next';
import CCTVQuoteForm from './CCTVQuoteForm';

export const metadata: Metadata = {
  title: 'Get a Free CCTV Installation Quote | Infysmart',
  description: 'Request a free CCTV installation quote for your home, office, or factory. Tell us your requirements and our security expert will call you within 24 hours with a customized quote.',
  keywords: [
    'free CCTV quote',
    'CCTV installation quote',
    'CCTV camera price estimate',
    'get CCTV quote online',
    'CCTV system cost estimate',
    'free site survey CCTV',
  ],
  alternates: { canonical: 'https://infysmart.com/get-quote/cctv' },
  openGraph: {
    title: 'Get a Free CCTV Installation Quote | Infysmart',
    description: 'Request a free CCTV installation quote. Expert will call within 24 hours with a customized estimate.',
    url: 'https://infysmart.com/get-quote/cctv',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Get a Free CCTV Quote — Infysmart' }],
  },
};

export default function CCTVQuotePage() {
  return <CCTVQuoteForm />;
}

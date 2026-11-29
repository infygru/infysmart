import type { Metadata } from 'next';
import ContactPageClient from './ContactPageClient';

export const metadata: Metadata = {
  title: 'Contact Infysmart | CCTV Installation Enquiry | Chennai, Hosur, Bangalore',
  description: 'Contact Infysmart for CCTV installation, solar, biometric & automation services across Tamil Nadu & Karnataka. Call +91 94456 75619 or fill the form for a free site survey.',
  keywords: [
    'contact Infysmart',
    'CCTV installation enquiry',
    'free site survey CCTV',
    'security system quote Chennai',
    'CCTV service contact',
    'Infysmart phone number',
    'Infysmart email',
    'CCTV company Chennai contact',
  ],
  alternates: { canonical: 'https://infysmart.com/contact' },
  openGraph: {
    title: 'Contact Infysmart | Get a Free Site Survey',
    description: 'Reach our team for CCTV installation, solar, biometric & gate automation services. We respond within 2 hours. Free site survey available.',
    url: 'https://infysmart.com/contact',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Contact Infysmart — Security & Technology Solutions' }],
  },
  twitter: {
    title: 'Contact Infysmart | CCTV & Security Services',
    description: 'Get in touch for CCTV, solar, biometric & automation. Free site survey. Response within 2 hours.',
    images: ['/og-image.png'],
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}

export const dynamic = 'force-dynamic';
import { directus } from '@/lib/directus';
import { readItems } from '@directus/sdk';
import Image from 'next/image';
import Link from 'next/link';
import {
  Sun,
  IndianRupee,
  Factory,
  CheckCircle2,
  Leaf,
  Home,
  Building2,
  TrendingUp,
  Truck,
  FileText,
  Settings,
  ShieldCheck
} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Affordable Solar Panel Maintenance & Installation in Chennai, Coimbatore, Hosur | Infysmart",
  description: "High-efficiency solar panel installation & maintenance for homes, factories, and industries across Tamil Nadu and Bangalore. On-grid, off-grid & solar 4G CCTV systems. Government-approved installer.",
  alternates: { canonical: 'https://infysmart.com/solar' },
  openGraph: {
    title: "Solar Panel Installation & Maintenance in Chennai, Coimbatore, Hosur | Infysmart",
    description: "On-grid, off-grid & solar 4G CCTV systems for homes and industries across Tamil Nadu & Bangalore.",
    url: 'https://infysmart.com/solar',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Solar Panel Installation by Infysmart' }],
  },
  twitter: {
    title: "Solar Panel Installation in Tamil Nadu | Infysmart",
    description: "On-grid, off-grid & Solar 4G CCTV systems across Tamil Nadu & Bangalore.",
    images: ['/og-image.png'],
  },
};

export const revalidate = 60;

// 1. Interface for Type Safety
interface Service {
  title: string;
  description: string;
  icon: string;
  slug: string;
}

const solarFaqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How does a Net Metering system work?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "In an On-Grid system, the solar electricity you generate is consumed immediately by your house. If you generate more than you consume, the surplus is exported back to the TNEB grid. The new bi-directional Net Meter records this export. At the end of the billing cycle, TNEB subtracts your exported units from your imported units, and you only pay for the net difference. If you export more than you import, the surplus units are carried forward to the next billing cycle.",
      },
    },
    {
      "@type": "Question",
      name: "Will my solar system work during a power cut?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "A standard On-Grid solar system automatically shuts down during a grid power failure. This is a mandatory safety feature called anti-islanding to protect grid linemen who might be repairing the wires. If you want power during outages, you need a Hybrid System with a battery bank, which costs significantly more and does not qualify for net-metering subsidies in the same way.",
      },
    },
    {
      "@type": "Question",
      name: "How to apply for the PM Surya Ghar Muft Bijli Yojana Subsidy?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "As a registered vendor, Infysmart assists you through the entire process. We register you on the National Portal, submit the technical feasibility reports, install DCR (Domestic Content Requirement) panels as mandated by the scheme, and facilitate the CEIG inspection and Net Meter installation. Once commissioned, the subsidy amount (up to ₹78,000 for 3kW) is credited directly to your bank account within 30 days.",
      },
    },
    {
      "@type": "Question",
      name: "Is a solar water pump a viable investment for agriculture?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Solar water pumps are off-grid systems meaning they don't require EB connections to operate. They are equipped with Variable Frequency Drives (VFDs) that power submersible or surface pumps directly from sunlight. Because they utilize direct DC power without necessitating expensive battery banks, they offer rapid payback periods for farmers facing unstable diesel prices or erratic farm electricity supply.",
      },
    },
  ],
};

export default async function SolarPage() {
  const services = await directus.request(readItems('services', {
    filter: { slug: { _eq: 'solar' } },
    limit: 1
  }));

  // 2. Double-cast to fix TypeScript error
  const service = services[0] as unknown as Service | undefined;

  // Fallback Description
  const description = service?.description || "High-efficiency solar power plants for homes and industries.";

  return (
    <main className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(solarFaqSchema) }} />

      {/* 1. HERO SECTION (SEO H1) */}
      <section className="relative h-[75vh] flex items-center bg-slate-900 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/50 text-yellow-300 text-xs font-bold uppercase tracking-widest mb-6">
              <Sun className="w-3 h-3" /> Premier Solar EPC Partner
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight mb-6">
              Affordable Solar Panel <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-orange to-yellow-400">
                Installation & Maintenance.
              </span>
            </h1>
            <p className="text-lg text-slate-300 mb-8 leading-relaxed max-w-2xl">
              From <span className="text-white font-bold">Residential Rooftops in Chennai & Puducherry</span> to <span className="text-white font-bold">MW Scale Industrial Plants in Coimbatore, Hosur & Bangalore</span>.
              Certified partners for Tata Power, Adani, and Waaree. <strong>Specialists in Standalone Solar 4G CCTV Cameras</strong> for remote sites.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/get-quote/solar" className="bg-yellow-500 text-slate-900 px-8 py-4 rounded-lg font-bold hover:bg-yellow-400 transition-all shadow-lg shadow-yellow-500/20 text-center">
                Get Quote & ROI Report
              </Link>
              <Link href="#subsidy" className="px-8 py-4 rounded-lg font-bold text-white border border-slate-600 hover:bg-slate-800 transition-colors text-center flex items-center justify-center gap-2">
                <IndianRupee className="w-4 h-4" /> Check PM Surya Ghar Subsidy
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. GOVT SUBSIDY (PM Surya Ghar) - High Search Volume Keyword */}
      <section id="subsidy" className="py-12 bg-white border-b border-slate-100">
        <div className="container mx-auto px-6">
          <div className="bg-green-50 border border-green-100 rounded-2xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <div className="inline-block bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                GOVERNMENT SCHEME
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                PM Surya Ghar: Muft Bijli Yojana
              </h2>
              <p className="text-slate-700 mb-6 text-lg">
                The Government of India offers massive subsidies for residential solar.
                <strong> Get up to ₹78,000 subsidy</strong> directly to your bank account.
              </p>
              <ul className="space-y-3 mb-8">
                <li className="flex items-center gap-3 text-slate-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-600" /> Subsidy for systems up to 3kW
                </li>
                <li className="flex items-center gap-3 text-slate-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-600" /> 300 Units of Free Electricity / Month
                </li>
                <li className="flex items-center gap-3 text-slate-800 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-green-600" /> We handle Net-Metering Paperwork
                </li>
              </ul>
              <Link href="/get-quote/solar" className="inline-flex items-center text-green-700 font-bold hover:underline">
                Apply for Subsidy via Infysmart &rarr;
              </Link>
            </div>
            <div className="w-full md:w-1/3 bg-white p-6 rounded-xl shadow-lg border border-green-100 text-center">
              <div className="text-slate-500 text-sm font-bold uppercase mb-2">Estimated Savings</div>
              <div className="text-5xl font-extrabold text-green-600 mb-2">₹50k+</div>
              <div className="text-slate-600 font-medium">Per Year on Bills</div>
              <div className="mt-6 text-xs text-slate-400">*Calculated for a typical 3kW system</div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. LIFECYCLE SERVICES (Concept to Commissioning) */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Concept to Commissioning</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              We handle the entire solar lifecycle so you don&apos;t have to deal with multiple vendors.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {/* Design */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-yellow-500 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:bg-yellow-500 transition-colors">
                <Settings className="w-6 h-6 text-yellow-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Engineering & Design</h3>
              <p className="text-sm text-slate-600">
                Shadow analysis and structural engineering to ensure maximum sunlight capture and safety.
              </p>
            </div>

            {/* Installation */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-yellow-500 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:bg-yellow-500 transition-colors">
                <Sun className="w-6 h-6 text-yellow-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">EPC Installation</h3>
              <p className="text-sm text-slate-600">
                Installation using galvanized high-rise structures (wind resistant up to 150kmph).
              </p>
            </div>

            {/* Approvals */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-yellow-500 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:bg-yellow-500 transition-colors">
                <FileText className="w-6 h-6 text-yellow-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Net Metering</h3>
              <p className="text-sm text-slate-600">
                We handle the complete liaison with TNEB (TANGEDCO) for meter approvals and subsidy release.
              </p>
            </div>

            {/* Maintenance */}
            <div className="bg-white p-6 rounded-xl border border-slate-200 hover:border-yellow-500 hover:shadow-lg transition-all group">
              <div className="w-12 h-12 bg-yellow-50 rounded-full flex items-center justify-center mb-4 shadow-sm group-hover:bg-yellow-500 transition-colors">
                <ShieldCheck className="w-6 h-6 text-yellow-600 group-hover:text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Cleaning & AMC</h3>
              <p className="text-sm text-slate-600">
                Regular panel cleaning services and inverter maintenance to maintain 100% generation efficiency.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. DYNAMIC CONTENT & TECHNOLOGY */}
      <section className="py-20 container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-brand-orange font-bold text-sm tracking-wide uppercase mb-2 block">Premium Components Only</span>
            <h2 className="text-3xl font-bold text-slate-900 mb-6">Tier-1 Technology</h2>
            <div className="prose prose-lg prose-slate text-slate-600 leading-relaxed">
              <div dangerouslySetInnerHTML={{ __html: description }} />
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <Sun className="w-5 h-5 text-slate-700" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Mono-PERC Half Cut Panels</h4>
                  <p className="text-sm text-slate-500">Highest efficiency panels (540W+) that generate power even in low light or cloudy weather.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center shrink-0">
                  <TrendingUp className="w-5 h-5 text-slate-700" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">Smart Inverters</h4>
                  <p className="text-sm text-slate-500">Wi-Fi enabled inverters (Growatt, Solis) to track your daily generation and savings on your mobile.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Elevated Structure Visual */}
          <div className="bg-slate-900 rounded-2xl p-8 md:p-12 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-yellow-500 rounded-full mix-blend-overlay filter blur-3xl opacity-20"></div>

            <h3 className="text-2xl font-bold mb-6">Commercial & Industrial</h3>
            <p className="text-slate-300 mb-6">
              We specialize in MW scale plants for factories, textile mills, and educational institutions across Tamil Nadu.
            </p>
            <ul className="space-y-6">
              <li className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold text-sm">1</div>
                <span>Accelerated Depreciation (AD) Tax Benefits (40%)</span>
              </li>
              <li className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold text-sm">2</div>
                <span>ROI in just 3-4 Years</span>
              </li>
              <li className="flex gap-4 items-center">
                <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center font-bold text-sm">3</div>
                <span>Reduce Carbon Footprint for Green Ratings</span>
              </li>
            </ul>

            <div className="mt-8 pt-8 border-t border-slate-700">
              <p className="text-slate-400 text-sm mb-2">Our Technology Partners:</p>
              <div className="flex gap-6 font-bold text-slate-300 text-lg flex-wrap">
                <span>Tata Power</span>
                <span>Adani</span>
                <span>Waaree</span>
                <span>Havells</span>
                <span>Luminous</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. TAMIL NADU LOCAL SEO BLOCK */}
      <section className="py-20 bg-slate-100">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">

            {/* Regional Hubs */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Truck className="w-8 h-8 text-blue-600" />
                <h2 className="text-2xl font-bold text-slate-900">We Serve All Districts</h2>
              </div>
              <p className="text-slate-600 mb-6 leading-relaxed">
                Infysmart has a dedicated logistics and installation network covering every major district in Tamil Nadu. We execute projects for residential villas, farmhouses, and industrial estates.
              </p>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <h4 className="font-bold text-slate-900 mb-4 border-b pb-2">Active Project Locations:</h4>
                <div className="grid grid-cols-2 gap-y-2 text-sm text-slate-600 font-medium">
                  <span className="hover:text-blue-600 cursor-pointer">• Chennai</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Coimbatore</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Madurai</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Trichy</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Salem</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Tirunelveli</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Erode</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Vellore</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Tiruppur</span>
                  <span className="hover:text-blue-600 cursor-pointer">• Thanjavur</span>
                </div>
              </div>
            </div>

            {/* Application Types */}
            <div>
              <div className="flex items-center gap-3 mb-6">
                <Building2 className="w-8 h-8 text-orange-600" />
                <h2 className="text-2xl font-bold text-slate-900">Customized Applications</h2>
              </div>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex items-start gap-4">
                  <Home className="w-6 h-6 text-green-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">Residential Rooftops</h4>
                    <p className="text-sm text-slate-500">1kW to 10kW On-Grid systems with Net Metering.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex items-start gap-4">
                  <Factory className="w-6 h-6 text-orange-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">Industrial Sheds</h4>
                    <p className="text-sm text-slate-500">Lightweight mounting structures for metal roofs.</p>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex items-start gap-4">
                  <Leaf className="w-6 h-6 text-yellow-600 shrink-0" />
                  <div>
                    <h4 className="font-bold text-slate-900">Solar Water Pumps</h4>
                    <p className="text-sm text-slate-500">Off-grid pumping solutions for agriculture.</p>
                  </div>
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 flex items-start gap-4">
                <ShieldCheck className="w-6 h-6 text-blue-600 shrink-0" />
                <div>
                  <h4 className="font-bold text-slate-900">Solar 4G CCTV</h4>
                  <p className="text-sm text-slate-500">Wireless surveillance for farms, construction sites, and yards without power.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. TECHNICAL DEEP DIVE (SEO EXPANSION) */}
      <section className="py-20 bg-slate-900 border-t border-slate-800 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Solar Engineering Excellence</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Precision design and execution for maximum yield.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 h-full">
              <h3 className="text-xl font-bold mb-4 text-yellow-400">Mono-PERC vs Polycrystalline</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                We exclusively utilize <strong>Mono-PERC (Passivated Emitter and Rear Cell)</strong> half-cut solar panels for our installations. Unlike older blue polycrystalline panels, Mono-PERC panels offer higher conversion efficiencies (21%+) and perform remarkably better under low-light, cloudy conditions, or high-heat environments common in Tamil Nadu.
              </p>
              <ul className="text-sm text-slate-400 space-y-2">
                <li className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Degradation &lt; 2% in the first year.</li>
                <li className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> 25-Year Linear Performance Warranty.</li>
              </ul>
            </div>

            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 h-full">
              <h3 className="text-xl font-bold mb-4 text-yellow-400">Inverter Topologies</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Selecting the right inverter is the heart of the plant. For residential, we deploy reliable <strong>String Inverters</strong> with dual MPPTs to handle varying roof-angles. For complex roofs subjected to partial shading, we recommend <strong>Micro-inverters</strong> to isolate panel performance, ensuring a single shaded panel doesn&apos;t drag down the entire string array.
              </p>
              <ul className="text-sm text-slate-400 space-y-2">
                <li className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Pure Sine Wave output.</li>
                <li className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Global remote monitoring via cloud portal.</li>
              </ul>
            </div>

            <div className="bg-slate-800 p-8 rounded-xl border border-slate-700 h-full">
              <h3 className="text-xl font-bold mb-4 text-yellow-400">Structural Safety</h3>
              <p className="text-slate-300 text-sm leading-relaxed mb-4">
                Solar structures must last as long as the panels (25+ years). We utilize <strong>Hot-Dip Galvanized Iron (GI)</strong> or Anodized Aluminum structures. These are custom fabricated and structurally engineered to withstand wind speeds of up to 150 kmph, safeguarding your investment against cyclonic weather on coastal regions like Chennai.
              </p>
              <ul className="text-sm text-slate-400 space-y-2">
                <li className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Non-penetrating ballast mounts for flat roofs.</li>
                <li className="flex gap-2 items-start"><CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /> Elevated &apos;High-Rise&apos; structures for roof usability.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ SECTION */}
      <section className="py-20 bg-white border-t border-slate-200">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Solar Energy FAQs</h2>
            <p className="text-slate-600">Expert answers to common residential and commercial solar questions.</p>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-50 p-6 rounded-xl shadow-sm border border-slate-200">
              <h4 className="text-lg font-bold text-slate-900 mb-2">How does a Net Metering system work?</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                In an On-Grid system, the solar electricity you generate is consumed immediately by your house. If you generate more than you consume, the surplus is exported back to the TNEB grid. The new bi-directional &quot;Net Meter&quot; records this export. At the end of the billing cycle, TNEB subtracts your exported units from your imported units, and you only pay for the net difference. If you export more than you import, the surplus units are carried forward over to the next billing cycle.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl shadow-sm border border-slate-200">
              <h4 className="text-lg font-bold text-slate-900 mb-2">Will my solar system work during a power cut?</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                A standard <strong>On-Grid</strong> solar system automatically shuts down during a grid power failure. This is a mandatory safety feature called &quot;anti-islanding&quot; to protect grid linemen who might be repairing the wires. If you want power during outages, you need an <strong>Hybrid System</strong> with a battery bank, which costs significantly more and does not qualify for net-metering subsidies in the same way.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl shadow-sm border border-slate-200">
              <h4 className="text-lg font-bold text-slate-900 mb-2">How to apply for the PM Surya Ghar Muft Bijli Yojana Subsidy?</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                As a registered vendor, Infysmart assists you through the entire process. We register you on the National Portal, submit the technical feasibility reports, install DCR (Domestic Content Requirement) panels as mandated by the scheme, and facilitate the CEIG inspection and Net Meter installation. Once commissioned, the subsidy amount (up to ₹78,000 for 3kW) is credited directly to your bank account within 30 days.
              </p>
            </div>

            <div className="bg-slate-50 p-6 rounded-xl shadow-sm border border-slate-200">
              <h4 className="text-lg font-bold text-slate-900 mb-2">Is a solar water pump a viable investment for agriculture?</h4>
              <p className="text-slate-600 text-sm leading-relaxed">
                Absolutely. Solar water pumps are off-grid systems meaning they don&apos;t require EB connections to operate. They are equipped with Variable Frequency Drives (VFDs) that power submersible or surface pumps directly from sunlight. Because they utilize direct DC power without necessitating expensive battery banks, they offer rapid payback periods for farmers facing unstable diesel prices or erratic farm electricity supply.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA SECTION */}
      <section className="py-20 bg-slate-900 text-white border-t border-slate-800">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-3xl font-bold mb-6">Switch to Solar Today</h2>
          <p className="text-slate-400 mb-8 text-lg">
            Join 1000+ satisfied customers across Tamil Nadu. Stop renting electricity from the grid, start owning it.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/get-quote/solar" className="bg-yellow-500 text-slate-900 px-10 py-4 rounded-full font-bold hover:bg-yellow-400 transition-all">
              Request Free Site Survey
            </Link>
            <a href="tel:+918300290019" className="bg-transparent border border-white text-white px-10 py-4 rounded-full font-bold hover:bg-white/10 transition-all">
              Call: +91 83002 90019
            </a>
          </div>
        </div>
      </section>

    </main >
  );
}
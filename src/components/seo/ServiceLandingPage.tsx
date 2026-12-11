import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Phone, MapPin, Film, HelpCircle } from 'lucide-react';
import { applyPageSeo } from '../../utils/seoHead';
import { trackWhatsAppClick, trackPhoneClick } from '../../utils/analytics';

export interface ServicePageContent {
  slug: string;
  breadcrumbLabel: string;
  badge: string;
  h1Main: string;
  h1Accent: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  heroIntro: string;
  heroImage: string;
  heroImageAlt: string;
  serviceType: string;
  whatsappPrefill: string;
  primaryCtaLabel: string;
  bookingServiceName: string;
  portfolioAction?: {
    label: string;
    href: string;
  };
  pillarsHeading: string;
  pillars: Array<{
    title: string;
    description: string;
  }>;
  highlightsHeading: string;
  highlights: string[];
  geoHeading: string;
  geoDescription: string;
  areas: string[];
  faqs: Array<{
    question: string;
    answer: string;
  }>;
  relatedLinks: Array<{
    label: string;
    href: string;
  }>;
}

interface ServiceLandingPageProps {
  content: ServicePageContent;
  onBackToHome: () => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const ServiceLandingPage: React.FC<ServiceLandingPageProps> = ({
  content,
  onBackToHome,
  onOpenBooking,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    const fullUrl = `https://www.kdcreations.in${content.slug}`;

    return applyPageSeo({
      title: content.metaTitle,
      description: content.metaDescription,
      canonicalPath: content.slug,
      keywords: content.keywords,
      ogImage: content.heroImage,
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: content.breadcrumbLabel, path: content.slug },
      ],
      schemaId: `schema-service-${content.slug.replace(/[^a-z0-9]/gi, '-')}`,
      schema: {
        '@context': 'https://schema.org',
        '@graph': [
          {
            '@type': 'Service',
            '@id': `${fullUrl}#service`,
            name: `${content.h1Main} ${content.h1Accent}`.trim(),
            serviceType: content.serviceType,
            provider: {
              '@type': ['LocalBusiness', 'ProfessionalService'],
              name: 'KD Creation Photography',
              url: 'https://www.kdcreations.in/',
              telephone: '+919033032922',
              email: 'kdcreationwedding@gmail.com',
            },
            areaServed: content.areas.slice(0, 10).map((name) => ({ '@type': 'Place', name })),
            description: content.metaDescription,
          },
          {
            '@type': 'FAQPage',
            '@id': `${fullUrl}#faq`,
            mainEntity: content.faqs.map((f) => ({
              '@type': 'Question',
              name: f.question,
              acceptedAnswer: {
                '@type': 'Answer',
                text: f.answer,
              },
            })),
          },
        ],
      },
    });
  }, [content]);

  const waUrl = `https://wa.me/919033032922?text=${encodeURIComponent(content.whatsappPrefill)}`;

  return (
    <div className="min-h-screen bg-[#33060D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-gold mb-8">
          <button onClick={onBackToHome} className="hover:underline">
            Home
          </button>
          <span>/</span>
          <span className="text-white">{content.breadcrumbLabel}</span>
        </nav>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-mono font-bold uppercase tracking-widest inline-block mb-4">
              {content.badge}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-luxury font-bold leading-tight mb-6">
              {content.h1Main}{' '}
              <span className="text-gold-gradient italic font-normal">{content.h1Accent}</span>
            </h1>
            <p className="text-base sm:text-lg text-[#F5F2EB]/80 leading-relaxed mb-8">
              {content.heroIntro}
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => onOpenBooking(content.bookingServiceName)}
                className="px-8 py-4 rounded-xl bg-gold-gradient text-obsidian font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all flex items-center gap-3 shadow-xl"
              >
                <span>{content.primaryCtaLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {content.portfolioAction && (
                <a
                  href={content.portfolioAction.href}
                  className="px-7 py-4 rounded-xl bg-[#240409] border border-gold/50 text-gold font-bold text-sm uppercase tracking-wider hover:bg-gold hover:text-obsidian transition-all flex items-center gap-2"
                >
                  <Film className="w-4 h-4" />
                  <span>{content.portfolioAction.label}</span>
                </a>
              )}

              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick(`service_${content.slug}`)}
                className="px-7 py-4 rounded-xl bg-[#4A0E17] border border-gold/40 text-gold font-bold text-sm uppercase tracking-wider hover:bg-gold hover:text-obsidian transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-gold/40 shadow-2xl">
            <img
              src={content.heroImage}
              alt={content.heroImageAlt}
              className="w-full h-[440px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#33060D] via-transparent to-transparent" />
          </div>
        </div>

        {/* Service Pillars */}
        <div className="bg-[#3B0811] border border-gold/30 rounded-2xl p-8 sm:p-12 mb-16">
          <h2 className="text-2xl sm:text-4xl font-serif-luxury font-bold text-gold mb-8 text-center uppercase">
            {content.pillarsHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {content.pillars.map((pillar, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-[#240409] border border-gold/20">
                <span className="text-xs font-mono text-gold font-bold block mb-2">
                  0{idx + 1} / SPECIALIZATION
                </span>
                <h3 className="text-lg font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-xs sm:text-sm text-[#F5F2EB]/75 leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Deliverables & Workflow Highlights */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="bg-[#240409] border border-gold/25 rounded-2xl p-8">
            <h2 className="text-xl sm:text-2xl font-serif-luxury font-bold text-gold mb-5 uppercase">
              {content.highlightsHeading}
            </h2>
            <ul className="space-y-3">
              {content.highlights.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-[#F5F2EB]/85">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#240409] border border-gold/25 rounded-2xl p-8 flex flex-col justify-between">
            <div>
              <h2 className="text-xl sm:text-2xl font-serif-luxury font-bold text-gold mb-3 flex items-center gap-2 uppercase">
                <MapPin className="w-5 h-5" />
                <span>{content.geoHeading}</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#F5F2EB]/75 leading-relaxed mb-5">
                {content.geoDescription}
              </p>
              <div className="flex flex-wrap gap-2 mb-6">
                {content.areas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1 rounded-full bg-[#3B0811] border border-gold/30 text-xs text-[#F5F2EB]/90 font-semibold"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gold/15 flex items-center justify-between flex-wrap gap-3">
              <a
                href="tel:+919033032922"
                onClick={() => trackPhoneClick(`service_${content.slug}`)}
                className="text-xs font-bold text-gold hover:underline flex items-center gap-1.5"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Direct Studio Desk: +91 90330 32922</span>
              </a>
              <span className="text-[11px] font-mono text-[#F5F2EB]/60">
                Bapunagar, Ahmedabad • All Gujarat • Pan-India
              </span>
            </div>
          </div>
        </div>

        {/* Service FAQs */}
        <div className="mb-16">
          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-gold mb-8 text-center uppercase flex items-center justify-center gap-2">
            <HelpCircle className="w-6 h-6" />
            <span>Frequently Asked Questions</span>
          </h2>
          <div className="space-y-4 max-w-4xl mx-auto">
            {content.faqs.map((faq, idx) => (
              <div key={idx} className="p-6 rounded-xl bg-[#3B0811] border border-gold/30">
                <h3 className="font-bold text-white text-base mb-2">{faq.question}</h3>
                <p className="text-xs sm:text-sm text-[#F5F2EB]/80 leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Internal Cross-Links */}
        <div className="p-6 rounded-2xl bg-[#240409] border border-gold/25">
          <span className="text-xs font-mono text-gold uppercase tracking-widest block mb-3">
            Explore Related KD Creation Services
          </span>
          <div className="flex flex-wrap gap-3">
            {content.relatedLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 rounded-full bg-[#3B0811] border border-gold/30 text-xs font-bold text-[#F5F2EB] hover:border-gold hover:text-gold transition-colors"
              >
                {link.label} →
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

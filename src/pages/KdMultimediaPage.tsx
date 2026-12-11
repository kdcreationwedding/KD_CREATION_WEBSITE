import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Film,
  Globe,
  Instagram,
  Mail,
  MessageCircle,
  Palette,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { applyPageSeo } from '../utils/seoHead';
import { getAssetUrl } from '../utils/assetHelper';

const KD_MULTIMEDIA_WHATSAPP_URL =
  'https://wa.me/917016563129?text=Hi%20KD%20Multimedia%2C%20I%20visited%20from%20KD%20Creation%20and%20would%20like%20to%20inquire%20about%20commercial%20production%2C%20design%20or%20digital%20marketing%20services.';

interface KdMultimediaPageProps {
  onBackToHome: () => void;
  onOpenBooking?: (serviceName?: string) => void;
}

const SERVICE_PILLARS = [
  {
    badge: '01 • PRODUCTION & EVENT SHOOTS',
    title: 'Commercial Shoots, Car Delivery & Event Coverage',
    icon: Film,
    description:
      'High-energy visual production built for brands, showrooms, families, and creators who want scroll-stopping video and photography beyond weddings.',
    items: [
      {
        name: 'Commercial Video & Ad Film Production',
        detail: 'Brand campaigns, promotional videos, product launch films, and studio shoots.',
      },
      {
        name: 'Car & Luxury Vehicle Delivery Shoots',
        detail: 'Showroom unveilings, key-handover cinema, engine-start transitions, and family celebration reels.',
      },
      {
        name: 'Birthday Parties & Private Event Films',
        detail: 'Milestone birthdays, baby showers, housewarmings, and lively private party highlight coverage.',
      },
      {
        name: 'Viral Instagram Reels & Product Photography',
        detail: 'Beat-synced vertical reels, scripting, framing, and commercial product visuals.',
      },
    ],
  },
  {
    badge: '02 • EDITING & BRAND DESIGN',
    title: 'Post-Production, Graphic Design, Banners & Brochures',
    icon: Palette,
    description:
      'Fast, detail-obsessed editing, visual branding, print collaterals, motion graphics, and next-gen AI creative workflows under one roof.',
    items: [
      {
        name: 'Professional Video Editing & Color Grading',
        detail: 'Clean pacing, multi-cam cutdowns, sound design, and color calibration for reels & long-form films.',
      },
      {
        name: 'Photo Editing & Editorial Retouching',
        detail: 'Product cleanup, fashion portrait retouching, color consistency, and high-res exports.',
      },
      {
        name: 'Banner, Brochure & Graphic Designing',
        detail: 'Print brochures, digital ad banners, flyers, event hoardings, social creatives, and brand kits.',
      },
      {
        name: 'Motion Graphics, 2D/3D Animation & AI Production',
        detail: 'Animated explainers, SaaS/product motion graphics, kinetic typography, and AI-powered creative assets.',
      },
    ],
  },
  {
    badge: '03 • DIGITAL MARKETING, WEB & SEO',
    title: 'Website Design, SEO & Performance Advertising',
    icon: TrendingUp,
    description:
      'Complete online presence engineering to help businesses convert traffic into qualified leads, sales, and sustainable organic visibility.',
    items: [
      {
        name: 'Website Design & App Development',
        detail: 'Fast, responsive business websites, interactive landing pages, custom web apps, and mobile UI.',
      },
      {
        name: 'Search Engine Optimization (SEO)',
        detail: 'Technical SEO, on-page keyword architecture, Google visibility optimization, and local growth.',
      },
      {
        name: 'Meta Ads (Instagram/Facebook) & Google Ads',
        detail: 'Lead-generation funnels, creative ad testing, and targeted performance marketing campaigns.',
      },
      {
        name: 'Social Media Management & Brand Growth',
        detail: 'Consistent monthly content calendars, reel strategies, creative direction, and handle growth.',
      },
    ],
  },
];

export const KdMultimediaPage: React.FC<KdMultimediaPageProps> = ({
  onBackToHome,
  onOpenBooking,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return applyPageSeo({
      title: 'KD Multimedia | Creative Production, Web Design & Digital Marketing',
      description:
        'Explore KD Multimedia (kdmultimedia.in) — commercial video production, car delivery & birthday shoots, banner/brochure graphic design, web design, SEO, and digital marketing.',
      canonicalPath: '/kd-multimedia',
      ogImage: '/assets/kd-multimedia-studio.jpg',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'KD Multimedia', path: '/kd-multimedia' },
      ],
      schemaId: 'schema-kd-multimedia-partner-page',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'WebPage',
        name: 'KD Multimedia — Creative Production, Web Design & Digital Marketing',
        url: 'https://www.kdcreations.in/kd-multimedia',
        mainEntityOfPage: 'https://www.kdmultimedia.in/',
        description:
          'Dedicated partner overview connecting visitors to KD Multimedia (https://www.kdmultimedia.in/) for non-wedding commercial production, car delivery & birthday shoots, graphic design, websites, SEO, and digital marketing.',
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#0D0306] text-[#F5F2EB] pt-28 pb-24">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        {/* Top Navigation & Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-2 text-xs font-mono text-gold">
            <button onClick={onBackToHome} className="hover:underline">
              Home
            </button>
            <span>/</span>
            <span className="text-white">KD Multimedia</span>
          </div>

          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/35 bg-[#1B0509] text-xs font-mono text-gold hover:bg-gold hover:text-obsidian transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to KD Creation</span>
          </button>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center mb-20">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#1C050A] border border-gold/40 mb-5">
              <img
                src={getAssetUrl('/assets/kd-multimedia-symbol.png')}
                alt="KD Multimedia Logo"
                className="h-5 w-auto object-contain"
              />
              <span className="text-[11px] font-mono font-bold tracking-[0.2em] text-gold uppercase">
                KD MULTIMEDIA • CREATIVE &amp; DIGITAL AGENCY
              </span>
            </div>

            <span className="text-xs font-mono tracking-[0.22em] text-gold/90 uppercase block mb-3">
              CREATIVE PRODUCTION • VIRAL CONTENT • DIGITAL GROWTH
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif-luxury font-bold leading-tight mb-6 uppercase">
              Beyond Weddings? Enter{' '}
              <span className="text-gold-gradient italic font-normal">KD Multimedia.</span>
            </h1>

            <p className="text-base sm:text-lg text-[#F5F2EB]/85 leading-relaxed mb-8">
              While <strong className="text-gold">KD Creation</strong> is dedicated exclusively to wedding photography, cinematography, and heirloom memories, our sister agency{' '}
              <strong className="text-white">KD Multimedia</strong> handles all commercial &amp; creative production — from car delivery shoots, birthday events, and viral reels to banner &amp; brochure designing, website development, SEO, and performance digital marketing.
            </p>

            {/* Primary Website + Instagram + Direct Actions */}
            <div className="flex flex-wrap gap-3.5">
              <a
                href="https://www.kdmultimedia.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-2xl bg-gold-gradient text-obsidian font-bold text-xs sm:text-sm uppercase tracking-wider hover:brightness-110 transition-all inline-flex items-center gap-2.5 shadow-[0_8px_28px_rgba(212,175,55,0.28)]"
              >
                <Globe className="w-4 h-4" />
                <span>Visit Website (kdmultimedia.in)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/kdmultimedia"
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-4 rounded-2xl bg-[#1F070D] border border-gold/45 text-gold font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-gold hover:text-obsidian transition-all inline-flex items-center gap-2.5"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram (@kdmultimedia)</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={KD_MULTIMEDIA_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 rounded-2xl bg-emerald-700/90 hover:bg-emerald-600 text-white font-bold text-xs sm:text-sm uppercase tracking-wider transition-all inline-flex items-center gap-2"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp Studio</span>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-3xl overflow-hidden border-2 border-gold/40 shadow-[0_20px_50px_rgba(0,0,0,0.65)] bg-[#090204]">
              <img
                src={getAssetUrl('/assets/kd-multimedia-studio.jpg')}
                alt="KD Multimedia Commercial Cinema Production & Digital Studio"
                className="w-full h-[380px] sm:h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0306] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-mono text-gold uppercase tracking-widest block">
                    OFFICIAL AGENCY PORTAL
                  </span>
                  <span className="text-sm font-serif-luxury text-white font-bold">
                    www.kdmultimedia.in
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold text-obsidian text-[10px] font-mono font-extrabold uppercase">
                  <Sparkles className="w-3 h-3" /> Commercial Division
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* All Expanded Capabilities Section */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-xs font-mono tracking-[0.25em] text-gold uppercase block mb-2">
              COMPLETE SERVICE CAPABILITIES
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif-luxury font-bold text-[#F5F2EB] uppercase">
              Production, Events, Design, Web &amp;{' '}
              <span className="text-gold-gradient italic font-normal">Digital Growth</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {SERVICE_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.badge}
                  className="p-7 rounded-3xl bg-[#160509] border border-gold/30 flex flex-col justify-between shadow-xl"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-4">
                      <span className="text-[10px] font-mono font-bold tracking-widest text-gold uppercase">
                        {pillar.badge}
                      </span>
                      <div className="p-2 rounded-xl bg-gold/10 border border-gold/25 text-gold">
                        <Icon className="w-4 h-4" />
                      </div>
                    </div>

                    <h3 className="text-xl font-serif-luxury font-bold text-white mb-3">
                      {pillar.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#F5F2EB]/75 leading-relaxed mb-6">
                      {pillar.description}
                    </p>

                    <ul className="space-y-4 border-t border-gold/20 pt-5">
                      {pillar.items.map((item) => (
                        <li key={item.name} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                          <div>
                            <p className="text-xs sm:text-sm font-bold text-white leading-snug">
                              {item.name}
                            </p>
                            <p className="text-[11px] text-[#F5F2EB]/70 leading-relaxed mt-0.5">
                              {item.detail}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Official KD Multimedia Links & Direct Contact Hub */}
        <div className="rounded-3xl bg-gradient-to-br from-[#1B060B] via-[#120407] to-[#20060C] border-2 border-gold/40 p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="text-xs font-mono tracking-[0.22em] text-gold uppercase font-bold block">
                CONNECT DIRECTLY WITH KD MULTIMEDIA
              </span>
              <h2 className="text-2xl sm:text-4xl font-serif-luxury font-bold text-white">
                Ready for Commercial Shoots, Branding, Web Design or Growth?
              </h2>
              <p className="text-sm text-[#F5F2EB]/80 leading-relaxed max-w-2xl">
                Visit the official KD Multimedia website for full commercial reels, agency case studies, and digital growth packages — or follow @kdmultimedia on Instagram for recent car delivery reels, birthday shoots, ads, and design work.
              </p>

              <div className="flex flex-wrap gap-3 pt-2 text-xs font-mono">
                <a
                  href={KD_MULTIMEDIA_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/40 border border-emerald-500/40 text-gold hover:border-emerald-400 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>+91 70165 63129</span>
                </a>
                <a
                  href="mailto:kdmultimedia.co@gmail.com"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-black/40 border border-gold/25 text-gold hover:border-gold transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>kdmultimedia.co@gmail.com</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-3.5">
              <a
                href="https://www.kdmultimedia.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-gold-gradient text-obsidian font-bold text-xs sm:text-sm uppercase tracking-wider hover:brightness-110 transition-all flex items-center justify-between shadow-lg"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Globe className="w-4 h-4" />
                  <span>OPEN KD MULTIMEDIA WEBSITE</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href="https://www.instagram.com/kdmultimedia"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 rounded-2xl bg-[#270810] border border-gold/45 text-gold font-bold text-xs sm:text-sm uppercase tracking-wider hover:bg-gold hover:text-obsidian transition-all flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Instagram className="w-4 h-4" />
                  <span>FOLLOW @KDMULTIMEDIA ON INSTAGRAM</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>

              <a
                href={KD_MULTIMEDIA_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-2xl border border-emerald-500/45 bg-emerald-950/40 text-emerald-300 hover:bg-emerald-600 hover:text-white hover:border-emerald-400 font-mono font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-between"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4" />
                  <span>WHATSAPP MESSAGE (+91 70165 63129)</span>
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

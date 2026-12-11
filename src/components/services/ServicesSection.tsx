import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Film, Video, Smartphone, BookOpen, Crown, ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG, ServiceItem } from '../../config/siteConfig';
import { getAssetUrl } from '../../utils/assetHelper';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const KD_MULTIMEDIA_SERVICE_GROUPS = [
  {
    heading: 'PRODUCTION & EVENT SHOOTS',
    items: [
      'Commercial Video & Ad Film Production',
      'Car & Luxury Vehicle Delivery Shoots',
      'Birthday Parties & Private Event Films',
      'Viral Instagram Reels & Product Shoots',
    ],
  },
  {
    heading: 'EDITING & BRAND DESIGN',
    items: [
      'Pro Video Editing & Color Grading',
      'Photo Editing & Portrait Retouching',
      'Banner, Brochure & Graphic Designing',
      'Motion Graphics, 2D/3D & AI Production',
    ],
  },
  {
    heading: 'DIGITAL MARKETING, WEB & SEO',
    items: [
      'Website Design & App Development',
      'Search Engine Optimization (SEO)',
      'Meta Ads (IG/FB) & Google Advertising',
      'Social Media Management & Brand Growth',
    ],
  },
];

const getServiceIcon = (id: string) => {
  switch (id) {
    case 'wedding-photography':
      return <Camera className="w-5 h-5 text-gold" />;
    case 'wedding-cinematography':
      return <Film className="w-5 h-5 text-gold" />;
    case 'pre-wedding-films':
      return <Video className="w-5 h-5 text-gold" />;
    case 'wedding-reels':
      return <Smartphone className="w-5 h-5 text-gold" />;
    case 'wedding-albums':
      return <BookOpen className="w-5 h-5 text-gold" />;
    case 'complete-coverage':
      return <Crown className="w-5 h-5 text-gold" />;
    default:
      return <Camera className="w-5 h-5 text-gold" />;
  }
};

const navigateToKdMultimedia = () => {
  window.history.pushState({}, '', '/kd-multimedia');
  window.dispatchEvent(new PopStateEvent('popstate'));
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

const KdMultimediaPromoCard: React.FC = () => (
  <motion.div
    key="kd-multimedia-promo"
    onClick={navigateToKdMultimedia}
    role="button"
    tabIndex={0}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        navigateToKdMultimedia();
      }
    }}
    initial={{ opacity: 0, y: 40, scale: 0.97 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: false, margin: "-50px" }}
    transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -5 }}
    className="md:col-span-2 lg:col-span-3 rounded-3xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 group shadow-[0_16px_45px_rgba(0,0,0,0.6)] border-2 border-gold/45 bg-gradient-to-br from-[#130508] via-[#0B0406] to-[#17060A] transition-all duration-300 cursor-pointer text-left"
    data-cursor="VIEW PAGE"
  >
    {/* Left: Authentic Creative Studio Hero Media */}
    <div className="lg:col-span-5 relative min-h-[290px] sm:min-h-[340px] lg:min-h-full overflow-hidden bg-[#090305]">
      <img
        src={getAssetUrl('/assets/kd-multimedia-studio.jpg')}
        alt="KD Multimedia Commercial Cinema Rig, Studio Production & Post-Production"
        className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105 brightness-95 group-hover:brightness-105"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#0B0406] via-[#0B0406]/30 to-transparent opacity-90 pointer-events-none" />

      {/* Top Overlay Badges Bar (Prevents badge overlap on small mobile screens) */}
      <div className="absolute top-4 left-4 right-4 flex flex-wrap items-center justify-between gap-2 z-10">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-2xl bg-[#0B0406]/85 backdrop-blur-md border border-gold/40 shadow-lg">
          <img
            src={getAssetUrl('/assets/kd-multimedia-symbol.png')}
            alt="KD Multimedia Emblem"
            className="h-4 sm:h-5 w-auto object-contain"
            loading="lazy"
            decoding="async"
          />
          <span className="text-[9px] sm:text-[10px] font-mono font-bold tracking-[0.16em] text-gold uppercase whitespace-nowrap">
            KD MULTIMEDIA
          </span>
        </div>

        <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 rounded-full bg-gold text-obsidian text-[9px] sm:text-[10px] font-mono font-extrabold tracking-widest shadow-lg whitespace-nowrap">
          <Sparkles className="w-3 h-3" />
          <span>FULL-SERVICE STUDIO</span>
        </div>
      </div>

      {/* Bottom Media Caption */}
      <div className="hidden lg:block absolute bottom-6 left-6 right-6">
        <p className="text-[10px] font-mono tracking-[0.22em] text-gold/90 uppercase font-bold mb-1">
          COMMERCIAL • EVENTS • DIGITAL AGENCY
        </p>
        <p className="text-xs text-[#F5F2EB]/85 font-medium leading-relaxed">
          Click to view full capabilities, official website &amp; Instagram links
        </p>
      </div>
    </div>

    {/* Right: Editorial Details, Production & Digital Capabilities Grid & CTA */}
    <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
      <div>
        <span className="text-[10px] tracking-[0.2em] font-serif-luxury font-extrabold text-gold uppercase block mb-2">
          CREATIVE PRODUCTION • VIRAL CONTENT • DIGITAL GROWTH
        </span>
        <h3 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#F5F2EB] uppercase mb-3 group-hover:text-gold transition-colors">
          BEYOND WEDDINGS. ENTER KD MULTIMEDIA.
        </h3>
        <p className="text-xs sm:text-sm text-[#F5F2EB]/80 font-medium leading-relaxed mb-6">
          From viral Instagram content and commercial brand films to professional photo and video editing, AI-powered creative production, motion graphics and digital marketing, KD Multimedia transforms creative ideas into impactful visual experiences.
        </p>

        {/* Categorized Services Preview Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-gold/20 pt-5 mb-8">
          {KD_MULTIMEDIA_SERVICE_GROUPS.map((group) => (
            <div key={group.heading} className="space-y-2">
              <span className="text-[10px] font-mono font-extrabold tracking-widest text-gold uppercase block">
                {group.heading}
              </span>
              <ul className="space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="flex items-start gap-1.5 text-[11px] text-[#F5F2EB]/90 font-semibold leading-snug">
                    <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Primary external CTA opening https://www.kdmultimedia.in/ in a new tab + Agency Guide route */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-t border-gold/15">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            navigateToKdMultimedia();
          }}
          className="text-[11px] font-mono text-[#F5F2EB]/80 hover:text-gold transition-colors text-left underline underline-offset-4 decoration-gold/40"
        >
          View Agency Capabilities, Instagram &amp; WhatsApp Guide →
        </button>
        <a
          href="https://www.kdmultimedia.in/"
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className="inline-flex items-center justify-center gap-3 text-xs tracking-widest font-bold py-3.5 px-7 rounded-2xl bg-gold-gradient text-obsidian hover:brightness-110 shadow-[0_6px_24px_rgba(212,175,55,0.25)] transition-all duration-300 group/btn shrink-0"
        >
          <span>EXPLORE KD MULTIMEDIA</span>
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
        </a>
      </div>
    </div>
  </motion.div>
);

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const [activeModalService, setActiveModalService] = useState<ServiceItem | null>(null);

  const handleCardClick = (service: ServiceItem) => {
    setActiveModalService(service);
  };

  return (
    <section id="services" className="relative py-28 sm:py-36 bg-[#3B0811] border-t border-gold/20 overflow-hidden text-[#F5F2EB]">
      {/* Service Detail Modal */}
      <ServiceDetailModal
        service={activeModalService}
        onClose={() => setActiveModalService(null)}
        onBookService={onSelectService}
      />
      {/* Ambient background glows */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-gold/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs tracking-[0.3em] font-serif-luxury font-extrabold text-gold uppercase block mb-3">
            BESPOKE OFFERINGS
          </span>
          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold text-[#F5F2EB] uppercase mb-6">
            OUR <span className="text-gold-gradient italic font-normal">SIGNATURE</span> SERVICES
          </h2>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mb-6" />
          <p className="text-sm sm:text-base text-[#F5F2EB]/80 font-semibold leading-relaxed">
            Every celebration demands a unique visual language. We combine editorial still frames, high-end 4K cinema production, bespoke wedding film editing, and handcrafted heirlooms into one continuous legacy.
          </p>
        </div>

        {/* Services Cards Grid: 6 KD Creation Wedding Cards (2 full rows of 3) + KD Multimedia Card at the End */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SITE_CONFIG.services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: false, margin: "-50px" }}
              transition={{ duration: 0.5, delay: (index % 3) * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -7, scale: 1.015 }}
              className="liquid-glass-card rounded-3xl overflow-hidden flex flex-col group shadow-xl transition-all duration-300"
              data-cursor="VIEW"
            >
              {/* Image Preview with Hover Zoom & Crossfade */}
              <div className="relative h-72 sm:h-80 overflow-hidden bg-[#2B050B]">
                <img
                  src={getAssetUrl(service.image)}
                  alt={`KD Creation ${service.title} - Luxury Wedding Photography & Cinematography Ahmedabad Gujarat`}
                  className="w-full h-full object-cover object-[center_15%] transition-all duration-700 group-hover:scale-105 brightness-95 group-hover:brightness-100"
                  loading="lazy"
                  decoding="async"
                />
                {service.images && service.images.length > 1 && (
                  <img
                    src={getAssetUrl(service.images[1])}
                    alt={`KD Creation ${service.title} Gujarat Royal Wedding Portfolio`}
                    className="absolute inset-0 w-full h-full object-cover object-[center_15%] transition-all duration-700 opacity-0 group-hover:opacity-100 group-hover:scale-105 brightness-95 group-hover:brightness-100"
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B0811] via-[#3B0811]/30 to-transparent opacity-85 pointer-events-none" />
                
                {/* Floating Service Icon Badge */}
                <div className="absolute top-4 left-4 liquid-glass-pill p-2.5 rounded-2xl shadow-lg">
                  {getServiceIcon(service.id)}
                </div>
              </div>

              {/* Card Body Content */}
              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] tracking-[0.2em] font-serif-luxury font-extrabold text-gold uppercase block mb-1">
                    {service.subtitle}
                  </span>
                  <h3 className="text-xl font-serif-luxury font-bold text-[#F5F2EB] uppercase mb-3 group-hover:text-gold transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#F5F2EB]/80 font-medium leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Feature Bullets */}
                  <ul className="space-y-2 mb-8 border-t border-gold/20 pt-4">
                    {service.features.map((feat, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2 text-xs text-[#F5F2EB]/90 font-semibold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card CTA Action */}
                <button
                  onClick={() => handleCardClick(service)}
                  className="w-full flex items-center justify-between text-xs tracking-widest font-bold py-3.5 px-5 rounded-2xl shadow-sm transition-all duration-300 group/btn text-gold border border-gold/40 bg-[#2B050B]/60 hover:bg-gold-gradient hover:text-obsidian"
                >
                  <span>EXPLORE {service.title}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                </button>
              </div>
            </motion.div>
          ))}

          {/* KD Multimedia Placed Last in Signature Services */}
          <KdMultimediaPromoCard />
        </div>
      </div>
    </section>
  );
};


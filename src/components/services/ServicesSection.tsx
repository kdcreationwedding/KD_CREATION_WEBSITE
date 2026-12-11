import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Film, Video, Smartphone, BookOpen, Crown, ArrowRight, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react';
import { SITE_CONFIG, ServiceItem } from '../../config/siteConfig';
import { getAssetUrl } from '../../utils/assetHelper';
import { ServiceDetailModal } from './ServiceDetailModal';

interface ServicesSectionProps {
  onSelectService: (serviceName: string) => void;
}

const KD_MULTIMEDIA_SERVICES = [
  'Viral Instagram Reels',
  'Professional Video Editing',
  'Commercial Video Production',
  'Brand Films & Advertisements',
  'Photo Editing & Retouching',
  'Motion Graphics & 2D/3D Animation',
  'AI-Powered Creative Production',
  'YouTube Content & Channel Production',
  'Social Media Management',
  'Meta & Google Advertising',
  'Website & App Development',
  'Digital Marketing & SEO',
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

const KdMultimediaPromoCard: React.FC = () => (
  <motion.div
    key="kd-multimedia-promo"
    initial={{ opacity: 0, y: 40, scale: 0.95 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: false, margin: "-50px" }}
    transition={{ duration: 0.5, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
    whileHover={{ y: -7, scale: 1.015 }}
    className="rounded-3xl overflow-hidden flex flex-col group shadow-[0_14px_40px_rgba(0,0,0,0.55)] border-2 border-gold/45 bg-gradient-to-b from-[#130508] via-[#0B0406] to-[#150609] transition-all duration-300"
    data-cursor="EXPLORE"
  >
    {/* Creative Studio Hero Media */}
    <div className="relative h-72 sm:h-80 overflow-hidden bg-[#090305]">
      <img
        src={getAssetUrl('/assets/kd-multimedia-studio.jpg')}
        alt="KD Multimedia Commercial Cinema Production Rig and Studio"
        className="w-full h-full object-cover object-center transition-all duration-700 group-hover:scale-105 brightness-95 group-hover:brightness-105"
        loading="lazy"
        decoding="async"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0B0406] via-[#0B0406]/35 to-transparent pointer-events-none" />

      {/* Top Left KD Multimedia Emblem Badge */}
      <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0B0406]/85 backdrop-blur-md border border-gold/40 shadow-lg">
        <img
          src={getAssetUrl('/assets/kd-multimedia-symbol.png')}
          alt="KD Multimedia Emblem"
          className="h-5 w-auto object-contain"
          loading="lazy"
          decoding="async"
        />
        <span className="text-[10px] font-mono font-bold tracking-[0.2em] text-gold uppercase">
          KD MULTIMEDIA
        </span>
      </div>

      {/* Top Right Distinct Creative Label */}
      <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gold text-obsidian text-[10px] font-mono font-extrabold tracking-widest shadow-lg">
        <Sparkles className="w-3 h-3" />
        <span>COMMERCIAL STUDIO</span>
      </div>
    </div>

    {/* Editorial Body Content */}
    <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
      <div>
        <span className="text-[10px] tracking-[0.18em] font-serif-luxury font-extrabold text-gold uppercase block mb-1.5">
          CREATIVE PRODUCTION • VIRAL CONTENT • DIGITAL GROWTH
        </span>
        <h3 className="text-xl font-serif-luxury font-bold text-[#F5F2EB] uppercase mb-3 group-hover:text-gold transition-colors">
          BEYOND WEDDINGS? ENTER KD MULTIMEDIA.
        </h3>
        <p className="text-xs sm:text-sm text-[#F5F2EB]/80 font-medium leading-relaxed mb-5">
          From viral Instagram Reels and commercial brand films to professional editing, creative campaigns, AI-powered production and digital growth, KD Multimedia transforms creative ideas into impactful digital experiences.
        </p>

        {/* 12 Services Preview Grid */}
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 mb-7 border-t border-gold/20 pt-4">
          {KD_MULTIMEDIA_SERVICES.map((item) => (
            <li key={item} className="flex items-start gap-1.5 text-[11px] text-[#F5F2EB]/90 font-semibold leading-snug">
              <CheckCircle2 className="w-3.5 h-3.5 text-gold flex-shrink-0 mt-0.5" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* External CTA opening https://www.kdmultimedia.in/ in a new tab */}
      <a
        href="https://www.kdmultimedia.in/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-between text-xs tracking-widest font-bold py-3.5 px-5 rounded-2xl bg-gold-gradient text-obsidian hover:brightness-110 shadow-[0_6px_24px_rgba(212,175,55,0.25)] transition-all duration-300 group/btn"
      >
        <span>EXPLORE KD MULTIMEDIA</span>
        <ArrowUpRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      </a>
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

        {/* Services Cards Grid (6 KD Creation Wedding Cards + KD Multimedia Promo Card at Position #3) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SITE_CONFIG.services.map((service, index) => {
            const cardEl = (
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
            );

            // Insert the KD Multimedia promotional card in position #3 (right after index 1)
            if (index === 1) {
              return (
                <React.Fragment key={service.id}>
                  {cardEl}
                  <KdMultimediaPromoCard />
                </React.Fragment>
              );
            }

            return cardEl;
          })}
        </div>
      </div>
    </section>
  );
};


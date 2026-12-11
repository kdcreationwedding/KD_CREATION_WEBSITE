import React, { useState } from 'react';
import { Instagram, Youtube, MessageCircle, ArrowUp, Mail, Phone, PhoneCall, Check, Lock, MapPin, Star } from 'lucide-react';
import { SITE_CONFIG } from '../../config/siteConfig';
import { trackWhatsAppClick, trackPhoneClick, trackEmailClick } from '../../utils/analytics';

interface FooterProps {
  onOpenAdminPortal?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenAdminPortal }) => {
  const [copied, setCopied] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${SITE_CONFIG.brand.email}&su=${encodeURIComponent('Wedding Photography & Film Enquiry - KD CREATION')}`;
  const whatsappUrl = `https://wa.me/${SITE_CONFIG.WHATSAPP.number}?text=${encodeURIComponent(SITE_CONFIG.WHATSAPP.defaultGreeting)}`;
  const phoneCallUrl = `tel:${SITE_CONFIG.brand.phone.replace(/\s+/g, '')}`;

  const handleCopyEmail = (e: React.MouseEvent) => {
    e.preventDefault();
    navigator.clipboard.writeText(SITE_CONFIG.brand.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    trackEmailClick('footer_gmail');
    window.open(gmailUrl, '_blank');
  };

  return (
    <footer className="relative bg-[#1C0307] border-t border-gold/30 pt-20 pb-12 overflow-hidden text-[#F5F2EB]">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-gold/25">
          
          {/* Brand Info & Official Logo */}
          <div className="md:col-span-5 space-y-5">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                window.history.pushState({}, '', '/');
                window.dispatchEvent(new PopStateEvent('popstate'));
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-block cursor-pointer py-2"
            >
              <img
                src={SITE_CONFIG.brand.officialLogo}
                alt={SITE_CONFIG.brand.logoAlt}
                className="w-40 sm:w-44 h-auto object-contain block transition-transform duration-300 hover:scale-105"
              />
            </a>

            <p className="text-sm font-serif-luxury italic text-gold font-bold text-lg">
              "{SITE_CONFIG.brand.tagline}"
            </p>

            <p className="text-xs text-[#F5F2EB]/80 font-semibold max-w-sm leading-relaxed">
              KD CREATION creates cinematic wedding films, editorial photography, pre-wedding films and timeless visual stories for couples across India and worldwide.
            </p>

            {/* Subtle Cross-Brand Connection to Sister Commercial Production Agency */}
            <div className="pt-2">
              <div className="inline-flex flex-col gap-1 px-4 py-3 rounded-xl bg-[#2A050B]/85 border border-gold/25 max-w-sm">
                <span className="text-[10px] font-mono tracking-[0.2em] text-gold/90 uppercase font-bold">
                  CREATIVE &amp; COMMERCIAL PRODUCTION
                </span>
                <a
                  href="https://www.kdmultimedia.in/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#F5F2EB] hover:text-gold transition-colors inline-flex items-center gap-1.5"
                >
                  <span>Explore KD Multimedia — https://www.kdmultimedia.in/</span>
                  <span className="text-gold">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs tracking-[0.25em] font-serif-luxury font-extrabold text-gold uppercase">
              SERVICES &amp; LOCATIONS
            </h4>
            <ul className="space-y-2 text-xs font-bold text-[#F5F2EB]/90">
              <li><a href="/wedding-photographer-ahmedabad" className="hover:text-gold transition-colors">Wedding Photographer Ahmedabad</a></li>
              <li><a href="/candid-wedding-photographer-ahmedabad" className="hover:text-gold transition-colors">Candid Photographer Ahmedabad</a></li>
              <li><a href="/wedding-videographer-ahmedabad" className="hover:text-gold transition-colors">Wedding Videography &amp; Cinema</a></li>
              <li><a href="/pre-wedding-photographer-ahmedabad" className="hover:text-gold transition-colors">Pre-Wedding Photography &amp; Films</a></li>
              <li><a href="/destination-wedding-photographer-gujarat" className="hover:text-gold transition-colors">Destination Weddings (Gujarat &amp; India)</a></li>
              <li><a href="/video-editing-services-ahmedabad" className="hover:text-gold transition-colors text-gold">Video Editing, Color Grading &amp; Reels</a></li>
              <li><a href="/video-editing" className="hover:text-gold transition-colors text-gold">Video Editing Portfolio (36+ 4K Edits)</a></li>
              <li><a href="/photo-editing-services-ahmedabad" className="hover:text-gold transition-colors">Photo Editing &amp; Retouching Services</a></li>
              <li><a href="/event-photography-videography" className="hover:text-gold transition-colors">Event, Brand &amp; Delivery Coverage</a></li>
              <li><a href="/luxury-wedding-albums" className="hover:text-gold transition-colors">Luxury Albums &amp; Photobook Design</a></li>
              <li><a href="/bridal-portraits" className="hover:text-gold transition-colors">Bridal Portraits Ahmedabad</a></li>
              <li><a href="/drone-wedding-photography" className="hover:text-gold transition-colors">Drone &amp; Aerial Cinematography</a></li>
              <li><a href="/real-weddings/royal-belvedere-club-wedding-ahmedabad" className="hover:text-gold transition-colors">Belvedere Club Real Wedding Story</a></li>
              <li><a href="/blog/pre-wedding-shoot-locations-gujarat" className="hover:text-gold transition-colors">Top Pre-Wedding Locations Gujarat</a></li>
              <li><a href="/wedding-photography-cost-ahmedabad" className="hover:text-gold transition-colors">Packages &amp; Booking Guide</a></li>
            </ul>
          </div>

          {/* Connect & Direct Interactive Options */}
          <div className="md:col-span-4 space-y-5">
            <h4 className="text-xs tracking-[0.25em] font-serif-luxury font-extrabold text-gold uppercase">
              CONNECT WITH US
            </h4>
            
            {/* Direct Gmail Clickable Action */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-gold uppercase tracking-wider font-extrabold block">
                DIRECT EMAIL (OPEN IN GMAIL)
              </span>
              <a
                href={gmailUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleCopyEmail}
                className="flex items-center justify-between text-xs text-gold font-mono font-bold hover:text-white p-3 rounded-xl bg-[#3B0811] border border-gold/35 hover:border-gold transition-all shadow-md group"
                title="Click to open Gmail directly"
              >
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-gold group-hover:scale-110 transition-transform" />
                  <span>{SITE_CONFIG.brand.email}</span>
                </div>
                {copied ? (
                  <span className="text-[10px] text-emerald-400 flex items-center gap-1">
                    <Check className="w-3 h-3" /> COPIED
                  </span>
                ) : (
                  <span className="text-[10px] text-gold/70 group-hover:text-gold uppercase tracking-widest font-sans font-extrabold">
                    OPEN GMAIL ↗
                  </span>
                )}
              </a>
            </div>

            {/* Mobile Number with 2 INSTANT OPTIONS: WhatsApp & Direct Call */}
            <div className="space-y-2 pt-1">
              <span className="text-[10px] text-gold uppercase tracking-wider font-extrabold block">
                MOBILE NUMBER ({SITE_CONFIG.brand.phone})
              </span>
              
              <div className="p-3 rounded-2xl bg-[#3B0811] border border-gold/35 space-y-2.5 shadow-lg">
                <div className="flex items-center justify-between text-xs font-mono font-bold text-[#F5F2EB]">
                  <span className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-gold" />
                    {SITE_CONFIG.brand.phone}
                  </span>
                  <span className="text-[9px] text-gold uppercase tracking-widest font-bold">
                    SELECT ACTION
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {/* Option 1: WhatsApp Msg */}
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackWhatsAppClick('footer_button')}
                    className="flex items-center justify-center gap-1.5 text-[10px] tracking-widest font-extrabold text-white bg-emerald-700 hover:bg-emerald-600 p-2.5 rounded-xl shadow-md transition-all border border-emerald-500/40"
                  >
                    <MessageCircle className="w-3.5 h-3.5 fill-current" />
                    <span>WHATSAPP MSG</span>
                  </a>

                  {/* Option 2: Direct Call */}
                  <a
                    href={phoneCallUrl}
                    onClick={() => trackPhoneClick('footer_button')}
                    className="flex items-center justify-center gap-1.5 text-[10px] tracking-widest font-extrabold text-obsidian bg-gold-gradient hover:brightness-110 p-2.5 rounded-xl shadow-md transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>DIRECT CALL</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Atelier Studio & Google Business Profile Actions */}
            <div className="p-3.5 rounded-2xl bg-[#3B0811] border border-gold/35 space-y-2.5 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1.5 text-[11px] font-bold text-gold tracking-wide">
                  <MapPin className="w-3.5 h-3.5 text-gold flex-shrink-0" />
                  <span>AHMEDABAD ATELIER</span>
                </span>
                <div className="flex items-center gap-1 text-[10px] text-gold font-bold bg-black/40 px-2.5 py-0.5 rounded-full border border-gold/30">
                  <span>EST. 2018</span>
                </div>
              </div>
              <p className="text-[11px] text-[#F5F2EB]/90 leading-relaxed font-sans">
                {SITE_CONFIG.brand.location}
              </p>
              <div className="grid grid-cols-2 gap-2 pt-0.5">
                <a
                  href={SITE_CONFIG.brand.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 text-[10px] tracking-wider font-extrabold text-gold bg-black/50 hover:bg-gold-gradient hover:text-obsidian p-2 rounded-xl border border-gold/30 transition-all text-center"
                >
                  <MapPin className="w-3 h-3" />
                  <span>GOOGLE MAPS</span>
                </a>
                <a
                  href={SITE_CONFIG.brand.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-1 text-[10px] tracking-wider font-extrabold text-amber-300 bg-black/50 hover:bg-amber-400 hover:text-black p-2 rounded-xl border border-amber-400/30 transition-all text-center"
                >
                  <Star className="w-3 h-3 fill-current" />
                  <span>WRITE REVIEW</span>
                </a>
              </div>
            </div>

            {/* Social Icons Bar */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={SITE_CONFIG.brand.instagramUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/40 bg-[#3B0811] flex items-center justify-center text-gold hover:bg-gold-gradient hover:text-obsidian shadow-sm transition-all"
                aria-label="Instagram Profile @kdcreation.in"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.brand.youtubeUrl}
                target="_blank"
                rel="me noopener noreferrer"
                className="w-10 h-10 rounded-full border border-gold/40 bg-[#3B0811] flex items-center justify-center text-gold hover:bg-gold-gradient hover:text-obsidian shadow-sm transition-all"
                aria-label="YouTube Channel @kdcreationwedding"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('footer_icon')}
                className="w-10 h-10 rounded-full border border-gold/40 bg-[#3B0811] flex items-center justify-center text-gold hover:bg-gold-gradient hover:text-obsidian shadow-sm transition-all"
                aria-label="WhatsApp Direct Chat"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
            </div>

          </div>

        </div>

        {/* Regional Location Coverage Bar & Copyright */}
        <div className="pt-8 border-t border-gold/15 flex flex-col items-center gap-4 text-center">
          <p className="text-[10px] sm:text-xs text-gold/80 font-mono uppercase tracking-wider">
            PRIMARY LOCATIONS: AHMEDABAD • GANDHINAGAR • VADODARA • SURAT • RAJKOT • ANAND • NADIAD • UDAIPUR • JAIPUR • GOA • MUMBAI
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-4 text-[11px] tracking-widest text-[#F5F2EB]/70 font-bold">
            <div>
              © 2018–2026 KD CREATION. ALL RIGHTS RESERVED. LUXURY WEDDING PHOTOGRAPHY & 4K CINEMATOGRAPHY.
            </div>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-gold hover:text-white transition-colors"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};

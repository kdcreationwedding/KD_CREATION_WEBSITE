import React, { useEffect } from 'react';
import { ArrowRight, Film, Video, Phone, Play, Sparkles } from 'lucide-react';
import { applyPageSeo } from '../utils/seoHead';
import { trackWhatsAppClick } from '../utils/analytics';

interface PageProps {
  onBackToHome: () => void;
  onOpenBooking: () => void;
}

export const WeddingVideographerAhmedabad: React.FC<PageProps> = ({ onBackToHome, onOpenBooking }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return applyPageSeo({
      title: 'Wedding Videographer & Cinematic Films Ahmedabad | KD Creation',
      description:
        'Book 4K wedding videography, candid wedding films, aerial drone cinematography, and multi-cam live audio coverage in Ahmedabad, Gujarat & India with KD Creation.',
      canonicalPath: '/wedding-videographer-ahmedabad',
      keywords:
        'Wedding Videographer Ahmedabad, Wedding Videography Ahmedabad, Wedding Filmmaker Ahmedabad, Cinematic Wedding Video Ahmedabad, Wedding Films Gujarat, KD Creation',
      ogImage: '/assets/dhaval-sangeeta-outer-cover.jpg',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Wedding Videographer Ahmedabad', path: '/wedding-videographer-ahmedabad' },
      ],
      schemaId: 'schema-wedding-videographer',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Wedding Videography & 4K Cinematic Wedding Films',
        serviceType: 'Wedding Videography and Cinematography',
        provider: {
          '@type': 'LocalBusiness',
          name: 'KD Creation Photography',
          url: 'https://www.kdcreations.in/',
          telephone: '+91-9033032922',
        },
        areaServed: ['Ahmedabad', 'Gujarat', 'India'],
        description:
          '4K wedding cinematography, teasers, highlight reels, multi-cam audio mixing, and DGCA drone coverage by KD Creation in Ahmedabad and across India.',
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#33060D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-gold mb-8">
          <button onClick={onBackToHome} className="hover:underline">Home</button>
          <span>/</span>
          <span className="text-white">Wedding Videographer Ahmedabad</span>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-mono font-bold uppercase tracking-widest inline-block mb-4">
              4K Wedding Cinema & Filmmaking
            </span>
            <h1 className="text-4xl sm:text-6xl font-serif-luxury font-bold leading-tight mb-6">
              Wedding Videographer & <span className="text-gold-gradient italic font-normal">Filmmaker in Ahmedabad</span>
            </h1>
            <p className="text-base sm:text-lg text-[#F5F2EB]/80 leading-relaxed mb-8">
              Experience 4K cinematic wedding films crafted in-house by Co-Founders Harshad Chavda and Aniket Vaghela. KD Creation produces emotional wedding teasers, highlight films, aerial drone coverage, and synchronized multi-cam live audio across Ahmedabad, Gujarat, and destination venues.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-xl bg-gold-gradient text-obsidian font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all flex items-center gap-3 shadow-xl"
              >
                <span>Book Cinematic Videography</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/919033032922?text=Hi%20KD%20Creation,%20I%20am%20looking%20for%20wedding%20videography%20and%20cinematic%20films."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('wedding_videographer_page')}
                className="px-8 py-4 rounded-xl bg-[#4A0E17] border border-gold/40 text-gold font-bold text-sm uppercase tracking-wider hover:bg-gold hover:text-obsidian transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp Director</span>
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-gold/40 shadow-2xl">
            <img
              src="/assets/dhaval-sangeeta-outer-cover.jpg"
              alt="4K Cinematic Wedding Videographer Ahmedabad - KD Creation"
              className="w-full h-[450px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#33060D] via-transparent to-transparent" />
          </div>
        </div>

        {/* Features Grid */}
        <div className="bg-[#3B0811] border border-gold/30 rounded-2xl p-8 sm:p-12 mb-16">
          <h2 className="text-2xl sm:text-4xl font-serif-luxury font-bold text-gold mb-8 text-center uppercase">
            Our 4K Cinema Production Standard
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-[#240409] border border-gold/20">
              <Film className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Cinema Prime Lenses</h3>
              <p className="text-xs text-[#F5F2EB]/70 leading-relaxed">
                Color-graded footage using cinema glass for rich depth of field, halation control, and natural skin tones.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#240409] border border-gold/20">
              <Video className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Aerial Drone Shots</h3>
              <p className="text-xs text-[#F5F2EB]/70 leading-relaxed">
                4K aerial drone cinematography capturing grand Baraat entries, heritage courtyards, and open lawn fireworks.
              </p>
            </div>
            <div className="p-6 rounded-xl bg-[#240409] border border-gold/20">
              <Play className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Multi-Cam Audio & Editing</h3>
              <p className="text-xs text-[#F5F2EB]/70 leading-relaxed">
                Clean live audio capture during Phera vows, speeches, and Sangeet performances, finished in our in-house DaVinci Resolve suite.
              </p>
            </div>
          </div>
        </div>

        {/* Related Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a href="/video-editing" className="p-5 rounded-xl bg-[#240409] border border-gold/25 hover:border-gold transition-colors">
            <span className="text-xs font-mono text-gold uppercase flex items-center gap-1.5 mb-1"><Sparkles className="w-3.5 h-3.5" /> Portfolio</span>
            <p className="text-sm font-serif-luxury text-white">Watch 36+ Real 4K Edits</p>
          </a>
          <a href="/video-editing-services-ahmedabad" className="p-5 rounded-xl bg-[#240409] border border-gold/25 hover:border-gold transition-colors">
            <span className="text-xs font-mono text-gold uppercase block mb-1">Post-Production</span>
            <p className="text-sm font-serif-luxury text-white">Video Editing & Color Grading</p>
          </a>
          <a href="/wedding-photographer-ahmedabad" className="p-5 rounded-xl bg-[#240409] border border-gold/25 hover:border-gold transition-colors">
            <span className="text-xs font-mono text-gold uppercase block mb-1">Photography</span>
            <p className="text-sm font-serif-luxury text-white">Wedding Photographer Ahmedabad</p>
          </a>
          <a href="/drone-wedding-photography" className="p-5 rounded-xl bg-[#240409] border border-gold/25 hover:border-gold transition-colors">
            <span className="text-xs font-mono text-gold uppercase block mb-1">Aerial Unit</span>
            <p className="text-sm font-serif-luxury text-white">Drone Wedding Coverage</p>
          </a>
        </div>

      </div>
    </div>
  );
};


import React, { useEffect } from 'react';
import { ArrowRight, MapPin, Calendar, Camera, Phone, Award, ShieldCheck } from 'lucide-react';
import { applyPageSeo } from '../utils/seoHead';

interface PageProps {
  onBackToHome: () => void;
  onOpenBooking: () => void;
}

export const WeddingPhotographerAhmedabad: React.FC<PageProps> = ({ onBackToHome, onOpenBooking }) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return applyPageSeo({
      title: 'Best Wedding Photographer in Ahmedabad | KD Creation Photography',
      description: 'Looking for a trusted wedding photographer in Ahmedabad? KD Creation Photography captures luxury Gujarati weddings, candid bridal portraits, and editorial storytelling across Bapunagar, Satellite, Bodakdev, SG Highway, and Gujarat.',
      canonicalPath: '/wedding-photographer-ahmedabad',
      keywords: 'Wedding Photographer Ahmedabad, Best Wedding Photographer in Ahmedabad, Luxury Wedding Photography Ahmedabad, Candid & Traditional Wedding Photography Gujarat, KD Creation Photography',
      ogImage: '/assets/service-wedding-photography.jpg',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Wedding Photographer Ahmedabad', path: '/wedding-photographer-ahmedabad' }
      ],
      schemaId: 'schema-wedding-photographer-ahmedabad',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'Luxury & Candid Wedding Photography in Ahmedabad',
        serviceType: 'Wedding Photography',
        provider: {
          '@type': ['LocalBusiness', 'ProfessionalService'],
          name: 'KD Creation Photography',
          url: 'https://www.kdcreations.in/'
        },
        areaServed: ['Ahmedabad', 'Gandhinagar', 'Vadodara', 'Surat', 'Rajkot', 'Gujarat', 'India']
      }
    });
  }, []);

  const ahmedabadAreas = [
    'Bapunagar', 'Nikol', 'Naroda', 'Vastral', 'Odhav', 'Maninagar',
    'Satellite', 'Bodakdev', 'Bopal', 'Prahlad Nagar', 'SG Highway', 'Sindhu Bhavan Road'
  ];

  return (
    <div className="min-h-screen bg-[#33060D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-12">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-2 text-xs font-mono text-gold mb-8">
          <button onClick={onBackToHome} className="hover:underline">Home</button>
          <span>/</span>
          <span className="text-white">Wedding Photographer Ahmedabad</span>
        </div>

        {/* Hero Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <span className="px-4 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-mono font-bold uppercase tracking-widest inline-block mb-4">
              Premier Wedding Photography Studio in Ahmedabad
            </span>
            <h1 className="text-4xl sm:text-6xl font-serif-luxury font-bold leading-tight mb-6">
              Wedding Photographer in <span className="text-gold-gradient italic font-normal">Ahmedabad</span>
            </h1>
            <p className="text-base sm:text-lg text-[#F5F2EB]/80 leading-relaxed mb-8">
              KD Creation Photography (founded in 2018 by Mahesh Parmar, Harshad Chavda, and Aniket Vaghela) is an Ahmedabad-based studio specializing in editorial candid frames, traditional rituals, fine-art bridal portraits, and multi-day luxury wedding documentation across Ahmedabad, Gujarat, and Pan-India destinations.
            </p>
            <div className="flex flex-wrap gap-4">
              <button
                onClick={onOpenBooking}
                className="px-8 py-4 rounded-xl bg-gold-gradient text-obsidian font-bold text-sm uppercase tracking-wider hover:brightness-110 transition-all flex items-center gap-3 shadow-xl"
              >
                <span>Check Date Availability</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href="https://wa.me/919033032922?text=Hi%20KD%20Creation,%20I%20am%20looking%20for%20wedding%20photography%20in%20Ahmedabad."
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 rounded-xl bg-[#4A0E17] border border-gold/40 text-gold font-bold text-sm uppercase tracking-wider hover:bg-gold hover:text-obsidian transition-all flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>WhatsApp Creative Director</span>
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl overflow-hidden border border-gold/40 shadow-2xl">
            <img
              src="/assets/service-wedding-photography.jpg"
              alt="Wedding Photographer in Ahmedabad - KD Creation Photography"
              className="w-full h-[450px] object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#33060D] via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-black/80 border border-gold/30 backdrop-blur-md flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-gold uppercase tracking-wider">Featured Wedding Venue</p>
                <p className="text-sm font-serif-luxury font-semibold text-white">The Belvedere Golf &amp; Country Club, Ahmedabad</p>
              </div>
              <a href="/real-weddings/royal-belvedere-club-wedding-ahmedabad" className="text-gold text-xs font-bold hover:underline">
                View Story →
              </a>
            </div>
          </div>
        </div>

        {/* Why Choose KD Creation Section */}
        <div className="bg-[#3B0811] border border-gold/30 rounded-2xl p-8 sm:p-12 mb-20">
          <h2 className="text-2xl sm:text-4xl font-serif-luxury font-bold text-gold mb-8 text-center uppercase">
            How KD Creation Captures Weddings in Ahmedabad
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6 rounded-xl bg-[#240409] border border-gold/20">
              <Camera className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Candid &amp; Traditional Mastery</h3>
              <p className="text-xs text-[#F5F2EB]/70 leading-relaxed">
                From unscripted Pithi laughter and Haldi tears to traditional Hast Melap and Varmala ceremonies, our photographers capture every ritual cleanly without interrupting the natural flow.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#240409] border border-gold/20">
              <Award className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Since 2018 • Ahmedabad Atelier</h3>
              <p className="text-xs text-[#F5F2EB]/70 leading-relaxed">
                Headquartered in Bapunagar, Ahmedabad with an in-house photography, cinematography, and post-production suite covering Gujarati, Marwari, Jain, and NRI weddings across Gujarat.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#240409] border border-gold/20">
              <ShieldCheck className="w-8 h-8 text-gold mb-4" />
              <h3 className="text-lg font-bold text-white mb-2">Magazine Retouching &amp; Heirloom Albums</h3>
              <p className="text-xs text-[#F5F2EB]/70 leading-relaxed">
                Every gallery undergoes skin-true color calibration, followed by private digital delivery and optional handcrafted genuine leather flush-mount photobooks.
              </p>
            </div>
          </div>
        </div>

        {/* Service Areas Across Ahmedabad */}
        <div className="bg-[#240409] border border-gold/25 rounded-2xl p-8 mb-20">
          <h2 className="text-xl sm:text-2xl font-serif-luxury font-bold text-gold mb-3 flex items-center gap-2">
            <MapPin className="w-5 h-5" />
            <span>Serving Every Neighborhood &amp; Venue Across Ahmedabad</span>
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F2EB]/75 mb-5 leading-relaxed">
            Our teams cover club lawns, party plots, heritage havelis, and luxury five-star hotels throughout East &amp; West Ahmedabad as well as Gandhinagar and Sanand:
          </p>
          <div className="flex flex-wrap gap-2 mb-6">
            {ahmedabadAreas.map((area) => (
              <span key={area} className="px-3 py-1 rounded-full bg-[#3B0811] border border-gold/30 text-xs text-[#F5F2EB]/90 font-semibold">
                {area}
              </span>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-bold text-gold">
            <a href="/venues/taj-skyline-ahmedabad-wedding" className="hover:underline">Taj Skyline Ahmedabad →</a>
            <a href="/venues/belvedere-golf-country-club-wedding" className="hover:underline">Belvedere Club Shantigram →</a>
            <a href="/venues/glade-one-ahmedabad-wedding" className="hover:underline">Glade One Sanand →</a>
            <a href="/venues/gulmohar-greens-wedding" className="hover:underline">Gulmohar Greens →</a>
          </div>
        </div>

        {/* Frequently Asked Questions */}
        <div className="mb-20">
          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-gold mb-8 text-center uppercase">
            Frequently Asked Questions — Wedding Photography Ahmedabad
          </h2>

          <div className="space-y-4 max-w-4xl mx-auto">
            <div className="p-6 rounded-xl bg-[#3B0811] border border-gold/30">
              <h3 className="font-bold text-white text-base mb-2">How are wedding photography commissions quoted in Ahmedabad?</h3>
              <p className="text-xs text-[#F5F2EB]/80 leading-relaxed">
                Every wedding has unique event functions, guest scale, and deliverables. KD Creation prepares bespoke photography and cinematography proposals tailored to your specific itinerary after a short consultation. <a href="/wedding-photography-cost-ahmedabad" className="text-gold underline">Explore commission details →</a>
              </p>
            </div>

            <div className="p-6 rounded-xl bg-[#3B0811] border border-gold/30">
              <h3 className="font-bold text-white text-base mb-2">How early should we book our wedding dates?</h3>
              <p className="text-xs text-[#F5F2EB]/80 leading-relaxed">
                We recommend booking 4 to 8 months in advance during peak Gujarati wedding seasons (November through March) to confirm crew availability.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

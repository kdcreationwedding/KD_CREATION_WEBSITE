import React, { useEffect } from 'react';
import { ArrowLeft, ArrowRight, Film, Sparkles, Phone, MessageCircle } from 'lucide-react';
import { VideoEditingPortfolio } from '../components/portfolio/VideoEditingPortfolio';
import { VIDEO_EDITING_PROJECTS } from '../config/videoEditingData';
import { applyPageSeo } from '../utils/seoHead';
import { trackWhatsAppClick, trackPhoneClick } from '../utils/analytics';

interface VideoEditingPortfolioPageProps {
  onBackToHome: () => void;
  onPlayVideo: (url: string, title: string) => void;
  onOpenBooking: (serviceName?: string) => void;
}

export const VideoEditingPortfolioPage: React.FC<VideoEditingPortfolioPageProps> = ({
  onBackToHome,
  onPlayVideo,
  onOpenBooking,
}) => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Inject VideoObject ItemList Schema for real R2 4K edits so Google Video Search indexes real assets
    const featuredVideos = VIDEO_EDITING_PROJECTS.slice(0, 12).map((proj, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'VideoObject',
        name: `${proj.title} — KD Creation Post-Production`,
        description: proj.description,
        thumbnailUrl: [`https://www.kdcreations.in${proj.thumbnail.startsWith('/') ? proj.thumbnail : `/${proj.thumbnail}`}`],
        uploadDate: '2026-10-06T18:00:00+05:30',
        contentUrl: proj.videoUrl,
        publisher: {
          '@type': 'Organization',
          name: 'KD Creation Photography',
          url: 'https://www.kdcreations.in/',
        },
      },
    }));

    return applyPageSeo({
      title: 'Wedding Film & 4K Showcase Archive | KD Creation Studio',
      description:
        'Explore KD Creation Photography’s curated 4K film and post-production showcase: wedding highlights, teasers, pre-wedding songs, bridal portraits, and motion edits.',
      canonicalPath: '/video-editing',
      keywords:
        'KD Creation 4K Wedding Film Portfolio, Wedding Highlight Samples, Wedding Teaser Films Ahmedabad, Pre-Wedding Film Portfolio Gujarat',
      ogImage: '/assets/video-thumbnails/Highlight/Garba_Highlight.jpg',
      breadcrumbs: [
        { name: 'Home', path: '/' },
        { name: 'Wedding Films & Cinema', path: '/wedding-videographer-ahmedabad' },
        { name: '4K Film Showcase', path: '/video-editing' },
      ],
      schemaId: 'schema-video-editing-portfolio',
      schema: {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'KD Creation 4K Film & Edit Showcase Archive',
        numberOfItems: VIDEO_EDITING_PROJECTS.length,
        itemListElement: featuredVideos,
      },
    });
  }, []);

  return (
    <div className="min-h-screen bg-[#33060D] text-[#F5F2EB] pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-gold mb-6">
          <button
            onClick={onBackToHome}
            className="hover:underline flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-gold" />
            <span>Back to Home</span>
          </button>
          <span className="text-gold/40">/</span>
          <a href="/wedding-videographer-ahmedabad" className="hover:underline text-gold/80">
            Wedding Cinematography
          </a>
          <span className="text-gold/40">/</span>
          <span className="text-[#F5F2EB]/90">Portfolio ({VIDEO_EDITING_PROJECTS.length} Films &amp; Edits)</span>
        </nav>

        {/* Dedicated Page Luxury Hero Banner */}
        <div className="relative rounded-3xl bg-gradient-to-r from-[#240409] via-[#3B0811] to-[#240409] border border-gold/30 p-8 sm:p-12 mb-12 shadow-2xl overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold/15 border border-gold/40 text-gold text-xs font-mono font-bold uppercase tracking-widest mb-4">
              <Film className="w-3.5 h-3.5 text-gold" />
              <span>4K CINEMA &amp; SHOWCASE ARCHIVE • {VIDEO_EDITING_PROJECTS.length} MASTER EDITS</span>
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif-luxury font-bold text-[#F5F2EB] leading-tight mb-4">
              4K Film &amp; Edit <span className="text-gold-gradient italic font-normal">Portfolio</span>
            </h1>

            <p className="text-sm sm:text-base text-[#F5F2EB]/80 leading-relaxed mb-6 max-w-2xl">
              Explore our organized folder-wise 4K showcase featuring wedding highlights, pre-wedding films, teasers, bridal portraits, and motion cuts crafted under Aniket Vaghela. For standalone commercial editing, brand reels, and corporate campaigns, visit partner agency KD Multimedia.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => onOpenBooking('Wedding Cinematography & Film Package')}
                className="px-6 py-3 rounded-full bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest hover:brightness-110 active:scale-95 transition-all shadow-lg shadow-gold/20 flex items-center gap-2"
              >
                <span>Inquire For Wedding Films</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <a
                href="https://wa.me/919033032922?text=Hello%20KD%20Creation%2C%20I%20would%20like%20to%20inquire%20about%20wedding%20cinematography%20and%204K%20film%20packages."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick('video_editing_portfolio')}
                className="px-5 py-3 rounded-full bg-[#4A0E17]/80 border border-gold/40 text-gold font-bold text-xs uppercase tracking-widest hover:bg-gold hover:text-obsidian transition-all flex items-center gap-2"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp Wedding Desk</span>
              </a>

              <a
                href="https://www.kdmultimedia.in/services/professional-video-editing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-black/40 border border-gold/30 text-gold font-bold text-xs uppercase tracking-widest hover:border-gold transition-all flex items-center gap-2"
              >
                <span>Commercial Editing (KD Multimedia) ↗</span>
              </a>
            </div>
          </div>
        </div>

        {/* The Full Folder-Wise Video Editing Portfolio */}
        <VideoEditingPortfolio
          onPlayVideo={onPlayVideo}
          onInquire={(service) => onOpenBooking(service || 'Video Editing Suite')}
        />

        {/* Bottom Booking Banner */}
        <div className="mt-16 p-8 sm:p-10 rounded-3xl bg-gradient-to-r from-[#240409] via-[#3B0811] to-[#240409] border border-gold/40 text-center relative overflow-hidden shadow-2xl">
          <Sparkles className="w-8 h-8 text-gold mx-auto mb-3" />
          <h2 className="text-2xl sm:text-3xl font-serif-luxury font-bold text-[#F5F2EB] mb-2">
            Have RAW Footage From Your Wedding Or Event?
          </h2>
          <p className="text-xs sm:text-sm text-[#F5F2EB]/70 max-w-xl mx-auto mb-6">
            We turn your raw multi-camera footage into a cinematic film with DCI-P3 color grading, dialogue audio cleanup, and synchronized music scoring — serving Ahmedabad, Gujarat, and remote clients across India.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={() => onOpenBooking('RAW Footage Editing Commission')}
              className="px-8 py-3.5 rounded-full bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-lg shadow-gold/25 transition-all"
            >
              Get Custom Editing Quote
            </button>
            <a
              href="tel:+919033032922"
              onClick={() => trackPhoneClick('video_editing_portfolio')}
              className="px-6 py-3.5 rounded-full bg-[#4A0E17] border border-gold/40 text-gold font-bold text-xs uppercase tracking-widest hover:bg-gold hover:text-obsidian transition-all flex items-center gap-2"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call +91 90330 32922</span>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

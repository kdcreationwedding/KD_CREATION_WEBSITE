import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, Sparkles, MapPin, Award, CheckCircle2 } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-brand',
    category: 'BRAND & STUDIO IDENTITY',
    question: 'Who is KD Creation Photography and what services do you provide in Ahmedabad?',
    answer: 'KD Creation Photography (also widely known as KD Creation and KD Creations) is Ahmedabad’s specialist luxury wedding photography and 4K wedding cinematography studio based in Bapunagar, Ahmedabad, Gujarat. Founded by Mahesh Parmar, Harshad Chavda, and Aniket Vaghela, our studio focuses exclusively on Candid & Traditional Wedding Photography, 4K Anamorphic Wedding Cinematography, Pre-Wedding Concept Shoots, Destination Weddings, Wedding Reels, and Bespoke Heirloom Album Designing.'
  },
  {
    id: 'faq-disambiguation',
    category: 'BRAND & STUDIO IDENTITY',
    question: 'How is KD Creation Photography distinguished from other businesses named KD Creation in Ahmedabad?',
    answer: 'KD Creation Photography (official website: https://www.kdcreations.in/) is an exclusive luxury wedding photography and cinematography atelier based in Bapunagar, Ahmedabad. We are completely independent from industrial packaging, box manufacturing, textile, or clothing firms sharing similar brand initials in Ahmedabad, and distinct from our sister commercial agency KD Multimedia (https://www.kdmultimedia.in/).'
  },
  {
    id: 'faq-1',
    category: 'AHMEDABAD & GUJARAT COVERAGE',
    question: 'What makes KD Creation stand out for luxury wedding photography in Ahmedabad?',
    answer: 'Established in 2018 in Bapunagar, Ahmedabad by Mahesh Parmar, Harshad Chavda, and Aniket Vaghela, KD Creation Photography blends 4K cinema camera direction, genuine candid storytelling, fine-art bridal portraiture, and in-house wedding post-production across Ahmedabad, Gujarat, and Pan-India destinations.'
  },
  {
    id: 'faq-services',
    category: 'BRAND SEPARATION & POST-PRODUCTION',
    question: 'Does KD Creation offer standalone commercial video editing, brand shoots, or viral reel production?',
    answer: 'KD Creation handles wedding-specific editing and color grading as an integral part of our wedding photography and cinematography deliverables. For all standalone video editing, photo retouching, viral Instagram reels, commercial brand shoots, corporate events, website design, and digital marketing, our sister agency KD Multimedia (https://www.kdmultimedia.in/) serves clients across Ahmedabad, Gujarat, and India.'
  },
  {
    id: 'faq-2',
    category: 'PRICING & PACKAGES',
    question: 'How are wedding photography and 4K cinematography packages priced at KD Creation?',
    answer: 'All commissions are custom-quoted based on your wedding dates, number of event functions, venue location, crew size, and album/film deliverables. Request a tailored proposal directly via WhatsApp (+91 90330 32922) or our inquiry form.'
  },
  {
    id: 'faq-3',
    category: 'DESTINATION WEDDINGS',
    question: 'Do you cover destination weddings outside Ahmedabad in Udaipur, Goa, or across India?',
    answer: 'Yes. KD Creation travels with dedicated wedding photography and cinematography crews across Gujarat (Gandhinagar, Vadodara, Surat, Rajkot) as well as Udaipur, Jaipur, Goa, Mumbai, Delhi, and destination venues across India.'
  },
  {
    id: 'faq-4',
    category: 'DELIVERY TIMELINES',
    question: 'How quickly do we receive our wedding photos, 4K cinema films, and reels?',
    answer: 'We deliver express 48-hour rush wedding social teasers/reels, private online gallery delivery for color-graded candid photos, and custom master 4K wedding films alongside handcrafted heirloom albums as scheduled in your commission brief.'
  },
  {
    id: 'faq-6',
    category: 'BOOKING & AVAILABILITY',
    question: 'How far in advance should we book KD Creation Photography for wedding dates?',
    answer: 'We recommend reserving your dates 4 to 8 months in advance for peak Gujarati wedding muhurat dates (November to March) to secure availability for your wedding photography and 4K cinema film team.'
  }
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleFaq = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  // Structured Data for Google Search Engine FAQ Snippets
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': FAQS.map(faq => ({
      '@type': 'Question',
      'name': faq.question,
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': faq.answer
      }
    }))
  };

  return (
    <section id="faq" className="relative py-28 sm:py-36 bg-[#2B050B] border-t border-gold/20 text-[#F5F2EB] overflow-hidden">
      {/* Dynamic Schema Injection for Google FAQ Rich Snippets */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Ambient background glow */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 sm:px-10 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-serif-luxury font-bold tracking-widest uppercase mb-4 shadow-md">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>EXPERT WEDDING INSIGHTS</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-serif-luxury font-bold uppercase text-[#F5F2EB] mb-6">
            FREQUENTLY ASKED <span className="text-gold-gradient italic font-normal">QUESTIONS</span>
          </h2>
          <div className="w-16 h-[1.5px] bg-gold mx-auto mb-6" />
          <p className="text-sm sm:text-base text-[#F5F2EB]/80 font-semibold leading-relaxed">
            Everything you need to know about hiring Ahmedabad’s premier luxury wedding photography & 4K cinematography team.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-4">
          {FAQS.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className="rounded-2xl border border-gold/30 bg-[#3B0811]/90 overflow-hidden shadow-lg transition-all duration-300 hover:border-gold/60"
              >
                <button
                  onClick={() => toggleFaq(faq.id)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none group"
                >
                  <div className="space-y-1">
                    <span className="text-[9px] tracking-[0.2em] font-mono text-gold font-bold uppercase block">
                      {faq.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-serif-luxury font-bold text-[#F5F2EB] group-hover:text-gold transition-colors">
                      {faq.question}
                    </h3>
                  </div>
                  <div className={`p-2 rounded-full border border-gold/30 text-gold transition-transform duration-300 flex-shrink-0 ${isOpen ? 'rotate-180 bg-gold/20' : 'bg-gold/5'}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <div className="px-6 pb-6 pt-2 border-t border-gold/15 text-xs sm:text-sm text-[#F5F2EB]/85 font-medium leading-relaxed">
                        <p>{faq.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Geographic Coverage Footer SEO Bar */}
        <div className="mt-16 p-6 rounded-2xl border border-gold/30 bg-[#1C0307] text-center space-y-3">
          <div className="flex items-center justify-center gap-2 text-gold text-xs font-serif-luxury font-bold uppercase">
            <MapPin className="w-4 h-4" />
            <span>PRIMARY SERVICE LOCATIONS ACROSS GUJARAT & INDIA</span>
          </div>
          <p className="text-xs text-[#F5F2EB]/70 font-semibold leading-relaxed max-w-4xl mx-auto">
            <strong>Ahmedabad</strong> • <strong>Gandhinagar</strong> • <strong>Vadodara</strong> • <strong>Surat</strong> • <strong>Rajkot</strong> • <strong>Anand</strong> • <strong>Nadiad</strong> • <strong>Udaipur</strong> • <strong>Jaipur</strong> • <strong>Goa</strong> • <strong>Mumbai</strong> • <strong>International Destinations</strong>
          </p>
        </div>
      </div>
    </section>
  );
};

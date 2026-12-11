import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const distDir = path.resolve(__dirname, "../dist");
const templatePath = path.join(distDir, "index.html");

if (!fs.existsSync(templatePath)) {
  console.error("dist/index.html not found! Run vite build first.");
  process.exit(1);
}

const template = fs.readFileSync(templatePath, "utf-8");

const routes = [
  // Core Pillar Pages (Indexed in sitemap.xml)
  {
    path: "/wedding-photographer-ahmedabad",
    canonical: "/wedding-photographer-ahmedabad",
    title: "Wedding Photographer in Ahmedabad | KD Creation Photography",
    description: "Looking for wedding photography in Ahmedabad? Explore KD Creation's candid photography, traditional wedding coverage and cinematic wedding storytelling.",
    h1: "Wedding Photography in Ahmedabad",
    summary: "Founded in 2018 by Mr. Mahesh alongside Co-Founders Harshad Chavda and Aniket Vaghela in Bapunagar, Ahmedabad, KD Creation documents candid wedding stories and traditional ceremonies across Gujarat and India."
  },
  {
    path: "/wedding-videographer-ahmedabad",
    canonical: "/wedding-videographer-ahmedabad",
    title: "Wedding Videographer in Ahmedabad | KD Creation",
    description: "Discover cinematic wedding videography in Ahmedabad by KD Creation. Wedding films, highlights, drone cinematography and professional editing.",
    h1: "Wedding Cinematography & Films in Ahmedabad",
    summary: "4K wedding cinematography, teasers, highlight reels, aerial drone coverage, and synchronized multi-cam audio crafted in-house by KD Creation."
  },
  {
    path: "/pre-wedding-photographer-ahmedabad",
    canonical: "/pre-wedding-photographer-ahmedabad",
    title: "Pre Wedding Photographer Ahmedabad | KD Creation",
    description: "Explore creative pre-wedding photography and cinematic pre-wedding films by KD Creation in Ahmedabad and across Gujarat.",
    h1: "Pre-Wedding Photography & Films in Ahmedabad",
    summary: "Capture your couple story with stylized wardrobe coordination and 4K cinema visuals at Gujarat heritage stepwells, forest ruins, desert dunes, and private resorts."
  },
  {
    path: "/candid-wedding-photographer-ahmedabad",
    canonical: "/candid-wedding-photographer-ahmedabad",
    title: "Candid Wedding Photographer Ahmedabad | Unscripted Storytelling | KD Creation",
    description: "Capture genuine emotions, Haldi joy, Sangeet performances, and bridal rituals with natural candid wedding photography across Ahmedabad, Gujarat, and Pan-India venues by KD Creation.",
    h1: "Candid Wedding Photographer in Ahmedabad | Natural Storytelling",
    summary: "Unobtrusive photojournalistic coverage led by Harshad Chavda and the KD Creation team, focusing on spontaneous family warmth, rituals, and portraits."
  },
  {
    path: "/destination-wedding-photographer-gujarat",
    canonical: "/destination-wedding-photographer-gujarat",
    title: "Destination Wedding Photographer Gujarat, Udaipur & India | KD Creation",
    description: "Book experienced destination wedding photographers and 4K cinema filmmakers covering Gujarat, Udaipur, Jaipur, Goa, Mumbai, and Delhi by KD Creation Ahmedabad.",
    h1: "Destination Wedding Photographer Gujarat, Udaipur & India",
    summary: "Full travel-ready photography, cinema, aerial drone, and post-production units covering royal destinations across Gujarat, Rajasthan, Goa, Mumbai, and Delhi."
  },
  {
    path: "/event-photography-videography",
    canonical: "/event-photography-videography",
    title: "Event Photography & 4K Videography Ahmedabad | KD Creation",
    description: "Book event photography and 4K videography in Ahmedabad for engagements, receptions, corporate launches, family celebrations, and multi-cam highlights with KD Creation.",
    h1: "Event Photography & 4K Videography Services Ahmedabad",
    summary: "Clean multi-camera photojournalism and highlight reels for engagements, corporate galas, product launches, and family milestone events in Ahmedabad & Gujarat."
  },
  {
    path: "/photo-editing-services-ahmedabad",
    canonical: "/photo-editing-services-ahmedabad",
    title: "Professional Photo Editing Services Ahmedabad | KD Creation",
    description: "Professional photo editing, wedding photo retouching, color correction and premium image finishing by KD Creation.",
    h1: "Professional Photo Editing Services in Ahmedabad",
    summary: "High-precision portrait retouching, balanced wedding color grading, and remote workflow support for photographers, brides, and brands across India."
  },
  {
    path: "/video-editing-services-ahmedabad",
    canonical: "/video-editing-services-ahmedabad",
    title: "Professional Video Editing Ahmedabad | KD Creation",
    description: "Professional video editing, cinematic wedding films, reels, sound design and color grading services by KD Creation.",
    h1: "Professional Video Editing & Color Grading in Ahmedabad",
    summary: "Led by Co-Founder Aniket Vaghela, our in-house Bapunagar, Ahmedabad post-production studio crafts wedding films, commercials, color grades, and 9:16 social reels."
  },
  {
    path: "/video-editing",
    canonical: "/video-editing",
    title: "Video Editing Portfolio | 36 Master 4K Edits | KD Creation",
    description: "Explore KD Creation's organized folder-wise video editing portfolio featuring 36 master 4K edits across AI, wedding highlights, teasers, reels, pre-wedding, portraits, and vehicle delivery.",
    h1: "Video Editing Portfolio & Post-Production Archive | KD Creation",
    summary: "Stream 36 real 4K post-production projects organized folder-wise from KD Creation's in-house DaVinci Resolve and Premiere Pro pipeline."
  },
  {
    path: "/luxury-wedding-albums",
    canonical: "/luxury-wedding-albums",
    title: "Wedding Album Designing Ahmedabad | KD Creation",
    description: "Discover premium wedding album designing, photobook layouts and handcrafted wedding memory books by KD Creation.",
    h1: "Premium Wedding Album Designing in Ahmedabad",
    summary: "Bespoke page-by-page editorial album layouts paired with lay-flat flush-mount printing and interactive QR digital photobooks."
  },
  {
    path: "/bridal-portraits",
    canonical: "/bridal-portraits",
    title: "Bridal Portraits Photography in Ahmedabad | KD Creation Studio",
    description: "Editorial bridal portraits capturing heirloom jewellery, couture lehengas, and getting-ready emotion in Ahmedabad and across India with KD Creation.",
    h1: "Luxury Bridal Portraits in Ahmedabad | KD Creation",
    summary: "Soft diffused portraiture focused on bridal couture details, traditional jewellery, and calm emotion before the ceremony."
  },
  {
    path: "/drone-wedding-photography",
    canonical: "/drone-wedding-photography",
    title: "Drone Wedding Photography & Aerial Cinematography | KD Creation",
    description: "4K aerial drone wedding photography and cinematography in Ahmedabad, Gujarat & India by KD Creation for Baraat entries, heritage venues, and lakeside pheras.",
    h1: "Drone Wedding Photography in Ahmedabad & Gujarat",
    summary: "Licensed aerial cinematography capturing sweeping overhead views of Baraat entries, heritage courtyards, and open lawn wedding setups."
  },
  {
    path: "/wedding-photography-cost-ahmedabad",
    canonical: "/wedding-photography-cost-ahmedabad",
    title: "Wedding Photography & Cinematography Packages Ahmedabad | KD Creation",
    description: "Explore custom wedding photography, candid stills, 4K cinema films, pre-wedding & destination wedding packages in Ahmedabad, Gujarat & India from KD Creation.",
    h1: "Wedding Photography & Cinematography Packages in Ahmedabad",
    summary: "Custom proposals built around your ritual schedule, camera crew count, aerial requirements, and album deliverables."
  },
  {
    path: "/4k-anamorphic-wedding-cinematography-heritage-palace-rajasthan",
    canonical: "/4k-anamorphic-wedding-cinematography-heritage-palace-rajasthan",
    title: "4K Anamorphic Wedding Cinematography | Heritage Palaces | KD Creation",
    description: "4K anamorphic wedding cinematography for grand heritage palaces across Rajasthan and Gujarat by KD Creation.",
    h1: "4K Anamorphic Wedding Cinematography for Heritage Palaces",
    summary: "Widescreen 2.39:1 cinema storytelling tailored for heritage forts, lakeside courtyards, and palace receptions in Udaipur, Jaipur, and Gujarat."
  },
  {
    path: "/anamorphic-4k-wedding-videography-cost-gujarat",
    canonical: "/anamorphic-4k-wedding-videography-cost-gujarat",
    title: "Anamorphic 4K Wedding Videography Cost Guide Gujarat | KD Creation",
    description: "Understand cinema sensors, anamorphic lenses, DaVinci Resolve color grading, and multi-day film budgeting in Gujarat with KD Creation.",
    h1: "Anamorphic 4K Wedding Videography Cost Guide Gujarat",
    summary: "Transparent breakdown of cinema production workflows, multi-cam audio sync, and custom post-production investment for Gujarat weddings."
  },
  {
    path: "/real-weddings/royal-belvedere-club-wedding-ahmedabad",
    canonical: "/real-weddings/royal-belvedere-club-wedding-ahmedabad",
    title: "Real Wedding Case Study: Belvedere Club Ahmedabad | KD Creation",
    description: "Real wedding photography and 4K cinema story documented at Belvedere Golf & Country Club, Shantigram, Ahmedabad by KD Creation.",
    h1: "Real Wedding Celebration at The Belvedere Club Ahmedabad",
    summary: "Behind-the-scenes lighting, Baraat coverage, and multi-day wedding documentation at Belvedere Golf & Country Club, Ahmedabad."
  },
  {
    path: "/venues/belvedere-golf-country-club-wedding",
    canonical: "/venues/belvedere-golf-country-club-wedding",
    title: "Wedding Photography at Belvedere Golf & Country Club Ahmedabad | KD Creation",
    description: "Explore wedding photography & 4K cinematography at Belvedere Golf & Country Club, Shantigram, Ahmedabad by KD Creation.",
    h1: "Wedding Photography at Belvedere Golf & Country Club",
    summary: "Venue lighting and photography highlights across championship golf lawns, pavilions, and poolside ceremony spaces at Belvedere Club."
  },
  {
    path: "/venues/taj-skyline-ahmedabad-wedding",
    canonical: "/venues/taj-skyline-ahmedabad-wedding",
    title: "Wedding Photography at Taj Skyline SG Highway Ahmedabad | KD Creation",
    description: "Wedding photography & 4K cinematography at Taj Skyline, SG Highway, Ahmedabad by KD Creation. Ballroom lighting, bridal portraits, and sangeet films.",
    h1: "Wedding Photography at Taj Skyline Ahmedabad",
    summary: "Five-star ballroom flash geometry, bridal preparation suites, and evening sangeet coverage at Taj Skyline, SG Highway, Ahmedabad."
  },
  {
    path: "/venues/glade-one-ahmedabad-wedding",
    canonical: "/venues/glade-one-ahmedabad-wedding",
    title: "Wedding Photography at Glade One Resort Sanand Ahmedabad | KD Creation",
    description: "Luxury golf course wedding photography & 4K cinematography at Glade One Resort, Sanand-Bavla Road, Ahmedabad by KD Creation.",
    h1: "Wedding Photography at Glade One Resort Ahmedabad",
    summary: "Lakeside mandap lighting and sunset fairways documented across multi-day celebrations at Glade One Resort, Sanand."
  },
  {
    path: "/venues/gulmohar-greens-wedding",
    canonical: "/venues/gulmohar-greens-wedding",
    title: "Wedding Photography at Gulmohar Greens Golf Club Ahmedabad | KD Creation",
    description: "Open-lawn wedding photography & 4K cinematography at Gulmohar Greens Golf & Country Club, Sarkhej-Sanand, Ahmedabad by KD Creation.",
    h1: "Wedding Photography at Gulmohar Greens Golf Club",
    summary: "Grand outdoor lawn illumination, Banyan deck Haldi coverage, and open horizon sunset portraits at Gulmohar Greens."
  },
  {
    path: "/blog",
    canonical: "/blog",
    title: "Wedding Photography, Film & Editing Journal | KD Creation Ahmedabad",
    description: "Original guides on Gujarat pre-wedding shoot locations, wedding film investment, and color grading from KD Creation Studio in Ahmedabad.",
    h1: "Wedding Photography, Film & Post-Production Journal",
    summary: "Practical planning articles for couples and creators covering Gujarat pre-wedding locations, ceremony timing, and video editing standards."
  },
  {
    path: "/blog/pre-wedding-shoot-locations-gujarat",
    canonical: "/blog/pre-wedding-shoot-locations-gujarat",
    title: "Top Pre-Wedding Shoot Locations in Gujarat & Ahmedabad | KD Creation",
    description: "Explore top pre-wedding shoot locations in Gujarat including Adalaj Stepwell, Glade One Resort, Modhera Sun Temple, White Rann of Kutch, Polo Forest, and Champaner-Pavagadh with KD Creation.",
    h1: "Luxury Pre-Wedding Shoot Locations in Gujarat",
    summary: "Practical golden-hour and lighting notes across Adalaj Stepwell, Glade One Resort, Modhera Sun Temple, Polo Forest, Kutch, and Champaner."
  },
  {
    path: "/about",
    canonical: "/about",
    title: "About KD Creation | Wedding Photographers & Filmmakers in Ahmedabad",
    description: "Learn about KD Creation (KD Creations) in Bapunagar, Ahmedabad — founded by Mr. Mahesh with Co-Founders Harshad Chavda and Aniket Vaghela for wedding photography, cinematic filmmaking, and 4K post-production.",
    h1: "About KD Creation Photography — Founded 2018 in Ahmedabad",
    summary: "Meet Founder Mr. Mahesh and Co-Founders Harshad Chavda & Aniket Vaghela leading KD Creation's photography, cinema, and DaVinci Resolve studio in Bapunagar, Ahmedabad."
  },
  {
    path: "/contact",
    canonical: "/contact",
    title: "Contact KD Creation | Book Wedding Photography & Video Editing Ahmedabad",
    description: "Contact KD Creation Studio in Bapunagar, Ahmedabad for wedding photography, pre-wedding films, video editing, photo retouching, and destination weddings across Gujarat and India.",
    h1: "Contact KD Creation Studio | Ahmedabad, Gujarat",
    summary: "Call +91 9033032922, email kdcreationwedding@gmail.com, or WhatsApp our Bapunagar, Ahmedabad studio to check wedding dates or outsource editing."
  },
  {
    path: "/kd-multimedia",
    canonical: "/kd-multimedia",
    title: "KD Multimedia | Creative Production, Web Design & Digital Marketing",
    description: "Explore KD Multimedia (kdmultimedia.in) — commercial video production, car delivery & birthday shoots, banner/brochure graphic design, web design, SEO, and digital marketing.",
    h1: "Beyond Weddings? Enter KD Multimedia.",
    summary: "Visit official agency website https://www.kdmultimedia.in/ and Instagram @kdmultimedia for commercial video shoots, car delivery films, birthdays, web development, banner/brochure design, SEO, and Meta/Google advertising."
  },

  // Alternate / Synonym URLs -> Static fallback with Canonical Consolidation to Pillar URL
  {
    path: "/album-designing-services-ahmedabad",
    canonical: "/luxury-wedding-albums",
    title: "Wedding Album Designing Ahmedabad | KD Creation",
    description: "Discover premium wedding album designing, photobook layouts and handcrafted wedding memory books by KD Creation.",
    h1: "Premium Wedding Album Designing in Ahmedabad",
    summary: "Bespoke page-by-page album design and luxury flush-mount photobooks crafted by KD Creation."
  },
  {
    path: "/wedding-photography",
    canonical: "/wedding-photographer-ahmedabad",
    title: "Wedding Photographer in Ahmedabad | KD Creation Photography",
    description: "Looking for wedding photography in Ahmedabad? Explore KD Creation's candid photography, traditional wedding coverage and cinematic wedding storytelling.",
    h1: "Wedding Photography in Ahmedabad",
    summary: "Explore our main Wedding Photography Ahmedabad service page."
  },
  {
    path: "/photography",
    canonical: "/wedding-photographer-ahmedabad",
    title: "Professional Photography Studio Ahmedabad | KD Creation",
    description: "KD Creation Photography offers wedding, pre-wedding, candid, and event photography in Ahmedabad and across India.",
    h1: "Photography Studio in Ahmedabad | KD Creation",
    summary: "Explore KD Creation's full photography and filmmaking capabilities."
  },
  {
    path: "/wedding-videography",
    canonical: "/wedding-videographer-ahmedabad",
    title: "Wedding Videographer & Cinematic Films Ahmedabad | KD Creation",
    description: "4K wedding videography, candid wedding films, aerial drone cinematography, and multi-cam live audio coverage in Ahmedabad by KD Creation.",
    h1: "Wedding Videography Ahmedabad | KD Creation",
    summary: "Explore our 4K wedding videography and cinema filmmaking services."
  },
  {
    path: "/wedding-films",
    canonical: "/wedding-videographer-ahmedabad",
    title: "Cinematic Wedding Films Ahmedabad | KD Creation",
    description: "4K cinematic wedding films, teasers, and highlights crafted by KD Creation in Ahmedabad and Gujarat.",
    h1: "Cinematic Wedding Films | KD Creation",
    summary: "Explore our 4K wedding films and cinema storytelling."
  },
  {
    path: "/wedding-filmmaker",
    canonical: "/wedding-videographer-ahmedabad",
    title: "Wedding Filmmaker Ahmedabad | KD Creation Photography",
    description: "Experienced wedding filmmakers capturing 4K wedding highlights and trailers across Ahmedabad, Gujarat & India.",
    h1: "Wedding Filmmaker in Ahmedabad | KD Creation",
    summary: "Explore KD Creation's wedding filmmaking work."
  },
  {
    path: "/cinematic-wedding-video",
    canonical: "/wedding-videographer-ahmedabad",
    title: "Cinematic Wedding Video Ahmedabad | KD Creation",
    description: "Custom 4K cinematic wedding videos and highlight films produced in-house by KD Creation Ahmedabad.",
    h1: "Cinematic Wedding Video Production | KD Creation",
    summary: "Explore our wedding videography and DaVinci Resolve color grading services."
  },
  {
    path: "/photo-video",
    canonical: "/wedding-videographer-ahmedabad",
    title: "Complete Wedding Photo & Video Team Ahmedabad | KD Creation",
    description: "Coordinated wedding photography, 4K videography, drone, and post-production team in Ahmedabad by KD Creation.",
    h1: "Wedding Photo & Video Production Team | KD Creation",
    summary: "Unified photography and cinema crew based in Bapunagar, Ahmedabad."
  },
  {
    path: "/pre-wedding-photography",
    canonical: "/pre-wedding-photographer-ahmedabad",
    title: "Pre-Wedding Photography & Concept Films Ahmedabad | KD Creation",
    description: "Editorial pre-wedding photography across Gujarat stepwells, resorts, and desert dunes by KD Creation.",
    h1: "Pre-Wedding Photography Ahmedabad | KD Creation",
    summary: "Explore our pre-wedding photography and concept teaser films."
  },
  {
    path: "/pre-wedding-films",
    canonical: "/pre-wedding-photographer-ahmedabad",
    title: "Pre-Wedding Films & Save-the-Date Teasers | KD Creation",
    description: "4K pre-wedding films and couple teaser stories produced in Gujarat & India by KD Creation.",
    h1: "Pre-Wedding Films Ahmedabad & Gujarat | KD Creation",
    summary: "Explore KD Creation's pre-wedding storytelling and cinema shoots."
  },
  {
    path: "/event-photography",
    canonical: "/event-photography-videography",
    title: "Event Photography & 4K Videography Ahmedabad | KD Creation",
    description: "Event photography in Ahmedabad for engagements, receptions, corporate launches, and family milestones by KD Creation.",
    h1: "Event Photography Ahmedabad | KD Creation",
    summary: "Explore our complete event photography and videography services."
  },
  {
    path: "/event-videography",
    canonical: "/event-photography-videography",
    title: "Event Videography Ahmedabad | 4K Highlight Films | KD Creation",
    description: "Multi-camera 4K event videography and same-week social highlight reels in Ahmedabad by KD Creation.",
    h1: "Event Videography Ahmedabad | KD Creation",
    summary: "Explore our complete event photography and videography services."
  },
  {
    path: "/portfolio",
    canonical: "/video-editing",
    title: "Video Editing & Film Portfolio | KD Creation",
    description: "Watch 36 real 4K edits across wedding highlights, reels, teasers, AI, and commercial work from KD Creation.",
    h1: "KD Creation Film & Video Editing Portfolio",
    summary: "Explore our interactive folder-wise 4K video portfolio."
  }
];

routes.forEach((route) => {
  const targetDir = path.join(distDir, route.path.replace(/^\//, ""));
  fs.mkdirSync(targetDir, { recursive: true });

  const canonicalPath = route.canonical === "/" ? "/" : route.canonical;
  const canonicalUrl = `https://www.kdcreations.in${canonicalPath}`;

  let html = template;

  html = html.replace(
    /<link\s+rel=["']canonical["'][^>]*>/i,
    `<link rel="canonical" href="${canonicalUrl}" />`
  );
  html = html.replace(/<title>.*?<\/title>/i, `<title>${route.title}</title>`);
  html = html.replace(/<meta\s+name=["']title["'][^>]*>/i, `<meta name="title" content="${route.title}" />`);
  html = html.replace(/<meta\s+property=["']og:title["'][^>]*>/i, `<meta property="og:title" content="${route.title}" />`);
  html = html.replace(/<meta\s+property=["']twitter:title["'][^>]*>/i, `<meta property="twitter:title" content="${route.title}" />`);

  html = html.replace(/<meta\s+name=["']description["'][^>]*>/i, `<meta name="description" content="${route.description}" />`);
  html = html.replace(/<meta\s+property=["']og:description["'][^>]*>/i, `<meta property="og:description" content="${route.description}" />`);
  html = html.replace(/<meta\s+property=["']twitter:description["'][^>]*>/i, `<meta property="twitter:description" content="${route.description}" />`);

  html = html.replace(/<meta\s+property=["']og:url["'][^>]*>/i, `<meta property="og:url" content="${canonicalUrl}" />`);
  html = html.replace(/<meta\s+property=["']twitter:url["'][^>]*>/i, `<meta property="twitter:url" content="${canonicalUrl}" />`);

  const preRenderedContent = `
    <div style="padding: 2rem; max-width: 1200px; margin: 0 auto; color: #F5F2EB; background: #1C0307;">
      <nav style="margin-bottom: 2rem; display: flex; flex-wrap: wrap; gap: 1rem;">
        <a href="/" style="color: #D4AF37; text-decoration: none;">Home</a>
        <a href="/wedding-photographer-ahmedabad" style="color: #D4AF37; text-decoration: none;">Wedding Photography</a>
        <a href="/wedding-videographer-ahmedabad" style="color: #D4AF37; text-decoration: none;">Wedding Films</a>
        <a href="/pre-wedding-photographer-ahmedabad" style="color: #D4AF37; text-decoration: none;">Pre-Wedding</a>
        <a href="/video-editing" style="color: #D4AF37; text-decoration: none;">4K Video Portfolio</a>
        <a href="/video-editing-services-ahmedabad" style="color: #D4AF37; text-decoration: none;">Video Editing</a>
        <a href="/photo-editing-services-ahmedabad" style="color: #D4AF37; text-decoration: none;">Photo Editing</a>
        <a href="/luxury-wedding-albums" style="color: #D4AF37; text-decoration: none;">Wedding Albums</a>
      </nav>
      <header>
        <h1 style="font-size: 2.5rem; color: #D4AF37; font-family: serif; margin-bottom: 1rem;">${route.h1}</h1>
        <p style="font-size: 1.15rem; line-height: 1.7; opacity: 0.9;">${route.summary}</p>
      </header>
      <section style="margin-top: 2.5rem; border-top: 1px solid rgba(212, 175, 55, 0.3); padding-top: 2rem;">
        <h2 style="font-size: 1.5rem; color: #D4AF37; font-family: serif;">KD Creation — Wedding Photography, Filmmaking & Post-Production Studio</h2>
        <p style="line-height: 1.8; opacity: 0.85;">Established in 2018 in Bapunagar, Ahmedabad, KD Creation (also searched as KD Creations and KD Creation Photography) is led by Mr. Mahesh, Harshad Chavda, and Aniket Vaghela. Serving Ahmedabad, Gujarat, and remote post-production & destination wedding clients across India.</p>
        <p style="margin-top: 1rem;"><a href="/contact" style="color: #D4AF37; font-weight: bold; text-decoration: underline;">Book Consultation or Request Quote &rarr;</a></p>
      </section>
    </div>
  `;

  html = html.replace(
    /<div id=["']root["']>.*?<\/div>/s,
    `<div id="root">${preRenderedContent}</div>`
  );

  html = html.replace(/href=["']\.\/assets\//g, "href=\"/assets/");
  html = html.replace(/src=["']\.\/assets\//g, "src=\"/assets/");
  html = html.replace(/href=["']\.\/favicon\.ico["']/g, "href=\"/favicon.ico\"");
  html = html.replace(/href=["']\.\/apple-touch-icon\.png["']/g, "href=\"/apple-touch-icon.png\"");

  const outputPath = path.join(targetDir, "index.html");
  fs.writeFileSync(outputPath, html, "utf-8");
  console.log(`Pre-rendered route: ${route.path} -> canonical: ${canonicalPath}`);
});

const homepagePreRendered = `
  <div style="padding: 2.5rem 1.5rem; max-width: 1200px; margin: 0 auto; color: #F5F2EB; background: #1C0307;">
    <header style="text-align: center; margin-bottom: 3rem;">
      <p style="color: #D4AF37; font-weight: bold; letter-spacing: 0.25em; text-transform: uppercase; margin-bottom: 0.75rem;">KD CREATION PHOTOGRAPHY • ESTABLISHED 2018 • AHMEDABAD</p>
      <h1 style="font-size: 2.75rem; color: #D4AF37; font-family: serif; margin: 1rem 0; line-height: 1.15;">Wedding Photography &amp; Cinematography in Ahmedabad</h1>
      <p style="font-size: 1.2rem; line-height: 1.6; max-width: 820px; margin: 0 auto; opacity: 0.9;">
        Creating Timeless Wedding Films, Stunning Photographs and Cinematic Stories. Discover KD Creation Photography in Ahmedabad for wedding photography, cinematic films, pre-wedding shoots, professional photo editing and video editing.
      </p>
    </header>

    <section style="margin-bottom: 3rem; border-top: 1px solid rgba(212,175,55,0.3); padding-top: 2rem;">
      <h2 style="font-size: 1.85rem; color: #D4AF37; font-family: serif; margin-bottom: 1.25rem;">Photography, Cinema & Post-Production Services</h2>
      <ul style="line-height: 2.2; font-size: 1.05rem; list-style: square; padding-left: 2rem;">
        <li><a href="/wedding-photographer-ahmedabad" style="color: #D4AF37; font-weight: 600;">Wedding Photography Ahmedabad</a>: Candid storytelling, traditional coverage, and bridal portraiture.</li>
        <li><a href="/wedding-videographer-ahmedabad" style="color: #D4AF37; font-weight: 600;">Wedding Videography & 4K Films</a>: Multi-camera wedding cinema, teasers, and aerial drone coverage.</li>
        <li><a href="/pre-wedding-photographer-ahmedabad" style="color: #D4AF37; font-weight: 600;">Pre-Wedding Photography & Films</a>: Concept shoots across Gujarat stepwells, forests, resorts, and desert landscapes.</li>
        <li><a href="/video-editing-services-ahmedabad" style="color: #D4AF37; font-weight: 600;">Video Editing & DaVinci Color Grading</a>: Full-length wedding cuts, trailers, and 9:16 social reels.</li>
        <li><a href="/photo-editing-services-ahmedabad" style="color: #D4AF37; font-weight: 600;">Photo Editing & Retouching</a>: Natural skin texture retouching and batch Lightroom wedding grading.</li>
        <li><a href="/video-editing" style="color: #D4AF37; font-weight: 600;">4K Video Editing Portfolio</a>: Watch 36 organized edits across highlights, teasers, reels, AI, and vehicle delivery.</li>
        <li><a href="/destination-wedding-photographer-gujarat" style="color: #D4AF37; font-weight: 600;">Destination Weddings (Gujarat & India)</a>: Covering Udaipur, Jaipur, Goa, Mumbai, and across Gujarat.</li>
        <li><a href="/luxury-wedding-albums" style="color: #D4AF37; font-weight: 600;">Wedding Album Designing & Photobooks</a>: Editorial layouts and QR-enabled digital heirloom albums.</li>
      </ul>
    </section>

    <section style="margin-bottom: 3rem; border-top: 1px solid rgba(212,175,55,0.3); padding-top: 2rem;">
      <h2 style="font-size: 1.85rem; color: #D4AF37; font-family: serif; margin-bottom: 1rem;">Official Leadership & Verified Studio Contact</h2>
      <p style="line-height: 1.8; font-size: 1.05rem; opacity: 0.9;">
        Founded in 2018 by <strong>Mr. Mahesh</strong> (Founder of KD Group), alongside Co-Founders <strong>Harshad Chavda</strong> (Master Cinematographer) and <strong>Aniket Vaghela</strong> (Creative & Post-Production Head) in <strong>Bapunagar, Ahmedabad, Gujarat 380024</strong>. Official Instagram: <a href="https://www.instagram.com/kdcreation.in/" rel="me noopener noreferrer" style="color: #D4AF37;">@kdcreation.in</a>.
      </p>
      <p style="margin-top: 1.25rem; font-size: 1.05rem;">
        <strong>Phone / WhatsApp:</strong> <a href="tel:+919033032922" style="color: #D4AF37;">+91 90330 32922</a> &nbsp;|&nbsp; <strong>Email:</strong> <a href="mailto:kdcreationwedding@gmail.com" style="color: #D4AF37;">kdcreationwedding@gmail.com</a>
      </p>
    </section>
  </div>
`;

let rootIndexHtml = fs.readFileSync(templatePath, "utf-8");
rootIndexHtml = rootIndexHtml.replace(
  /<div id=["']root["']>.*?<\/div>/s,
  `<div id="root">${homepagePreRendered}</div>`
);
fs.writeFileSync(templatePath, rootIndexHtml, "utf-8");
console.log(`Pre-rendered ${routes.length} routes + root homepage cleanly.`);

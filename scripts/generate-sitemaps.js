import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const publicDir = path.join(rootDir, "public");

const SITE_ORIGIN = "https://www.kdcreations.in";
const TODAY = new Date().toISOString().split("T")[0];

const escapeXml = (str = "") =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

const CANONICAL_URLS = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/wedding-photographer-ahmedabad", changefreq: "weekly", priority: "0.95" },
  { path: "/wedding-videographer-ahmedabad", changefreq: "weekly", priority: "0.95" },
  { path: "/pre-wedding-photographer-ahmedabad", changefreq: "weekly", priority: "0.90" },
  { path: "/candid-wedding-photographer-ahmedabad", changefreq: "weekly", priority: "0.90" },
  { path: "/destination-wedding-photographer-gujarat", changefreq: "weekly", priority: "0.90" },
  { path: "/event-photography-videography", changefreq: "monthly", priority: "0.85" },
  { path: "/photo-editing-services-ahmedabad", changefreq: "weekly", priority: "0.90" },
  { path: "/video-editing-services-ahmedabad", changefreq: "weekly", priority: "0.90" },
  { path: "/video-editing", changefreq: "weekly", priority: "0.95" },
  { path: "/luxury-wedding-albums", changefreq: "monthly", priority: "0.85" },
  { path: "/bridal-portraits", changefreq: "monthly", priority: "0.85" },
  { path: "/drone-wedding-photography", changefreq: "monthly", priority: "0.85" },
  { path: "/wedding-photography-cost-ahmedabad", changefreq: "monthly", priority: "0.85" },
  { path: "/4k-anamorphic-wedding-cinematography-heritage-palace-rajasthan", changefreq: "monthly", priority: "0.85" },
  { path: "/anamorphic-4k-wedding-videography-cost-gujarat", changefreq: "monthly", priority: "0.80" },
  { path: "/real-weddings/royal-belvedere-club-wedding-ahmedabad", changefreq: "monthly", priority: "0.85" },
  { path: "/venues/belvedere-golf-country-club-wedding", changefreq: "monthly", priority: "0.80" },
  { path: "/venues/taj-skyline-ahmedabad-wedding", changefreq: "monthly", priority: "0.80" },
  { path: "/venues/glade-one-ahmedabad-wedding", changefreq: "monthly", priority: "0.80" },
  { path: "/venues/gulmohar-greens-wedding", changefreq: "monthly", priority: "0.80" },
  { path: "/blog", changefreq: "weekly", priority: "0.80" },
  { path: "/blog/pre-wedding-shoot-locations-gujarat", changefreq: "monthly", priority: "0.85" },
  { path: "/about", changefreq: "monthly", priority: "0.75" },
  { path: "/contact", changefreq: "monthly", priority: "0.85" },
  { path: "/kd-multimedia", changefreq: "monthly", priority: "0.70" },
];

// 1. Generate Main XML Sitemap
const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${CANONICAL_URLS.map(
  (u) => `  <url>
    <loc>${SITE_ORIGIN}${u.path}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
).join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(publicDir, "sitemap.xml"), sitemapXml, "utf-8");

// 2. Parse VIDEO_EDITING_PROJECTS cleanly from src/config/videoEditingData.ts
const videoDataSource = fs.readFileSync(
  path.join(rootDir, "src/config/videoEditingData.ts"),
  "utf-8"
);
const projectsMarker = "export const VIDEO_EDITING_PROJECTS: VideoEditingProject[] = ";
const idx = videoDataSource.indexOf(projectsMarker);
let videoProjects = [];
if (idx !== -1) {
  const afterMarker = videoDataSource.slice(idx + projectsMarker.length).trim();
  const arrayEnd = afterMarker.indexOf("\n];");
  const jsonText = arrayEnd !== -1 ? afterMarker.slice(0, arrayEnd + 2) : afterMarker;
  videoProjects = JSON.parse(jsonText);
}

const SHOWREEL_YOUTUBE = [
  {
    id: "3i1-aJcasSg",
    title: "Dharmik & Manvi — Royal Wedding Film | KD Creation",
    description:
      "Cinematic 4K wedding highlight film featuring traditional rituals, bridal portraits, and live celebration soundtracks by KD Creation Ahmedabad.",
    thumbnail: "/assets/manvi-dharmik-cover.jpg",
  },
  {
    id: "mJ49EXaTXO8",
    title: "Wedding Cinematography Showreel II | KD Creation",
    description:
      "Multi-camera 4K wedding highlight reel showcasing candid storytelling, color grading, and reception moments by KD Creation.",
    thumbnail: "/assets/yash-kavya-cover.jpg",
  },
  {
    id: "x7782vFootg",
    title: "Cinematic Wedding Film III | KD Creation",
    description:
      "Luxury wedding cinema film directed and edited in-house by KD Creation Studio, Bapunagar, Ahmedabad.",
    thumbnail: "/assets/dhaval-sangeeta-outer-cover.jpg",
  },
  {
    id: "DPSPFKgsDs4",
    title: "Pre-Wedding & Wedding Film IV | KD Creation",
    description:
      "Editorial pre-wedding and wedding film crafted with DaVinci Resolve color grading by KD Creation.",
    thumbnail: "/assets/kaushik-anjali-cover.jpg",
  },
];

const videoEntriesHomepage = SHOWREEL_YOUTUBE.map(
  (v) => `    <video:video>
      <video:thumbnail_loc>${escapeXml(`${SITE_ORIGIN}${v.thumbnail}`)}</video:thumbnail_loc>
      <video:title>${escapeXml(v.title)}</video:title>
      <video:description>${escapeXml(v.description)}</video:description>
      <video:player_loc allow_embed="yes">${escapeXml(`https://www.youtube.com/embed/${v.id}`)}</video:player_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`
).join("\n");

const videoEntriesPortfolio = videoProjects
  .map((proj) => {
    const thumb = proj.thumbnail.startsWith("/") ? `${SITE_ORIGIN}${proj.thumbnail}` : `${SITE_ORIGIN}/${proj.thumbnail}`;
    const contentUrl = encodeURI(proj.videoUrl).replace(/&/g, "&amp;");
    return `    <video:video>
      <video:thumbnail_loc>${escapeXml(thumb)}</video:thumbnail_loc>
      <video:title>${escapeXml(`${proj.title} | KD Creation Video Editing Portfolio`)}</video:title>
      <video:description>${escapeXml(proj.description)}</video:description>
      <video:content_loc>${escapeXml(contentUrl)}</video:content_loc>
      <video:family_friendly>yes</video:family_friendly>
    </video:video>`;
  })
  .join("\n");

const videoSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
  <url>
    <loc>${SITE_ORIGIN}/</loc>
${videoEntriesHomepage}
  </url>
  <url>
    <loc>${SITE_ORIGIN}/video-editing</loc>
${videoEntriesPortfolio}
  </url>
</urlset>
`;
fs.writeFileSync(path.join(publicDir, "video-sitemap.xml"), videoSitemapXml, "utf-8");

// 3. Build Image Sitemap from genuine assets under public/assets
const IMAGE_ENTRIES = [
  { loc: "/", img: "/assets/kd-logo.jpg", title: "KD Creation Photography Official Brand Mark" },
  { loc: "/", img: "/assets/mahesh-parmar.jpg", title: "Mr. Mahesh - Founder of KD Group Ahmedabad" },
  { loc: "/", img: "/assets/harshad-chawda.jpg", title: "Harshad Chavda - Co-Founder and Master Cinematographer at KD Creation" },
  { loc: "/", img: "/assets/aniket-vaghela.jpg", title: "Aniket Vaghela - Co-Founder and Head of Post-Production at KD Creation" },
  { loc: "/wedding-photographer-ahmedabad", img: "/assets/service-wedding-photography.jpg", title: "Wedding Photography in Ahmedabad by KD Creation" },
  { loc: "/candid-wedding-photographer-ahmedabad", img: "/assets/service-candid-photography.jpg", title: "Candid Wedding Photography Ahmedabad by KD Creation" },
  { loc: "/pre-wedding-photographer-ahmedabad", img: "/assets/service-prewedding-rakhi.jpg", title: "Pre-Wedding Photography in Ahmedabad & Gujarat by KD Creation" },
  { loc: "/destination-wedding-photographer-gujarat", img: "/assets/service-destination-weddings.jpg", title: "Destination Wedding Photography across Gujarat & India by KD Creation" },
  { loc: "/wedding-videographer-ahmedabad", img: "/assets/dhaval-sangeeta-outer-cover.jpg", title: "4K Wedding Videography & Cinematic Films Ahmedabad" },
  { loc: "/luxury-wedding-albums", img: "/assets/vishwa-dhawal-g2.jpg", title: "Heirloom Flush-Mount Wedding Albums by KD Creation" },
  { loc: "/real-weddings/royal-belvedere-club-wedding-ahmedabad", img: "/assets/manvi-dharmik-cover.jpg", title: "Real Wedding Case Study in Ahmedabad - Manvi & Dharmik" },
  { loc: "/real-weddings/royal-belvedere-club-wedding-ahmedabad", img: "/assets/yash-kavya-cover.jpg", title: "Ahmedabad Wedding Editorial - Yash & Kavya" },
  { loc: "/real-weddings/royal-belvedere-club-wedding-ahmedabad", img: "/assets/kaushik-anjali-cover.jpg", title: "Luxury Reception & Wedding Portraits - Kaushik & Anjali" },
];

const groupedByLoc = IMAGE_ENTRIES.reduce((acc, item) => {
  acc[item.loc] = acc[item.loc] || [];
  acc[item.loc].push(item);
  return acc;
}, {});

const imageSitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${Object.entries(groupedByLoc)
  .map(
    ([locPath, imgs]) => `  <url>
    <loc>${SITE_ORIGIN}${locPath}</loc>
${imgs
  .map(
    (img) => `    <image:image>
      <image:loc>${escapeXml(`${SITE_ORIGIN}${img.img}`)}</image:loc>
      <image:title>${escapeXml(img.title)}</image:title>
    </image:image>`
  )
  .join("\n")}
  </url>`
  )
  .join("\n")}
</urlset>
`;
fs.writeFileSync(path.join(publicDir, "image-sitemap.xml"), imageSitemapXml, "utf-8");

console.log(
  `Generated sitemaps: sitemap.xml (${CANONICAL_URLS.length} URLs), video-sitemap.xml (${SHOWREEL_YOUTUBE.length + videoProjects.length} videos), image-sitemap.xml (${IMAGE_ENTRIES.length} images).`
);

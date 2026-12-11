export interface VideoEditingProject {
  id: string;
  folderId: string;
  title: string;
  client: string;
  eventDate: string;
  aspectRatio: string;
  duration: string;
  resolution: string;
  software: string[];
  tags: string[];
  thumbnail: string;
  videoUrl: string;
  description: string;
  keyFeature: string;
}

export interface VideoEditingFolder {
  id: string;
  folderCode: string;
  name: string;
  badge: string;
  iconName: 'Film' | 'Video' | 'Smartphone' | 'Sliders' | 'Sparkles' | 'Scissors';
  description: string;
  softwareStack: string[];
  workflowHighlights: string[];
}

export const VIDEO_EDITING_FOLDERS: VideoEditingFolder[] = [
  {
    "id": "ai",
    "folderCode": "DIR_01_AI",
    "name": "AI",
    "badge": "4 PROJECT EDITS",
    "iconName": "Sparkles",
    "description": "Cutting-edge AI-assisted video storytelling, virtual invitations, and animated legacy reels.",
    "softwareStack": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro",
      "Logic Pro X"
    ],
    "workflowHighlights": [
      "Color Grading & LUT Emulation",
      "4K Multi-Cam Sync",
      "Sound Design & Foley"
    ]
  },
  {
    "id": "highlight",
    "folderCode": "DIR_02_HIGHLIGHT",
    "name": "Highlight",
    "badge": "4 PROJECT EDITS",
    "iconName": "Video",
    "description": "Bespoke multi-cam wedding highlights capturing raw emotion, family tears, sacred rituals, and celebrations.",
    "softwareStack": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro",
      "Logic Pro X"
    ],
    "workflowHighlights": [
      "Color Grading & LUT Emulation",
      "4K Multi-Cam Sync",
      "Sound Design & Foley"
    ]
  },
  {
    "id": "portraits",
    "folderCode": "DIR_03_PORTRAITS",
    "name": "Portraits",
    "badge": "4 PROJECT EDITS",
    "iconName": "Smartphone",
    "description": "Editorial slow-motion portrait films focusing on intricate bridal jewelry, royal attire, and emotional eyes.",
    "softwareStack": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro",
      "Logic Pro X"
    ],
    "workflowHighlights": [
      "Color Grading & LUT Emulation",
      "4K Multi-Cam Sync",
      "Sound Design & Foley"
    ]
  },
  {
    "id": "pre-wedding",
    "folderCode": "DIR_04_PRE_WEDDING",
    "name": "Pre Wedding",
    "badge": "2 PROJECT EDITS",
    "iconName": "Sliders",
    "description": "Dreamy pre-wedding concept films cut with romantic speed ramps, drone perspectives, and acoustic lyrical flow.",
    "softwareStack": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro",
      "Logic Pro X"
    ],
    "workflowHighlights": [
      "Color Grading & LUT Emulation",
      "4K Multi-Cam Sync",
      "Sound Design & Foley"
    ]
  },
  {
    "id": "reel",
    "folderCode": "DIR_05_REEL",
    "name": "Reel",
    "badge": "15 PROJECT EDITS",
    "iconName": "Smartphone",
    "description": "Fast-paced, hook-driven vertical edits engineered for Instagram feeds with mobile OLED punch and beat drops.",
    "softwareStack": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro",
      "Logic Pro X"
    ],
    "workflowHighlights": [
      "Color Grading & LUT Emulation",
      "4K Multi-Cam Sync",
      "Sound Design & Foley"
    ]
  },
  {
    "id": "teaser",
    "folderCode": "DIR_06_TEASER",
    "name": "Teaser",
    "badge": "2 PROJECT EDITS",
    "iconName": "Film",
    "description": "High-adrenaline 60–90 second widescreen trailers with orchestral rise and dialogue snips.",
    "softwareStack": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro",
      "Logic Pro X"
    ],
    "workflowHighlights": [
      "Color Grading & LUT Emulation",
      "4K Multi-Cam Sync",
      "Sound Design & Foley"
    ]
  },
  {
    "id": "vehicle-delivery",
    "folderCode": "DIR_07_VEHICLE_DELIVERY",
    "name": "Vehicle Delivery",
    "badge": "5 PROJECT EDITS",
    "iconName": "Scissors",
    "description": "Cinematic automobile delivery celebrations capturing the proud milestone moments with family.",
    "softwareStack": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro",
      "Logic Pro X"
    ],
    "workflowHighlights": [
      "Color Grading & LUT Emulation",
      "4K Multi-Cam Sync",
      "Sound Design & Foley"
    ]
  }
];

export const VIDEO_EDITING_PROJECTS: VideoEditingProject[] = [
  {
    "id": "proj-ai-1",
    "folderId": "ai",
    "title": "AI Hilight",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/AI/AI_Hilight.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/AI/AI_Hilight.mp4",
    "description": "AI Hilight — Official post-production cut curated under AI.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-ai-2",
    "folderId": "ai",
    "title": "AI Kankotri Lekhan",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/AI/AI_Kankotri_Lekhan.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/AI/AI_Kankotri_Lekhan.mp4",
    "description": "AI Kankotri Lekhan — Official post-production cut curated under AI.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-ai-3",
    "folderId": "ai",
    "title": "AI Kankotri Lekhan",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/AI/AI_Kankotri_Lekhan.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/AI/AI_Kankotri_Lekhan.mp4",
    "description": "AI Kankotri Lekhan — Official post-production cut curated under AI.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-ai-4",
    "folderId": "ai",
    "title": "Ai Animation Story Reel",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/AI/Ai_Animation_Story_Reel.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/AI/Ai_Animation_Story_Reel.mp4",
    "description": "Ai Animation Story Reel — Official post-production cut curated under AI.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-highlight-1",
    "folderId": "highlight",
    "title": "Garba Highlight",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Highlight/Garba_Highlight.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Highlight/Garba_Highlight.mp4",
    "description": "Garba Highlight — Official post-production cut curated under Highlight.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-highlight-2",
    "folderId": "highlight",
    "title": "Haldi  Highlight",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Highlight/Haldi__Highlight.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Highlight/Haldi__Highlight.mp4",
    "description": "Haldi  Highlight — Official post-production cut curated under Highlight.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-highlight-3",
    "folderId": "highlight",
    "title": "SAMEDAY DHAWAL  Highlight(AI)",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Highlight/SAMEDAY_DHAWAL__Highlight_AI_.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Highlight/SAMEDAY_DHAWAL__Highlight_AI_.mp4",
    "description": "SAMEDAY DHAWAL  Highlight(AI) — Official post-production cut curated under Highlight.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-highlight-4",
    "folderId": "highlight",
    "title": "Shivani Bharvad Highlight",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Highlight/Shivani_Bharvad_Highlight.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Highlight/Shivani_Bharvad_Highlight.mp4",
    "description": "Shivani Bharvad Highlight — Official post-production cut curated under Highlight.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-portraits-1",
    "folderId": "portraits",
    "title": "Couple Portrait",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Portraits/Couple_Portrait.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Portraits/Couple_Portrait.mp4",
    "description": "Couple Portrait — Official post-production cut curated under Portraits.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-portraits-2",
    "folderId": "portraits",
    "title": "PANKAJBHAI Rec",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Portraits/PANKAJBHAI_Rec.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Portraits/PANKAJBHAI_Rec.mp4",
    "description": "PANKAJBHAI Rec — Official post-production cut curated under Portraits.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-portraits-3",
    "folderId": "portraits",
    "title": "Pre Wedding REEL",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Portraits/Pre-Wedding_REEL.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Portraits/Pre-Wedding_REEL.mp4",
    "description": "Pre Wedding REEL — Official post-production cut curated under Portraits.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-portraits-4",
    "folderId": "portraits",
    "title": "Sivani Solo Portrait",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Portraits/Sivani_Solo_Portrait.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Portraits/Sivani_Solo_Portrait.mp4",
    "description": "Sivani Solo Portrait — Official post-production cut curated under Portraits.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-pre-wedding-1",
    "folderId": "pre-wedding",
    "title": "PREWEDDING SONG(Mahesh & Ila)",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Pre-Wedding/PREWEDDING_SONG_Mahesh___Ila_.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Pre-Wedding/PREWEDDING_SONG_Mahesh___Ila_.mp4",
    "description": "PREWEDDING SONG(Mahesh & Ila) — Official post-production cut curated under Pre Wedding.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-pre-wedding-2",
    "folderId": "pre-wedding",
    "title": "Pre Wedding Teaser + Song(Dhawal & Sangita)",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Pre-Wedding/Pre-Wedding_Teaser___Song_Dhawal___Sangita_.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Pre-Wedding/Pre-Wedding_Teaser___Song_Dhawal___Sangita_.mp4",
    "description": "Pre Wedding Teaser + Song(Dhawal & Sangita) — Official post-production cut curated under Pre Wedding.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-1",
    "folderId": "reel",
    "title": "BADALBHAI HALDI",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/BADALBHAI_HALDI.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/BADALBHAI_HALDI.mp4",
    "description": "BADALBHAI HALDI — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-2",
    "folderId": "reel",
    "title": "BRIDE",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/BRIDE.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/BRIDE.mp4",
    "description": "BRIDE — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-3",
    "folderId": "reel",
    "title": "BRIDE REEL REEL",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/BRIDE_REEL_REEL.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/BRIDE_REEL_REEL.mp4",
    "description": "BRIDE REEL REEL — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-4",
    "folderId": "reel",
    "title": "Bride REEL",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/Bride_REEL.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/Bride_REEL.mp4",
    "description": "Bride REEL — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-5",
    "folderId": "reel",
    "title": "Couple REEL",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/Couple_REEL.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/Couple_REEL.mp4",
    "description": "Couple REEL — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-6",
    "folderId": "reel",
    "title": "GARBA",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/GARBA.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/GARBA.mp4",
    "description": "GARBA — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-7",
    "folderId": "reel",
    "title": "HALDI",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/HALDI.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/HALDI.mp4",
    "description": "HALDI — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-8",
    "folderId": "reel",
    "title": "HALDI REEL KD CREATION",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/HALDI_REEL_KD_CREATION.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/HALDI_REEL_KD_CREATION.mp4",
    "description": "HALDI REEL KD CREATION — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-9",
    "folderId": "reel",
    "title": "INTRO VIDEO",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/INTRO_VIDEO.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/INTRO_VIDEO.mp4",
    "description": "INTRO VIDEO — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-10",
    "folderId": "reel",
    "title": "MODEL REEL 2",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/MODEL_REEL_2.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/MODEL_REEL_2.mp4",
    "description": "MODEL REEL 2 — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-11",
    "folderId": "reel",
    "title": "REEL 1",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/REEL_1.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/REEL_1.mp4",
    "description": "REEL 1 — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-12",
    "folderId": "reel",
    "title": "Reel 3",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/Reel_3.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/Reel_3.mp4",
    "description": "Reel 3 — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-13",
    "folderId": "reel",
    "title": "SANGEET REEL KD CREATION FINAL",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/SANGEET_REEL_KD_CREATION_FINAL_.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/SANGEET_REEL_KD_CREATION_FINAL_.mp4",
    "description": "SANGEET REEL KD CREATION FINAL — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-14",
    "folderId": "reel",
    "title": "SAVE THE DATE DHAWAL KD Creation",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/SAVE_THE_DATE_DHAWAL_KD_Creation.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/SAVE_THE_DATE_DHAWAL_KD_Creation.mp4",
    "description": "SAVE THE DATE DHAWAL KD Creation — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-reel-15",
    "folderId": "reel",
    "title": "WEDDING REEL KD CREATION",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "9:16 Vertical Reel",
    "duration": "00:50",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "9:16 Mobile Cut",
      "Beat Sync",
      "Punchy Bass",
      "Color Pop"
    ],
    "thumbnail": "/assets/video-thumbnails/Reel/WEDDING_REEL_KD_CREATION.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Reel/WEDDING_REEL_KD_CREATION.mp4",
    "description": "WEDDING REEL KD CREATION — Official post-production cut curated under Reel.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-teaser-1",
    "folderId": "teaser",
    "title": "Pre Wedding Teaser",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Teaser/Pre-Wedding_teaser.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Teaser/Pre-Wedding_teaser.mp4",
    "description": "Pre Wedding Teaser — Official post-production cut curated under Teaser.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-teaser-2",
    "folderId": "teaser",
    "title": "TEASER INSTA",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Teaser/TEASER_INSTA.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Teaser/TEASER_INSTA.mp4",
    "description": "TEASER INSTA — Official post-production cut curated under Teaser.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-vehicle-delivery-1",
    "folderId": "vehicle-delivery",
    "title": "CAR DELIVERY00001",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Vehicle_Delivery/CAR_DELIVERY00001.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Vehicle_Delivery/CAR_DELIVERY00001.mp4",
    "description": "CAR DELIVERY00001 — Official post-production cut curated under Vehicle Delivery.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-vehicle-delivery-2",
    "folderId": "vehicle-delivery",
    "title": "CAR DELIVERY00002",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Vehicle_Delivery/CAR_DELIVERY00002.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Vehicle_Delivery/CAR_DELIVERY00002.mp4",
    "description": "CAR DELIVERY00002 — Official post-production cut curated under Vehicle Delivery.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-vehicle-delivery-3",
    "folderId": "vehicle-delivery",
    "title": "CAR DELIVERY00003",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Vehicle_Delivery/CAR_DELIVERY00003.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Vehicle_Delivery/CAR_DELIVERY00003.mp4",
    "description": "CAR DELIVERY00003 — Official post-production cut curated under Vehicle Delivery.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-vehicle-delivery-4",
    "folderId": "vehicle-delivery",
    "title": "CAR DELIVERY00004",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Vehicle_Delivery/CAR_DELIVERY00004.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Vehicle_Delivery/CAR_DELIVERY00004.mp4",
    "description": "CAR DELIVERY00004 — Official post-production cut curated under Vehicle Delivery.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  },
  {
    "id": "proj-vehicle-delivery-5",
    "folderId": "vehicle-delivery",
    "title": "CAR DELIVERY00005",
    "client": "KD Creation Official Client",
    "eventDate": "Cinema Master Edit",
    "aspectRatio": "16:9 4K Master",
    "duration": "02:30",
    "resolution": "4K Ultra HD",
    "software": [
      "DaVinci Resolve Studio 19",
      "Adobe Premiere Pro"
    ],
    "tags": [
      "Multi-Cam Sync",
      "Film Emulation",
      "Dialogue Foley",
      "4K Master"
    ],
    "thumbnail": "/assets/video-thumbnails/Vehicle_Delivery/CAR_DELIVERY00005.jpg",
    "videoUrl": "https://pub-ab2255cdffb74b42b851c495d86cc164.r2.dev/video-portfolio/Vehicle_Delivery/CAR_DELIVERY00005.mp4",
    "description": "CAR DELIVERY00005 — Official post-production cut curated under Vehicle Delivery.",
    "keyFeature": "Master 4K Edit with Color Grading & Sound Design"
  }
];

export const POST_PRODUCTION_STATS = [
  { value: '36+', label: 'Curated Video Edits', sub: 'Crafted with narrative mastery' },
  { value: '4K UHD', label: 'Master Delivery', sub: 'Native ProRes & HDR options' },
  { value: '48h', label: 'Express Teaser Delivery', sub: 'Ready for Instagram & WhatsApp' },
  { value: '10-Bit', label: 'Color Calibrated Grading', sub: 'DaVinci Resolve Studio 19' }
];

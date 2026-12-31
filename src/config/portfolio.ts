/**
 * Centralized Portfolio Configuration for PARREIRA
 * ------------------------------------------------
 * Edit this file to update contact links, social URLs,
 * and published portfolio projects without touching component code.
 */

export type ProjectCategory = 'YOUTUBE' | 'SHORT-FORM' | 'COMMERCIAL' | 'CINEMATIC';

export interface ProjectItem {
  id: string;
  slotCode: string;
  title: string;
  category: ProjectCategory;
  description: string;
  formatLabel: string;
  aspectRatio: '16:9' | '9:16' | '4:5';
  /** Direct MP4 URL, YouTube URL, or Vimeo URL */
  videoUrl: string;
  /** Primary thumbnail image path or URL */
  thumbnailUrl: string;
  /** Optional fallback thumbnail URL if primary thumbnail is unavailable */
  fallbackThumbnailUrl?: string;
  isPlaceholder: boolean;
  /** Pin project to the top of Selected Work */
  isFeatured?: boolean;
  /** Explicit display order among featured projects (1 = first) */
  featuredOrder?: number;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  features: string[];
}

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
}

export const BRAND_CONFIG = {
  name: 'PARREIRA',
  role: 'VIDEO EDITOR',
  logoSrc: '/assets/aistudio/parreira_editor_logo_3523a46d.jpg',
  personalPhotoSrc: '/assets/aistudio/WhatsApp_Image_2026-12-10_at_15.12.18_141392ac.jpeg',
  coverBannerSrc: '/assets/aistudio/parreira_editor_capa_d3e2240f.jfif',
  copyright: '© 2026 PARREIRA. ALL RIGHTS RESERVED.',
  closingPhrase: 'EDIT WITH PURPOSE. TELL STORIES THAT MATTER.',
};

/**
 * Contact & Social Configuration
 */
export const CONTACT_CONFIG = {
  email: 'samuelparreiraxeditor@gmail.com',
  discordHandle: '@samuelparreirax',
  xHandle: '@samuelparreirax',
  xUrl: 'https://x.com/samuelparreirax',
  instagramHandle: '@samuelparreirax',
  instagramUrl: 'https://www.instagram.com/samuelparreirax/',
};

export function getMailtoHref(email: string, subject?: string, body?: string): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${email}${query ? `?${query}` : ''}`;
}

/**
 * Published Portfolio Projects
 * Add new completed edits here. Categories appear automatically when they contain projects (YOUTUBE is always kept visible).
 */
export const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: 'social-media-video-editing',
    slotCode: 'PROJECT 03',
    title: 'Social Media Video Editing',
    category: 'SHORT-FORM',
    description:
      'Vertical social media edit built for retention, sharp pacing, and platform-native storytelling.',
    formatLabel: '9:16 YouTube Shorts',
    aspectRatio: '9:16',
    videoUrl: 'https://www.youtube.com/embed/dcdFsqfcc-c',
    thumbnailUrl: 'https://img.youtube.com/vi/dcdFsqfcc-c/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://img.youtube.com/vi/dcdFsqfcc-c/hqdefault.jpg',
    isPlaceholder: false,
    isFeatured: true,
    featuredOrder: 1,
  },
  {
    id: 'short-form-content-editing',
    slotCode: 'PROJECT 04',
    title: 'Short-Form Content Editing',
    category: 'SHORT-FORM',
    description:
      'Vertical short-form edit focused on crisp pacing, visual hooks, and sound design.',
    formatLabel: '9:16 YouTube Shorts',
    aspectRatio: '9:16',
    videoUrl: 'https://www.youtube.com/embed/VHEJChc7Yuw',
    thumbnailUrl: 'https://img.youtube.com/vi/VHEJChc7Yuw/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://img.youtube.com/vi/VHEJChc7Yuw/hqdefault.jpg',
    isPlaceholder: false,
    isFeatured: true,
    featuredOrder: 2,
  },
  {
    id: 'short-form-video-editing-w7bLc_kDzE0',
    slotCode: 'PROJECT 05',
    title: 'Short-Form Video Editing',
    category: 'SHORT-FORM',
    description:
      'Vertical short-form edit crafted with engaging pacing, clean cuts, and sound design.',
    formatLabel: '9:16 YouTube Shorts',
    aspectRatio: '9:16',
    videoUrl: 'https://www.youtube.com/embed/w7bLc_kDzE0',
    thumbnailUrl: 'https://img.youtube.com/vi/w7bLc_kDzE0/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://img.youtube.com/vi/w7bLc_kDzE0/hqdefault.jpg',
    isPlaceholder: false,
    isFeatured: true,
    featuredOrder: 3,
  },
  {
    id: 'short-form-video-editing-0ExSkGfKTVk',
    slotCode: 'PROJECT 06',
    title: 'Short-Form Video Editing',
    category: 'SHORT-FORM',
    description:
      'Vertical short-form edit crafted with clean pacing, engaging cuts, and sound design.',
    formatLabel: '9:16 YouTube Shorts',
    aspectRatio: '9:16',
    videoUrl: 'https://www.youtube.com/embed/0ExSkGfKTVk',
    thumbnailUrl: 'https://img.youtube.com/vi/0ExSkGfKTVk/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://img.youtube.com/vi/0ExSkGfKTVk/hqdefault.jpg',
    isPlaceholder: false,
    isFeatured: true,
    featuredOrder: 4,
  },
  {
    id: 'youtube-shorts-editing-cZXrhF9pWSI',
    slotCode: 'PROJECT 07',
    title: 'YouTube Shorts Editing',
    category: 'SHORT-FORM',
    description:
      'Vertical YouTube Shorts edit crafted with sharp pacing, clean cuts, and sound design.',
    formatLabel: '9:16 YouTube Shorts',
    aspectRatio: '9:16',
    videoUrl: 'https://www.youtube.com/embed/cZXrhF9pWSI',
    thumbnailUrl: 'https://img.youtube.com/vi/cZXrhF9pWSI/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://img.youtube.com/vi/cZXrhF9pWSI/hqdefault.jpg',
    isPlaceholder: false,
    isFeatured: true,
    featuredOrder: 5,
  },
  {
    id: 'youtube-video-editing-K3oZGNvv2p8',
    slotCode: 'PROJECT 08',
    title: 'YouTube Video Editing',
    category: 'YOUTUBE',
    description:
      'Long-form YouTube edit crafted with clean pacing, visual storytelling, and sound design.',
    formatLabel: '16:9 YouTube Edit',
    aspectRatio: '16:9',
    videoUrl: 'https://www.youtube.com/embed/K3oZGNvv2p8',
    thumbnailUrl: 'https://img.youtube.com/vi/K3oZGNvv2p8/maxresdefault.jpg',
    fallbackThumbnailUrl: 'https://img.youtube.com/vi/K3oZGNvv2p8/hqdefault.jpg',
    isPlaceholder: false,
    isFeatured: false,
  },
];

export const PORTFOLIO_CATEGORIES: Array<'ALL' | ProjectCategory> = [
  'ALL',
  'YOUTUBE',
  'SHORT-FORM',
  'COMMERCIAL',
  'CINEMATIC',
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'youtube-editing',
    index: '01',
    title: 'YouTube Video Editing',
    description:
      'Engaging long-form videos with professional pacing, storytelling, sound design, and visual elements designed to keep viewers watching.',
    features: [
      'Long-form editing',
      'Storytelling and pacing',
      'Sound design',
      'Motion graphics',
      'Color correction',
    ],
  },
  {
    id: 'short-form-content',
    index: '02',
    title: 'Short-Form Content',
    description:
      'Attention-grabbing vertical videos designed for modern social platforms and fast-moving audiences.',
    features: [
      'Instagram Reels',
      'TikTok videos',
      'YouTube Shorts',
      'Dynamic captions',
      'Fast-paced editing',
    ],
  },
  {
    id: 'commercial-creative-editing',
    index: '03',
    title: 'Commercial & Creative Editing',
    description:
      'Professional visual content that brings brands, products, and creative ideas to life.',
    features: [
      'Brand videos',
      'Promotional content',
      'Cinematic editing',
      'Visual storytelling',
      'Social media advertisements',
    ],
  },
];

export const SKILLS_LIST: string[] = [
  'Adobe Premiere Pro',
  'Video Editing',
  'Storytelling',
  'Sound Design',
  'Color Correction',
  'Motion Graphics',
];

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'THE BRIEF',
    description: 'Understanding your vision, goals, audience, and creative direction.',
  },
  {
    number: '02',
    title: 'THE EDIT',
    description: 'Transforming your footage into a polished and engaging visual story.',
  },
  {
    number: '03',
    title: 'FEEDBACK',
    description: 'Refining the edit based on your feedback and creative preferences.',
  },
  {
    number: '04',
    title: 'FINAL DELIVERY',
    description: 'Delivering the finished project, ready for your audience.',
  },
];

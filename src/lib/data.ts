// src/lib/data.ts

import { Platform, QualifyItem } from "../types";

export const PLATFORMS: Platform[] = [
  {
    id: "ig",
    name: "Instagram",
    icon: "📸",
    desc: "Food, lifestyle, beauty",
    tips: 'Search #[city][niche] hashtags • Look for missing "link in bio" • Check story activity',
  },
  {
    id: "fb",
    name: "Facebook",
    icon: "👥",
    desc: "Local business pages",
    tips: "Search Facebook Business pages • Check 'About' for missing website • Look at last post date",
  },
  {
    id: "li",
    name: "LinkedIn",
    icon: "💼",
    desc: "B2B, services, agencies",
    tips: "Search company pages with <10 employees • Filter by industry • Connection request before pitch",
  },
  {
    id: "tt",
    name: "TikTok",
    icon: "🎵",
    desc: "Food, fashion, entertainment",
    tips: "Search niche keywords • Viral posts but no link = hot lead • Check if they reply to comments",
  },
  {
    id: "tw",
    name: "Twitter/X",
    icon: "🐦",
    desc: "Tech, media, consultants",
    tips: 'Search "[niche] [city]" • Look for pinned posts with no website • Engage before DMing',
  },
  {
    id: "gm",
    name: "Google Maps",
    icon: "📍",
    desc: "All local businesses",
    tips: "Search niche in city • No website button = instant lead • Find their social to DM",
  },
  {
    id: "yt",
    name: "YouTube",
    icon: "▶️",
    desc: "Education, coaching, food",
    tips: "Search niche channels • Check description for no website • Message via About tab",
  },
  {
    id: "wa",
    name: "WhatsApp",
    icon: "💬",
    desc: "Local markets, trades",
    tips: "Find number on Google Maps or Facebook • Very short messages only • Personal feel",
  },
];

export const NICHES: string[] = [
  "Restaurant",
  "Cafe",
  "Bar / Lounge",
  "Bakery",
  "Food truck",
  "Hair salon",
  "Barber shop",
  "Nail salon",
  "Spa / Wellness",
  "Gym / Fitness",
  "Yoga studio",
  "Photographer",
  "Event planner",
  "Wedding vendor",
  "Real estate agent",
  "Law firm",
  "Accountant",
  "Dentist",
  "Clinic / Doctor",
  "Boutique / Fashion",
  "Jewellery",
  "Interior design",
  "Landscaping",
  "Cleaning service",
  "Catering",
  "Music artist",
  "Coach / Consultant",
  "Auto / Mechanic",
  "Pet services",
  "Florist",
];

export const QUALIFY_BASE: QualifyItem[] = [
  { q: "No website in bio / listing", w: 2 },
  { q: "Posted / active in last 2 weeks", w: 2 },
  { q: "Replies to comments or messages", w: 1 },
  { q: "Has a real following (300+)", w: 1 },
  { q: "Local / independent (not a chain)", w: 1 },
  { q: "Good content but unprofessional online presence", w: 1 },
  { q: "Contact info visible (phone/address)", w: 1 },
];

export const QUALIFY_EXTRA: Record<string, QualifyItem[]> = {
  LinkedIn: [
    { q: "Company page has <20 employees", w: 1 },
    { q: "No company website listed", w: 2 },
    { q: "Decision maker visible (owner/director)", w: 1 },
  ],
  "Google Maps": [
    { q: '"Website" button missing from listing', w: 2 },
    { q: "Has photos but looks unmanaged", w: 1 },
    { q: "Responds to reviews", w: 1 },
  ],
  TikTok: [
    { q: "Has viral content (10k+ views)", w: 1 },
    { q: "No link in bio", w: 2 },
    { q: "Consistent posting schedule", w: 1 },
  ],
};

export const DM_PLATFORMS: string[] = [
  "Instagram DM",
  "Facebook Messenger",
  "LinkedIn message",
  "Twitter/X DM",
  "TikTok DM",
  "WhatsApp (cold)",
  "Email",
];

export const QUALIFY_PLATFORMS: string[] = [
  "Instagram",
  "Facebook",
  "LinkedIn",
  "Twitter/X",
  "TikTok",
  "Google Maps",
];

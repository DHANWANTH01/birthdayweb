/**
 * ✿ SCRAPBOOK EDITABLE CONTENT BRIDGE ✿
 *
 * NOTE: All website content is now centralized in:
 * 👉 `src/data/birthdayContent.js`
 *
 * This file re-exports everything from `src/data/birthdayContent` to maintain
 * 100% backwards-compatibility with existing scrapbook components.
 */

import { birthdayContent } from "@/data/birthdayContent";

export const FRIEND_NAME = birthdayContent.home.recipientName;

export const MUSIC_SRC: string = birthdayContent.music.musicSrc;

export const photos = {
  m1: "/images/placeholders/memory-1.jpg",
  m2: "/images/placeholders/memory-2.jpg",
  m3: "/images/placeholders/memory-3.jpg",
  m4: "/images/placeholders/memory-4.jpg",
  germanShepherd: birthdayContent.home.germanShepherd.image || "/images/placeholders/german-shepherd.jpg",
  friendshipPhotos: birthdayContent.home.polaroids.right.image || "/images/placeholders/friendship-photo-2.jpg",
};

export const dogFeature = {
  photo: birthdayContent.home.germanShepherd.image || photos.germanShepherd,
  alt: birthdayContent.home.germanShepherd.alt,
  badge: birthdayContent.home.germanShepherd.badge,
  caption: birthdayContent.home.germanShepherd.caption,
  subcaption: birthdayContent.home.germanShepherd.subcaption,
  washiTape: "peach" as const,
};

export const intro = {
  stampLabel: birthdayContent.home.stamp.title,
  stampDate: birthdayContent.home.stamp.subtitle,
  whisper: birthdayContent.home.introWhisper,
  subtitle: birthdayContent.home.description,
  button: birthdayContent.home.ctaButtonText,
};

export const note = {
  eyebrow: birthdayContent.chapterZero.eyebrow,
  heading: birthdayContent.chapterZero.heading,
  body: birthdayContent.chapterZero.body,
  bodyPlaceholder: birthdayContent.chapterZero.messagePlaceholder,
  photo: birthdayContent.chapterZero.photo || photos.m1,
  annotation: birthdayContent.chapterZero.photoCaption,
  footerBanner: birthdayContent.chapterZero.footerBanner,
};

export type GalleryItem = {
  id: string;
  src: string | null;
  alt: string;
  caption: string;
  orientation: "portrait" | "landscape" | "square";
  washiTape: "blush" | "cream" | "lavender" | "peach" | "gold";
  rotation: string;
  note?: string | undefined;
  isDog?: boolean;
};

export const gallery: GalleryItem[] = birthdayContent.scrapbook.memories.map((m) => ({
  id: m.id,
  src: m.src,
  alt: m.alt,
  caption: m.caption,
  orientation: m.orientation,
  washiTape: (m.washiTape === "pink" ? "blush" : m.washiTape === "orange" ? "peach" : m.washiTape) as any,
  rotation: m.rotation,
  ...(m.note ? { note: m.note } : {}),
}));

export const timeline = birthdayContent.timeline.chapters.map((ch) => ({
  chapter: ch.chapter,
  title: ch.title,
  text: ch.text,
  photo: ch.photo,
  dateBadge: ch.dateBadge,
  note: ch.note,
}));

export const interactiveNotes = birthdayContent.reasons.notes.map((n) => ({
  front: n.title,
  back: n.backText,
  color: n.washi === "gold" ? "bg-butter/70" : n.washi === "peach" ? "bg-peach-soft" : "bg-blush-soft",
  tapeColor: (n.washi === "pink" ? "blush" : n.washi) as any,
}));

export const letter = {
  envelopeNote: birthdayContent.secretLetter.lockedSubtitle,
  waxSealText: "OPEN ME",
  button: birthdayContent.secretLetter.unlockButtonText,
  greeting: birthdayContent.secretLetter.greeting,
  paragraphs: birthdayContent.secretLetter.paragraphs,
  signoff: birthdayContent.secretLetter.signoff,
  signature: birthdayContent.secretLetter.bottomNote,
};

export const littleSurprises = {
  envelopeLabel: birthdayContent.littleSurprises.envelopeLabel,
  envelopeNote: birthdayContent.littleSurprises.envelopeNote,
  cardFront: birthdayContent.littleSurprises.cardFront,
  cardBack: birthdayContent.littleSurprises.cardBack,
  cardPhoto: birthdayContent.littleSurprises.cardPhoto,
};

export const surprise = {
  teaser: "one last birthday tradition ✨",
  instruction: birthdayContent.secretSurprise.instruction,
  button: birthdayContent.secretSurprise.makeWishButtonText,
  revealTitle: `Happy Birthday, ${FRIEND_NAME}!`,
  revealSubtitle: birthdayContent.secretSurprise.fairyModal.tagline,
  revealBody: birthdayContent.secretSurprise.fairyModal.whisperQuote,
};

export const finale = {
  photo: photos.m3,
  heading: birthdayContent.finale.heading,
  text: birthdayContent.finale.treasuredMemoriesSubtitle,
  lastNote: birthdayContent.finale.closingSweetMessage,
  heartsButton: birthdayContent.finale.sendLoveButtonText,
  heartsMessage: `Happy Birthday, ${FRIEND_NAME}. You are loved beyond words.`,
};

export default {
  FRIEND_NAME,
  MUSIC_SRC,
  photos,
  dogFeature,
  intro,
  note,
  gallery,
  timeline,
  interactiveNotes,
  letter,
  littleSurprises,
  surprise,
  finale,
};

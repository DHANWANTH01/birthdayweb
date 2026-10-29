/**
 * ✿ EDIT EVERYTHING HERE ✿
 * All words, photos and music for the birthday site live in this file.
 * To use your own photos: drop them in src/assets/ and change the imports below.
 * To add music: put an mp3 at public/music/our-song.mp3
 */
import m1 from "@/assets/memory-1.jpg";
import m2 from "@/assets/memory-2.jpg";
import m3 from "@/assets/memory-3.jpg";
import m4 from "@/assets/memory-4.jpg";

export const FRIEND_NAME = "Bestie";
/** ♪ Put your song at public/music/our-song.mp3. The music button only appears once that file exists. */
export const MUSIC_SRC = "/music/our-song.mp3";

export const photos = { m1, m2, m3, m4 };

export const intro = {
  whisper: "psst… someone made something for you ♡",
  subtitle: "If I could wrap up all our memories, I think they would look a little like this.",
  button: "Open your little world →",
};

export const note = {
  heading: "To my favourite human ♡",
  body: "Some people just make life a little brighter without even trying. You're one of those people. So I made this tiny corner of the internet just for you, filled with a few memories, a little birthday magic, and lots of love.",
  photo: m1,
  annotation: "look at us ♡",
};

export type GalleryItem = { src: string; alt: string; caption: string; orientation: "portrait" | "landscape" };

export const gallery: GalleryItem[] = [
  { src: m1, alt: "Two friends laughing at sunset", caption: "a little moment I never want to forget", orientation: "portrait" },
  { src: m2, alt: "Iced coffees and pastries at a café", caption: "our usual table ☕", orientation: "landscape" },
  { src: m3, alt: "Two friends holding hands on the beach at sunset", caption: "one of my favourite memories", orientation: "landscape" },
  { src: m4, alt: "Mirror selfie with birthday balloons", caption: "we really thought we were normal 😂", orientation: "portrait" },
  { src: m2, alt: "Café date details", caption: "this day was chaos ♡", orientation: "landscape" },
  { src: m1, alt: "Golden hour together", caption: "more memories with you, please", orientation: "portrait" },
];

export const timeline = [
  { label: "chapter one", title: "The beginning ♡", text: "Write about how you two first met here — the place, the moment, the first thing you noticed.", photo: m2, note: "who knew?" },
  { label: "chapter two", title: "the day we couldn't stop laughing", text: "Replace this with that one story you still bring up all the time.", photo: m4, note: "still not over it" },
  { label: "chapter three", title: "our little adventures", text: "A trip, a late-night drive, a spontaneous plan — add your favourite adventure here.", photo: m3, note: "again soon?" },
  { label: "chapter four", title: "the memories that became stories", text: "The inside jokes and moments that only the two of you understand.", photo: null, note: "" },
  { label: "always", title: "and so many more to come", text: "This part is still being written. Here's to every chapter ahead.", photo: m1, note: "to be continued…" },
];

export const notes = [
  { front: "your laugh", back: "It's honestly my favourite sound. It makes everything feel lighter.", color: "bg-blush" },
  { front: "your kindness", back: "You're kind even when no one is watching. I notice, always.", color: "bg-butter" },
  { front: "our ridiculous conversations", back: "Nobody else would understand half of them, and that's the best part.", color: "bg-lavender" },
  { front: "how you make hard days easier", back: "Thank you for showing up, every single time.", color: "bg-mint" },
  { front: "ordinary moments, made memorable", back: "Even doing nothing with you turns into a story.", color: "bg-peach" },
  { front: "all the little things", back: "There are too many to fit on a sticky note. That's how special you are.", color: "bg-blush" },
];

export const surprise = {
  teaser: "okay… one last little surprise ✨",
  instruction: "Close your eyes. Make a wish.",
  button: "Make a wish! ♡",
  reveal: `Happy Birthday, ${FRIEND_NAME}!`,
  revealSub: "I hope every single wish comes true this year.",
};

export const letter = {
  envelopeNote: "for you, always ♡",
  button: "Open your letter",
  greeting: `Dear ${FRIEND_NAME},`,
  paragraphs: [
    "I hope this new year of your life brings you the kind of happiness that stays, the kind of laughter that makes your stomach hurt, and the kind of memories you'll smile about years from now.",
    "Thank you for being part of my world and for all the little moments that make our friendship what it is.",
    "You deserve so many beautiful things, and I hope this year brings you closer to every one of them.",
    "[✎ Write one real memory here — the moment you think of first when you think of her.]",
    "No matter how busy life gets, I hope we always find new things to laugh about and new memories to look back on.",
    "Happy Birthday, you wonderful human. Never forget how special you are. ♡",
  ],
  signoff: "With lots of love,",
  signature: "Your favourite person.",
};

/** Little surprises: a mini envelope and a flip card. Lines in [brackets] are placeholders for you. */
export const littleSurprises = {
  envelopeLabel: "a tiny note ✉",
  envelopeNote: "You're stuck with me for another year. Sorry, not sorry ♡",
  cardFront: "a memory I'll never forget",
  cardBack: "[✎ write a one-line memory only the two of you would understand]",
  cardPhoto: m4,
};

export const finale = {
  photo: m3,
  heading: "Happy Birthday, once again ♡",
  text: "Here's to more laughter, more adventures, more ridiculous conversations, and a thousand more little memories together.",
  last: "I'm really glad you're in my world.",
  heartsButton: "one more thing ♡",
  heartsMessage: `Happy Birthday, ${FRIEND_NAME}. You are so loved.`,
};

/**
 * ============================================================================
 * 🎂 CENTRALIZED BIRTHDAY CONTENT CONFIGURATION (TypeScript & IDE Support)
 * ============================================================================
 *
 * For non-technical editing without TypeScript, you can edit:
 * 👉 src/data/birthdayContent.js
 *
 * Both files share the exact same clean, structured format.
 */

import { birthdayContent as rawContent } from "./birthdayContent.js";

export type WashiVariant = "pink" | "orange" | "blush" | "cream" | "gold" | "lavender" | "peach";

export interface PolaroidPhotoConfig {
  image: string | null;
  caption: string;
  alt: string;
  washiTape: WashiVariant;
}

export interface GalleryPhotoItem {
  image: string;
  caption: string;
}

export interface ChocolateItem {
  id: number;
  name: string;
  brand: string;
  tier: number;
  image: string;
  tagColor: string;
}

export interface ScrapbookMemoryItem {
  id: string;
  src: string | null;
  alt: string;
  caption: string;
  orientation: "portrait" | "landscape" | "square";
  washiTape: WashiVariant;
  rotation: string;
  note?: string;
}

export interface TimelineChapter {
  chapter: string;
  title: string;
  text: string;
  photo: string | null;
  dateBadge: string;
  note: string;
}

export interface ReasonNote {
  id: number;
  title: string;
  type: string;
  badge: string;
  frontText: string;
  backText: string;
  rotation: string;
  washi: WashiVariant;
}

export interface FinaleMemoryItem {
  src: string;
  caption: string;
  date: string;
  tape: WashiVariant;
  tilt: string;
}

export interface BirthdayContent {
  website: {
    browserTitle: string;
    metaDescription: string;
    ogTitle: string;
    ogDescription: string;
    headerBadge: string;
    navigation: {
      welcome: string;
      favHuman: string;
      scrapbook: string;
      chapters: string;
      reasons: string;
      letter: string;
      surprise: string;
    };
    notFound: {
      code: string;
      title: string;
      message: string;
      buttonText: string;
    };
    errorPage: {
      title: string;
      message: string;
      retryButtonText: string;
      homeButtonText: string;
    };
  };

  entrance: {
    pin: string;
    welcomeHeading: string;
    instructions: string;
    errorMessage: string;
    successMessage: string;
    unlockButtonText: string;
    keypadClearText: string;
  };

  openingHeartAndVideo: {
    glowingHeartHeading: string;
    glowingHeartSubtitle: string;
    arrowHelperBadge: string;
    videoSrc: string;
    soundOnLabel: string;
    soundOffLabel: string;
    replayButtonText: string;
    continueButtonText: string;
    errorHeading: string;
    errorSubtitle: string;
    errorButtonText: string;
    cinematicMessage: string;
  };

  home: {
    recipientName: string;
    headingLine1: string;
    headingRecipient: string;
    headingEmojis: string;
    introWhisper: string;
    description: string;
    dedicatedMessage: string;
    ctaButtonText: string;
    footerMessage: string;
    stamp: {
      title: string;
      subtitle: string;
    };
    germanShepherd: {
      name: string;
      collarTagText: string;
      image: string | null;
      alt: string;
      badge: string;
      caption: string;
      subcaption: string;
      toyText: string;
      isCustomPhoto?: boolean;
    };
    giftBox: {
      image: string;
      alt: string;
    };
    polaroids: {
      left: PolaroidPhotoConfig;
      right: PolaroidPhotoConfig;
    };
  };

  chocolateHamper: {
    badge: string;
    title: string;
    subtitle: string;
    hamperNoteHeading: string;
    hamperNoteText: string;
    continueButtonText: string;
    chocolates: ChocolateItem[];
  };

  introCake: {
    badge: string;
    litHeading: string;
    litSubtitle: string;
    blownHeading: string;
    blownSubtitle: string;
    blowButtonText: string;
  };

  chapterZero: {
    eyebrow: string;
    heading: string;
    body: string;
    messagePlaceholder: string;
    photo: string | null;
    photoCaption: string;
    footerBanner: string;
  };

  scrapbook: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addMemoriesCardLabel: string;
    addMemoriesCardSubtitle: string;
    memories: ScrapbookMemoryItem[];
  };

  timeline: {
    eyebrow: string;
    title: string;
    subtitle: string;
    chapters: TimelineChapter[];
    closingBanner?: {
      title: string;
      subtitle: string;
    };
  };

  reasons: {
    eyebrow: string;
    title: string;
    subtitle: string;
    bottomBarText: string;
    notes: ReasonNote[];
  };

  littleSurprises: {
    eyebrow: string;
    title: string;
    subtitle: string;
    envelopeLabel: string;
    envelopeNote: string;
    cardFront: string;
    cardBack: string;
    cardPhoto: string;
  };

  secretLetter: {
    pin: string;
    lockedHeading: string;
    lockedSubtitle: string;
    errorMessage: string;
    unlockButtonText: string;
    reLockTestButtonText: string;
    greeting: string;
    paragraphs: string[];
    signoff: string;
    bottomNote: string;
    bottomSubtext: string;
    polaroid: {
      image: string;
      caption: string;
      alt: string;
    };
  };

  secretSurprise: {
    sectionTitle: string;
    instruction: string;
    wishedInstruction: string;
    makeWishButtonText: string;
    wishMadeButtonText: string;
    fairyModal: {
      badge: string;
      whisperQuote: string;
      tagline: string;
      makeAnotherWishButtonText: string;
      revealGrandGiftButtonText: string;
    };
    grandGiftModal: {
      badge: string;
      title: string;
      subtitle: string;
      image: string;
      bottomTagText: string;
      makeAnotherWishButtonText: string;
      closeButtonText: string;
    };
  };

  finale: {
    heading: string;
    subtitleClosed: string;
    subtitleOpened: string;
    dogTagText: string;
    treasuredMemoriesTitle: string;
    treasuredMemoriesSubtitle: string;
    memories: FinaleMemoryItem[];
    addMoreMemoriesTitle: string;
    addMoreMemoriesDescription: string;
    closingSweetMessage: string;
    sendLoveButtonText: string;
    sendLoveFeedback: string;
    littleMoreLoveButtonText: string;
    closeBoxButtonText: string;
    backToTopButtonText: string;
  };

  aLittleMoreLove: {
    screen1: {
      heading: string;
      subtitle: string;
      buttonText: string;
    };
    screen2: {
      heading: string;
      message: string;
      buttonText: string;
    };
    screen3: {
      heading: string;
      message: string;
      buttonText: string;
    };
    screen4: {
      heading: string;
      message: string;
      buttonText: string;
    };
    letter: {
      envelopePrompt: string;
      letterHeading: string;
      paragraphs: string[];
      signature: string;
      buttonText: string;
    };
    gallery: {
      heading: string;
      subtitle: string;
      quote: string;
      buttonText: string;
      photos: GalleryPhotoItem[];
    };
    finalScreen: {
      heading: string;
      message: string;
      replayButtonText: string;
      closeButtonText: string;
      nextButtonText?: string;
    };
    screen8?: {
      heading: string;
      message: string;
      loveSignOff: string;
      yesButtonText: string;
      noButtonText: string;
      yesHeading: string;
      yesMessage: string;
      noMessage: string;
      songsSectionTitle: string;
      songs: {
        id: string;
        title: string;
        src: string;
      }[];
      replayButtonText: string;
      closeButtonText: string;
    };
  };

  music: {
    musicSrc: string;
    playingLabel: string;
    pausedLabel: string;
  };

  // Backwards compatibility properties
  recipientName: string;
  heading: { line1: string; line2: string };
  introMessage: string;
  birthdayDescription: string;
  buttonText: string;
  footerMessage: string;
  stamp: { title: string; subtitle: string };
  germanShepherd: {
    name: string;
    collarTagText: string;
    image: string | null;
    alt: string;
    badge: string;
    caption: string;
    subcaption: string;
    toyText: string;
    isCustomPhoto?: boolean;
  };
  giftBox: { image: string; alt: string };
  friendshipPhotos: { left: PolaroidPhotoConfig; right: PolaroidPhotoConfig };
  screen1: { heading: string; subtitle: string; buttonText: string };
  screen2: { heading: string; message: string; buttonText: string };
  screen3: { heading: string; message: string; buttonText: string };
  screen4: { heading: string; message: string; buttonText: string };
  letter: { envelopePrompt: string; letterHeading: string; paragraphs: string[]; signature: string; buttonText: string };
  gallery: { heading: string; subtitle: string; quote: string; buttonText: string; photos: GalleryPhotoItem[] };
  finalScreen: { heading: string; message: string; replayButtonText: string; closeButtonText: string };
}

export const birthdayContent = rawContent as BirthdayContent;

export const {
  website,
  entrance,
  openingHeartAndVideo,
  home,
  chocolateHamper,
  introCake,
  chapterZero,
  scrapbook,
  timeline,
  reasons,
  littleSurprises,
  secretLetter,
  secretSurprise,
  finale,
  aLittleMoreLove,
  music,
} = birthdayContent;

// Named shortcuts
export const recipientName = birthdayContent.home.recipientName;
export const heading = {
  line1: birthdayContent.home.headingLine1,
  line2: birthdayContent.home.headingRecipient,
};
export const introMessage = birthdayContent.home.introWhisper;
export const birthdayDescription = birthdayContent.home.description;
export const buttonText = birthdayContent.home.ctaButtonText;
export const footerMessage = birthdayContent.home.footerMessage;
export const stamp = birthdayContent.home.stamp;
export const germanShepherd = birthdayContent.home.germanShepherd;
export const giftBox = birthdayContent.home.giftBox;
export const friendshipPhotos = birthdayContent.home.polaroids;

export const screen1 = birthdayContent.aLittleMoreLove.screen1;
export const screen2 = birthdayContent.aLittleMoreLove.screen2;
export const screen3 = birthdayContent.aLittleMoreLove.screen3;
export const screen4 = birthdayContent.aLittleMoreLove.screen4;
export const letter = birthdayContent.aLittleMoreLove.letter;
export const gallery = birthdayContent.aLittleMoreLove.gallery;
export const finalScreen = birthdayContent.aLittleMoreLove.finalScreen;

export default birthdayContent;

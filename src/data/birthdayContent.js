// =============================================================================
//               🎂 COMPLETE BIRTHDAY WEBSITE CONTENT SYSTEM 🎂
// =============================================================================
//
// Welcome! You can edit ALL text, messages, photographs, letter paragraphs,
// and surprise details for the ENTIRE birthday website right here in this ONE file.
// You do NOT need to understand React, CSS, or JavaScript.
//
// 💡 TIPS FOR EDITING:
// - Keep your text inside quotes: "Your text here"
// - You can freely use emojis: 🎂 ✨ 💖 🥺 🐾 🌍 ♾️ ♡ 💙
// - For lists of paragraphs or items, keep each item inside quotes followed by a comma
// - To use your own photographs:
//     1. Drop your image into `public/images/birthday-memories/` (or `public/images/`)
//     2. Put its filename or path in the corresponding field below (e.g. "my-photo.jpg" or "/images/my-photo.jpg")
//
// =============================================================================

export const birthdayContent = {
  // ===========================================================================
  // SECTION 1: GLOBAL WEBSITE SETTINGS & NAVIGATION
  // ===========================================================================
  website: {
    // Browser tab title
    browserTitle: "A Scrapbook Made Just for You ♡ — Happy Birthday, Maya",
    // Meta description for search engines and sharing cards
    metaDescription: "A handcrafted digital birthday scrapbook full of cherished fictional memories, heartfelt notes, a wish, and a letter.",
    ogTitle: "Happy Birthday, Maya! ♡",
    ogDescription: "A little handmade digital world created just for a fictional birthday celebration.",
    // Header banner text shown in top navigation bar
    headerBadge: "✿ A DIGITAL SCRAPBOOK FOR MAYA ✿",
    // Navigation bar links
    navigation: {
      welcome: "Welcome",
      favHuman: "To My Fav Human",
      scrapbook: "Scrapbook",
      chapters: "Chapters",
      reasons: "Reasons You're Loved",
      letter: "Secret Letter",
      surprise: "Make a Wish",
    },
    // 404 Page Not Found screen content
    notFound: {
      code: "404",
      title: "Page not found",
      message: "The page you're looking for doesn't exist or has been moved.",
      buttonText: "Go home",
    },
    // Generic error boundary screen content
    errorPage: {
      title: "This page didn't load",
      message: "Something went wrong on our end. You can try refreshing or head back home.",
      retryButtonText: "Try again",
      homeButtonText: "Go home",
    },
  },

  // ===========================================================================
  // SECTION 2: ENTRANCE / PIN SCREEN (Stage 1 of Opening Experience)
  // ===========================================================================
  entrance: {
    // 4-digit secret entrance code (Do NOT change without letting the recipient know)
    pin: "1126",
    welcomeHeading: "A Little Surprise Awaits You...",
    instructions: "Enter the 4-digit secret code to unlock your special surprise ♡",
    errorMessage: "Oops! That's not the secret code ♡ Try again",
    successMessage: "Code Accepted! Opening your surprise... ✨",
    unlockButtonText: "Unlock Surprise ✨ →",
    keypadClearText: "Clear",
  },

  // ===========================================================================
  // SECTION 3: OPENING VIDEO & INTRO (REMOVED — direct PIN -> Main Site flow)
  // ===========================================================================
  openingHeartAndVideo: {
    glowingHeartHeading: "",
    glowingHeartSubtitle: "",
    arrowHelperBadge: "",
    videoSrc: "",
    soundOnLabel: "Sound On",
    soundOffLabel: "Sound Off",
    replayButtonText: "Replay",
    continueButtonText: "Continue to Scrapbook ♡ →",
    errorHeading: "",
    errorSubtitle: "",
    errorButtonText: "Enter Scrapbook ✨ →",
    cinematicMessage: "",
  },

  // ===========================================================================
  // SECTION 4: MAIN LANDING / HERO PAGE
  // ===========================================================================
  home: {
    // Celebrant name (fictional dummy)
    recipientName: "Maya",

    // Central Heart Main Birthday Greeting
    headingLine1: "Happiest Birthday,",
    headingRecipient: "Maya!",
    headingEmojis: "",

    // Upper Whisper Message
    introWhisper: "pst… someone made something fun for you ♡",

    // Scrapbook subtitle
    description: "A handmade digital scrapbook filled with sunny memories, little notes, warm wishes, and a cheerful furry best friend.",

    // Dedicated sweet closing line under heart
    dedicatedMessage: "Made with smiles, just for you, Maya ♡",

    // Main Call to Action Button
    ctaButtonText: "Open Your Surprise →",

    // Footer note under button
    footerMessage: "made with lots of smiles ♡",

    // Special Edition Stamp (Top-Right)
    stamp: {
      title: "SPECIAL EDITION",
      subtitle: "EST. MEMORIES",
    },

    // Buddy the German Shepherd (Bottom-Left, fictional)
    germanShepherd: {
      name: "Buddy",
      collarTagText: "Buddy",
      image: "/images/placeholders/german-shepherd-clean.png",
      alt: "German Shepherd sitting on a soft pink knitted blanket holding a heart cushion with a small crown above its head",
      badge: "Honorary Bestie 🐾",
      caption: "our favourite adventure partner 🐾",
      subcaption: "always keeping watch & sharing love",
      toyText: "Best Pup ♡",
      isCustomPhoto: false,
    },

    // Pink Gift Box (Bottom-Right)
    giftBox: {
      image: "/images/placeholders/gift-box-clean.png",
      alt: "Pink wrapped birthday gift box with satin ribbon and paw-print heart tag",
    },

    // Upper-Left and Upper-Right Tilted Friendship Polaroids
    polaroids: {
      left: {
        image: "/images/placeholders/memory-1.jpg",
        caption: "golden hour with you ♡",
        alt: "Two friends smiling together at golden hour",
        washiTape: "pink",
      },
      right: {
        image: "/images/placeholders/memory-3.jpg",
        caption: "our favourite story ↗",
        alt: "Two friends walking hand in hand by the ocean at sunset",
        washiTape: "orange",
      },
    },
  },

  // ===========================================================================
  // SECTION 5: CHOCOLATE HAMPER EXPERIENCE
  // ===========================================================================
  chocolateHamper: {
    badge: "Luxury Birthday Hamper",
    title: "A Sweet Surprise Just for You! 🍫",
    subtitle: "6 hand-crafted chocolate treasures selected with love",
    hamperNoteHeading: "The Sweetest Birthday Treat ♡",
    hamperNoteText: "Each chocolate is a reminder of how sweet and wonderful life is with you in it. You deserve all the sweetest things today and always! ♡",
    continueButtonText: "Continue to Birthday Cake 🎂 →",

    // 6 Hand-Selected Chocolates
    chocolates: [
      {
        id: 1,
        name: "Cadbury Dairy Milk",
        brand: "Classic Milk Chocolate",
        tier: 1,
        image: "/images/chocolates/cadbury-dairy-milk.jpg",
        tagColor: "#3F1B66",
      },
      {
        id: 2,
        name: "KitKat Crisp Wafer",
        brand: "Crisp Wafer in Milk Chocolate",
        tier: 1,
        image: "/images/chocolates/kitkat.jpg",
        tagColor: "#B71C1C",
      },
      {
        id: 3,
        name: "Ferrero Rocher",
        brand: "Golden Hazelnut Truffles",
        tier: 2,
        image: "/images/chocolates/ferrero-rocher.jpg",
        tagColor: "#B8860B",
      },
      {
        id: 4,
        name: "Cadbury Silk",
        brand: "Velvet Smooth Silk",
        tier: 2,
        image: "/images/chocolates/cadbury-silk.jpg",
        tagColor: "#4A154B",
      },
      {
        id: 5,
        name: "Cadbury 5 Star",
        brand: "Caramel & Nougat Bar",
        tier: 3,
        image: "/images/chocolates/cadbury-5-star.jpg",
        tagColor: "#D87D25",
      },
      {
        id: 6,
        name: "Artisan Heart Praline",
        brand: "Dark Chocolate & 24k Gold",
        tier: 3,
        image: "/images/chocolates/chocolate-heart-praline.jpg",
        tagColor: "#880E4F",
      },
    ],
  },

  // ===========================================================================
  // SECTION 6: INTRO BIRTHDAY CAKE SURPRISE
  // ===========================================================================
  introCake: {
    badge: "The Birthday Centerpiece",
    litHeading: "Make a wish, Maya! ♡",
    litSubtitle: "Take a deep breath, make your birthday wish, and blow the candles!",
    blownHeading: "May all your wishes come true! ♡",
    blownSubtitle: "All your candles are blown with infinite joy and magic ✨",
    blowButtonText: "Blow Candles 🎂",
  },

  // ===========================================================================
  // SECTION 7: CHAPTER ZERO – TO MY FAVOURITE HUMAN
  // ===========================================================================
  chapterZero: {
    eyebrow: "chapter zero : a little note ♡",
    heading: "To My Favourite Human ♡",
    body: "Happy birthday, Maya! Cheers to another wonderful year ahead. Here is to sunny weekend adventures, cozy coffee runs, endless laughs over silly stories, and every bright new milestone waiting around the corner. Wishing you calm mornings, big dreams, and days filled with warmth and good company. ♡",
    messagePlaceholder: "Add your personal message here — write a heartfelt note to open the scrapbook!",
    photo: "/images/placeholders/dummy-birthday-dusk.jpg",
    photoCaption: "Best Vibes ♡",
    footerBanner: "forever one of my favourites ↗ ♡",
  },

  // ===========================================================================
  // SECTION 8: SCRAPBOOK OF MEMORIES GALLERY
  // ===========================================================================
  scrapbook: {
    eyebrow: "treasured moments ♡",
    title: "A Scrapbook of Memories",
    subtitle: "Little snapshots of late-night talks, spontaneous laughs, and memories that mean the world.",
    addMemoriesCardLabel: "Add More Memories ♡",
    addMemoriesCardSubtitle: "tap to add your photo",

    // Scrapbook Polaroid Memories
    memories: [
      {
        id: "g1",
        src: "/images/placeholders/memory-1.jpg",
        alt: "Two friends having fun adventures at sunset",
        caption: "1 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-2",
        note: "golden hour ♡",
      },
      {
        id: "g2",
        src: "/images/placeholders/memory-2.jpg",
        alt: "Cafe dates with delicious drinks and treats",
        caption: "2 ♡",
        orientation: "portrait",
        washiTape: "pink",
        rotation: "rotate-1.5",
      },
      {
        id: "g3",
        src: "/images/placeholders/memory-3.jpg",
        alt: "Beautiful sunset landscape sky",
        caption: "3 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-1",
        note: "breathtaking views ♡",
      },
      {
        id: "g4",
        src: "/images/placeholders/memory-4.jpg",
        alt: "Cozy birthday celebration room with fairy lights and balloons",
        caption: "4 ♡",
        orientation: "portrait",
        washiTape: "pink",
        rotation: "rotate-2",
      },
      {
        id: "g5",
        src: "/images/placeholders/dummy-birthday-dusk.jpg",
        alt: "Warm fairy lights, balloons, and birthday cupcake at dusk",
        caption: "5 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-1.5",
        note: "unforgettable evenings ♡",
      },
      {
        id: "g6",
        src: "/images/placeholders/dummy-beach-sparklers.jpg",
        alt: "Friends holding sparklers on the beach at twilight",
        caption: "6 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-1.5",
        note: "unforgettable evenings ♡",
      },
      {
        id: "g7",
        src: null, // Custom placeholder (+) card
        alt: "Add More Memories",
        caption: "Add More Memories ♡",
        orientation: "portrait",
        washiTape: "pink",
        rotation: "rotate-1",
        note: "tap to add your photo",
      },
    ],
  },

  // ===========================================================================
  // SECTION 9: CHAPTERS OF OUR FRIENDSHIP (Timeline Chapters I - V)
  // ===========================================================================
  timeline: {
    eyebrow: "our journey ♡",
    title: "Chapters of Our Friendship",
    subtitle: "Every year with you has been a story worth telling. Here are five of my favourite chapters.",
    chapters: [
      {
        chapter: "Chapter I",
        title: "How It All Began",
        text: "It all started on a rainy Tuesday afternoon at the neighborhood bakery. Alex and Maya reached for the very last blueberry muffin at the same time, laughed about it over two cups of hot cocoa, and instantly became great friends.",
        photo: "/images/placeholders/memory-2.jpg",
        dateBadge: "The Beginning",
        note: "who would have guessed? ♡",
      },
      {
        chapter: "Chapter II",
        title: "The Day We Couldn't Stop Laughing",
        text: "During a spontaneous weekend picnic with Sam and Riya, a playful breeze swept the entire blanket into a tulip patch. Between chasing napkins and taking goofy photos, everyone laughed until sunset.",
        photo: "/images/placeholders/memory-4.jpg",
        dateBadge: "Pure Joy",
        note: "still laughing about this",
      },
      {
        chapter: "Chapter III",
        title: "Coastal Sunset Drive",
        text: "Windows down, favorite playlist humming softly, and the sky turning shades of peach and rose. We pulled over by the shore just to watch the waves and talk about future adventures.",
        photo: "/images/placeholders/memory-3.jpg",
        dateBadge: "On The Road",
        note: "repeat soon please!",
      },
      {
        chapter: "Chapter IV",
        title: "Quiet Coffee Mornings",
        text: "Some of the best days need no big plans at all — just fresh pastries, warm light streaming through the cafe window, and easy conversations that make every week feel lighter.",
        photo: "/images/placeholders/dummy-birthday-dusk.jpg",
        dateBadge: "Always There",
        note: "thank you for everything",
      },
      {
        chapter: "Chapter V",
        title: "All the Chapters Still Ahead",
        text: "Here is to new cities, starry nights, surprise cakes, and many more ordinary days turned unforgettable. May every chapter ahead bring happiness, curiosity, and plenty of smiles.",
        photo: "/images/placeholders/dummy-beach-sparklers.jpg",
        dateBadge: "Forever & Always",
        note: "to be continued… ✨",
      },
    ],
    // Closing Grand Banner at the end of the Chapters section
    closingBanner: {
      title: "All the Chapters Still Ahead ♡",
      subtitle: "This isn't just a chapter, it's a story that's still being written — with more adventures, more laughter, and a million more memories to make together.",
    },
  },

  // ===========================================================================
  // SECTION 10: INTERACTIVE FLIP NOTES (6 Reasons You're Loved)
  // ===========================================================================
  reasons: {
    eyebrow: "reasons you're loved ♡",
    title: "Little Reasons You're Cherished",
    subtitle: "Flip each card to reveal why you mean so much to everyone around you.",
    bottomBarText: "You make this world a gentler, happier place",

    notes: [
      {
        id: 0,
        title: "Your Laugh ♡",
        type: "heart",
        badge: "Pure Sunshine ☀️",
        frontText: "The way a single giggle from you turns even the cloudiest afternoon into something bright.",
        backText: "Your energy lights up every room you walk into, and everyone leaves smiling a little wider. ♡",
        rotation: "-rotate-1",
        washi: "pink",
      },
      {
        id: 1,
        title: "Your Kindness ♡",
        type: "spiral",
        badge: "Golden Heart ✨",
        frontText: "You always notice the small things — checking in, listening patiently, and making people feel welcome.",
        backText: "Thoughtful friends like you are rare, and the world is definitely gentler with you in it. ♡",
        rotation: "rotate-1",
        washi: "gold",
      },
      {
        id: 2,
        title: "Our Inside Jokes ♡",
        type: "envelope",
        badge: "Classified Laughs 🤫",
        frontText: "From baking disasters to overly dramatic movie critiques, there is never a dull moment.",
        backText: "Half our running jokes make zero sense to anyone else, and that's what makes them priceless. ♡",
        rotation: "-rotate-1",
        washi: "pink",
      },
      {
        id: 3,
        title: "Buddy the Pup ♡",
        type: "dog",
        badge: "Best Dog Buddy 🐾",
        frontText: "Always ready with wagging tails, muddy paw prints, and unlimited golden-hour park walks.",
        backText: "Our cheerful furry sidekick couldn't ask for a kinder or more fun adventure partner. 🐾♡",
        rotation: "rotate-1",
        washi: "peach",
      },
      {
        id: 4,
        title: "The Ordinary Days ♡",
        type: "latte",
        badge: "Cosy Moments ☕",
        frontText: "Iced coffees, sunset strolls, and browsing bookstores for hours with no agenda at all.",
        backText: "Some of the happiest memories are the quiet everyday hangouts that pass way too quickly. ♡",
        rotation: "-rotate-1",
        washi: "gold",
      },
      {
        id: 5,
        title: "All the Little Things ♡",
        type: "cloud",
        badge: "Irreplaceable 🌸",
        frontText: "Your playlist recommendations, handwritten doodles, and genuine excitement for everyone's wins.",
        backText: "Here is to celebrating every quirk, hobby, and bright dream that makes you uniquely wonderful! ♡",
        rotation: "rotate-1",
        washi: "pink",
      },
    ],
  },

  // ===========================================================================
  // SECTION 11: LITTLE SURPRISES (Mini Secret Note & Memory Card)
  // ===========================================================================
  littleSurprises: {
    eyebrow: "hidden gems ♡",
    title: "A Few Little Surprises",
    subtitle: "Unfold the tiny envelope and flip the memory card to reveal private notes.",
    envelopeLabel: "a tiny secret note ✉",
    envelopeNote: "You're officially stuck with me for another year. Best decision you ever made ♡",
    cardFront: "our secret memory",
    cardBack: "No matter how much time passes or how busy life gets, our bond stays unbreakable. Always in your corner!",
    cardPhoto: "/images/placeholders/memory-4.jpg",
  },

  // ===========================================================================
  // SECTION 12: SECRET BIRTHDAY LETTER (Protected by PIN: 0226)
  // ===========================================================================
  secretLetter: {
    // 4-digit PIN to open the secret letter (strictly preserves leading zero)
    pin: "0226",
    lockedHeading: "A Birthday Letter Just for You ♡",
    lockedSubtitle: "Enter the 4-digit PIN to open your private letter",
    errorMessage: "Incorrect PIN. Enter the secret code to unlock your letter ♡ (Hint: 0226)",
    unlockButtonText: "Unlock Letter ✉ →",
    reLockTestButtonText: "🔒 Lock Letter Again (Test PIN 0226)",

    // Unlocked Letter Content (100% fictional placeholder text)
    greeting: "Dear Maya, ♡",
    paragraphs: [
      "Happy birthday to one of the brightest souls around! This little scrapbook page is a placeholder letter filled with warm fictional wishes and good cheer.",
      "From spontaneous cafe stops with Sam and Riya to sunset beach walks with Buddy racing ahead on the sand, every chapter here celebrates joy, laughter, and genuine friendship.",
      "May this new year bring fresh inspiration, exciting journeys, cozy evenings with good music, and plenty of reasons to smile every single day.",
      "Replace this text anytime in src/data/birthdayContent.js with your own heartfelt birthday note whenever you are ready to personalize it! ♡",
    ],
    signoff: "— With warm birthday wishes, Alex ♡",
    bottomNote: "With Warm Wishes ♡",
    bottomSubtext: "sample scrapbook letter",

    // Polaroid on Right Side of Letter
    polaroid: {
      image: "/images/placeholders/memory-1.jpg",
      caption: "Sunny Days ♡",
      alt: "Friends smiling at sunset",
    },
  },

  // ===========================================================================
  // SECTION 13: SECRET SURPRISE (Make a Wish / Fairy Angel / Grand Gift)
  // ===========================================================================
  secretSurprise: {
    sectionTitle: "Close your eyes, make a wish, and blow out the candles. ♡",
    instruction: "Make a silent wish in your heart, then tap the button to blow the candles. ♡",
    wishedInstruction: "Your wish is carried to the stars by a magical fairy! ✨",
    makeWishButtonText: "Make a Wish ♡",
    wishMadeButtonText: "Wish Made! ✨",

    // Fairy Angel Modal
    fairyModal: {
      badge: "A Message from Your Birthday Fairy",
      whisperQuote: "Even the prettiest fairy in the world couldn't be more beautiful than you. Keep shining, keep smiling, and never forget how special you are. ♡",
      tagline: "may every single wish of yours come true",
      makeAnotherWishButtonText: "make another wish ↺",
      revealGrandGiftButtonText: "Reveal Your Grand Birthday Surprise ✨🎁 →",
    },

    // Grand Birthday Gift Reveal Modal
    grandGiftModal: {
      badge: "A Grand Birthday Surprise for Maya",
      title: "A Little World of Happiness, Just for You! ♡",
      subtitle: "Teddy cuddles, blooming roses, sweet chocolates & sparkling keepsakes — all for a wonderful birthday celebration! Happy Birthday, Maya!",
      image: "/images/grand-birthday-gifts.jpg",
      bottomTagText: "Every sweet thing you deserve in one magical surprise ♡",
      makeAnotherWishButtonText: "make another wish ↺",
      closeButtonText: "Close with Love ♡",
    },
  },

  // ===========================================================================
  // SECTION 14: FINALE & SEND BIRTHDAY LOVE
  // ===========================================================================
  finale: {
    heading: "Happy Birthday Once Again, Maya 🌎♾️ ♡",
    subtitleClosed: "A special surprise gift box awaits you. Tap to open! 🎁",
    subtitleOpened: "All our treasured memories, unlocked from your birthday gift box! ♡",
    dogTagText: "Always by your side 🐾♡",
    treasuredMemoriesTitle: "Our Treasured Scrapbook Memories ♡",
    treasuredMemoriesSubtitle: "Every photo tells a story of late-night talks, spontaneous laughs, and memories that mean the world.",

    // Initial 5 memories stored inside the gift box
    memories: [
      {
        src: "/images/placeholders/memory-3.jpg",
        caption: "Beach Adventures ♡",
        date: "July 14",
        tape: "pink",
        tilt: "-rotate-2",
      },
      {
        src: "/images/placeholders/dummy-beach-sparklers.jpg",
        caption: "That Fun Day ♡",
        date: "Aug 02",
        tape: "gold",
        tilt: "rotate-2",
      },
      {
        src: "/images/placeholders/memory-2.jpg",
        caption: "Our Coffee Dates ♡",
        date: "Sept 19",
        tape: "pink",
        tilt: "-rotate-1",
      },
      {
        src: "/images/placeholders/dummy-birthday-dusk.jpg",
        caption: "Food Treats & Chaos ♡",
        date: "Oct 12",
        tape: "gold",
        tilt: "rotate-2",
      },
      {
        src: "/images/placeholders/memory-4.jpg",
        caption: "Late-Night Talks ♡",
        date: "Nov 15",
        tape: "pink",
        tilt: "-rotate-2",
      },
    ],

    addMoreMemoriesTitle: "Add More Memories ♡",
    addMoreMemoriesDescription: "Tap here to upload a favorite memory to our surprise box",
    closingSweetMessage: "Thank you for being my person, today and always. ♡",
    sendLoveButtonText: "Send Birthday Love",
    sendLoveFeedback: "Sent you extra hugs and infinite birthday love! ♡",
    littleMoreLoveButtonText: "A Little More Love",
    closeBoxButtonText: "Close Gift Box ↺",
    backToTopButtonText: "Back to top ↑",
  },

  // ===========================================================================
  // SECTION 15: "A LITTLE MORE LOVE ♡" EXPERIENCE (Screens 1 to 7)
  // ===========================================================================
  aLittleMoreLove: {
    // Screen 1: German Shepherd plush holding "I'm Sorry" sign
    screen1: {
      heading: "I Have Something to Say 🥺",
      subtitle: "Please look at this at least...",
      buttonText: "Hear me out 💗",
    },

    // Screen 2: Comforting characters
    screen2: {
      heading: "I Know I Hurt You",
      message: "I never wanted to be the reason you would feel this way. 🥺❤️",
      buttonText: "Next →",
    },

    // Screen 3: Sad apologetic panda
    screen3: {
      heading: "I'm Truly Sorry",
      message: "You mean a lot to me. 🥺💕",
      buttonText: "Next →",
    },

    // Screen 4: Gentle supportive character
    screen4: {
      heading: "There's No Ego When It Comes to You",
      message:
        "I never let my ego come between us. I'm never selfish when it comes to you, and seeing you succeed makes me genuinely happy. I never feel jealous or greedy about your happiness. Your success is my happiness too. 🥺💗",
      buttonText: "Next →",
    },

    // Screen 5: Personal letter reveal (fictional placeholder)
    letter: {
      envelopePrompt: "A sample note from the heart... tap to open ✉️",
      letterHeading: "Hi Maya, 💙",
      paragraphs: [
        "Sometimes a simple thank-you says it best — thank you for bringing warmth and laughter wherever you go.",
        "May your days ahead be bright, calm, and filled with good adventures, great music, and people who appreciate you.",
        "Wishing you the very happiest birthday and an unforgettable year ahead!",
      ],
      signature: "— Always cheering for you, Alex 💙",
      buttonText: "View Our Memories 📸 →",
    },

    // Screen 6: Memories gallery (Interactive Polaroid Carousel)
    gallery: {
      heading: "You Have No Idea What This Means 💙",
      subtitle: "You just made my day 🥺",
      quote: "Loving someone isn't about never messing up — it's about always coming back. 🙏",
      buttonText: "One Last Birthday Wish 🎂 →",
      // How to add photos: place your image in public/images/birthday-memories/ and list below
      photos: [
        {
          image: "/images/placeholders/memory-1.jpg",
          caption: "Special Moments We Cherish ♡",
        },
        {
          image: "/images/placeholders/memory-2.jpg",
          caption: "Forever Friends Through Everything ♡",
        },
        {
          image: "/images/placeholders/dummy-birthday-dusk.jpg",
          caption: "Smiles That Light Up Every Day ✨",
        },
        {
          image: "/images/placeholders/dummy-beach-sparklers.jpg",
          caption: "Sunset Memories & Endless Laughs 🌅",
        },
        {
          image: "/images/placeholders/memory-3.jpg",
          caption: "Every Little Adventure Together 🐾",
        },
      ],
    },

    // Screen 7: Final birthday celebration screen
    finalScreen: {
      heading: "Once Again, Happy Birthday Maya! 🎂💗",
      message:
        "Wishing you a year full of joyful mornings, sunny adventures, sweet treats, and wonderful memories. Always cheering for your biggest smiles and brightest dreams! 🎂❤️",
      replayButtonText: "Replay Experience ↺",
      nextButtonText: "Next →",
      closeButtonText: "Return to Scrapbook ♡",
    },

    // Screen 8: One Last Chance ❤️ (fictional sample text)
    screen8: {
      heading: "One Last Chance ❤️",
      message:
        "One last chance, please... Will you forgive me and be happy like before?",
      loveSignOff: "Love u ❤️",
      yesButtonText: "YES ❤️",
      noButtonText: "NO 🥺",
      yesHeading: "You clicked YES! ❤️",
      yesMessage: "Send a happy message to let me know you clicked YES! ♡",
      noMessage: "I'll always cherish our memories. ❤️",
      songsSectionTitle: "Our Favourite Song Memories 🎵",
      songs: [
        {
          id: "song-1",
          title: "Yaaradiyo",
          src: "/audio/yaaradiyo.mp3",
        },
        {
          id: "song-2",
          title: "Marudaani",
          src: "/audio/marudaani.mp3",
        },
        {
          id: "song-3",
          title: "Thaaramae Thaaramae",
          src: "/audio/thaaramae-thaaramae.mp3",
        },
        {
          id: "song-4",
          title: "Kannaana Kanne",
          src: "/audio/kannaana-kanne.mp3",
        },
      ],
      replayButtonText: "Replay Experience ↺",
      closeButtonText: "Return to Scrapbook ♡",
    },
  },

  // ===========================================================================
  // SECTION 16: MUSIC & AUDIO
  // ===========================================================================
  music: {
    // Put your mp3 in `public/music/our-song.mp3` and set `musicSrc: "/music/our-song.mp3"`
    musicSrc: "",
    playingLabel: "playing our song ♪",
    pausedLabel: "play our song",
  },
};

// Attach backwards-compatible shortcuts directly on the birthdayContent object
birthdayContent.recipientName = birthdayContent.home.recipientName;
birthdayContent.heading = {
  line1: birthdayContent.home.headingLine1,
  line2: birthdayContent.home.headingRecipient,
};
birthdayContent.introMessage = birthdayContent.home.introWhisper;
birthdayContent.birthdayDescription = birthdayContent.home.description;
birthdayContent.buttonText = birthdayContent.home.ctaButtonText;
birthdayContent.footerMessage = birthdayContent.home.footerMessage;
birthdayContent.stamp = birthdayContent.home.stamp;
birthdayContent.germanShepherd = birthdayContent.home.germanShepherd;
birthdayContent.giftBox = birthdayContent.home.giftBox;
birthdayContent.friendshipPhotos = birthdayContent.home.polaroids;

birthdayContent.screen1 = birthdayContent.aLittleMoreLove.screen1;
birthdayContent.screen2 = birthdayContent.aLittleMoreLove.screen2;
birthdayContent.screen3 = birthdayContent.aLittleMoreLove.screen3;
birthdayContent.screen4 = birthdayContent.aLittleMoreLove.screen4;
birthdayContent.letter = birthdayContent.aLittleMoreLove.letter;
birthdayContent.gallery = birthdayContent.aLittleMoreLove.gallery;
birthdayContent.finalScreen = birthdayContent.aLittleMoreLove.finalScreen;
birthdayContent.screen8 = birthdayContent.aLittleMoreLove.screen8;

// Aliases for backwards compatibility with previous components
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

// Direct named shortcuts for landing page & A Little More Love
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

// "A Little More Love ♡" screens shortcuts
export const screen1 = birthdayContent.aLittleMoreLove.screen1;
export const screen2 = birthdayContent.aLittleMoreLove.screen2;
export const screen3 = birthdayContent.aLittleMoreLove.screen3;
export const screen4 = birthdayContent.aLittleMoreLove.screen4;
export const letter = birthdayContent.aLittleMoreLove.letter;
export const gallery = birthdayContent.aLittleMoreLove.gallery;
export const finalScreen = birthdayContent.aLittleMoreLove.finalScreen;
export const screen8 = birthdayContent.aLittleMoreLove.screen8;

export default birthdayContent;

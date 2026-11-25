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
    browserTitle: "A Scrapbook Made Just for You ♡ — Happy Birthday, Kaavanya",
    // Meta description for search engines and sharing cards
    metaDescription: "A handcrafted digital birthday scrapbook full of cherished memories, heartfelt notes, a wish, and a letter.",
    ogTitle: "Happy Birthday, Kaavanya! ♡",
    ogDescription: "A little handmade digital world created just for your special day.",
    // Header banner text shown in top navigation bar
    headerBadge: "✿ A DIGITAL SCRAPBOOK FOR KAAVANYA ✿",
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
  // SECTION 3: BIRTHDAY VIDEO & OPENING EXPERIENCE (Stages 2 & 3)
  // ===========================================================================
  openingHeartAndVideo: {
    // Stage 2: Central Glowing Heart
    glowingHeartHeading: "A little surprise is waiting for you... ♡",
    glowingHeartSubtitle: "Click the heart or arrow to reveal ✨",
    arrowHelperBadge: "Tap here! 💖",

    // Stage 3: Fullscreen Birthday Video Player
    videoSrc: "/videos/birthday-surprise.mp4",
    soundOnLabel: "Sound On",
    soundOffLabel: "Sound Off (Tap to Unmute)",
    replayButtonText: "Replay",
    continueButtonText: "Continue to Scrapbook ♡ →",
    errorHeading: "Could not load the birthday video",
    errorSubtitle: "Don't worry, your entire birthday scrapbook is waiting for you!",
    errorButtonText: "Enter Scrapbook ✨ →",

    // Stage 3.5: Cinematic Transition Message
    cinematicMessage: "And now… a little world made just for you, Kaavs ♡",
  },

  // ===========================================================================
  // SECTION 4: MAIN LANDING / HERO PAGE
  // ===========================================================================
  home: {
    // Celebrant name
    recipientName: "Kaavanya",

    // Central Heart Main Birthday Greeting
    headingLine1: "Happiest Birthday,",
    headingRecipient: "Kaavanya!",
    headingEmojis: "🌍 ♾️",

    // Upper Whisper Message
    introWhisper: "pst… someone made something for you ♡",

    // Scrapbook subtitle
    description: "A handmade digital scrapbook filled with memories, little notes, warm wishes, and a certain furry best friend.",

    // Dedicated sweet closing line under heart
    dedicatedMessage: "Made with love, just for you, Kaavanya ♡",

    // Main Call to Action Button
    ctaButtonText: "Open Your Surprise ✨ →",

    // Footer note under button
    footerMessage: "made with lots of love ♡",

    // Special Edition Stamp (Top-Right)
    stamp: {
      title: "SPECIAL EDITION",
      subtitle: "EST. MEMORIES",
    },

    // Johny the German Shepherd (Bottom-Left)
    germanShepherd: {
      name: "Johny",
      collarTagText: "Johny",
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
        image: "images/placeholders/69736.jpg",
        caption: "golden hour with you ♡",
        alt: "Two friends smiling together at golden hour",
        washiTape: "pink",
      },
      right: {
        image: "images/placeholders/69741.jpg",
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
    litHeading: "Make a wish, Kaavanya! ♡",
    litSubtitle: "Take a deep breath, make your birthday wish, and blow the candles!",
    blownHeading: "May all your wishes come true! ♡",
    blownSubtitle: "All your candles are blown with infinite love and magic ✨",
    blowButtonText: "Blow Candles 🎂",
  },

  // ===========================================================================
  // SECTION 7: CHAPTER ZERO – TO MY FAVOURITE HUMAN
  // ===========================================================================
  chapterZero: {
    eyebrow: "chapter zero : a little note ♡",
    heading: "To My Favourite Human ♡",
    body: "happy bdy kaavs 💝🫂 cheers to 20 You're one of my most special and fav person in my life - the one the who listens to my chaos made me feel special share things with me the one and you are the one i get more comfortable with i will stand with u at every situtations and prommise i will never leave u alone at the harder time so grateful for your friendship live a happy and wonderful life cheers to 20 ♡ stay blessed live long and have a happy life ahead be safe tc will always be with u 💝😊🦮👻",
    messagePlaceholder: "Add your personal message here — write a heartfelt note to open the scrapbook!",
    photo: "images/placeholders/69737.jpg",
    photoCaption: "My Person ♡",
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
        src: "/images/placeholders/69738.jpg",
        alt: "Two friends having fun adventures at sunset",
        caption: "1 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-2",
        note: "golden hour ♡",
      },
      {
        id: "g2",
        src: "/images/placeholders/69739.jpg",
        alt: "Cafe dates with delicious drinks and treats",
        caption: "2 ♡",
        orientation: "portrait",
        washiTape: "pink",
        rotation: "rotate-1.5",
      },
      {
        id: "g3",
        src: "/images/placeholders/69741.jpg",
        alt: "Beautiful sunset landscape sky",
        caption: "3 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-1",
        note: "breathtaking views ♡",
      },
      {
        id: "g4",
        src: "/images/placeholders/69749.jpg",
        alt: "Delicious food trail with pizza and snacks",
        caption: "4 ♡",
        orientation: "portrait",
        washiTape: "pink",
        rotation: "rotate-2",
      },
      {
        id: "g5",
        src: "/images/placeholders/69770.jpg",
        caption: "5 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-1.5",
        note: "unforgettable evenings ♡",
      },
      {
        id: "g6",
        src: "/images/placeholders/69881.jpg",
        caption: "6 ♡",
        orientation: "portrait",
        washiTape: "gold",
        rotation: "-rotate-1.5",
        note: "unforgettable evenings ♡",
      },
      {
        id: "g6",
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
        text: "the first day i spoke to u is oct 20 2024 on the canteen with u r frnd dhanisha u wore at a grey chudi i remember those and first day i say u is sep 11 at our clas in a black dress very cute one still cant forgot those",
        photo: "/images/placeholders/69778.jpg",
        dateBadge: "The Beginning",
        note: "who would have guessed? ♡",
      },
      {
        chapter: "Chapter II",
        title: "The Day We Couldn't Stop Laughing",
        text: "halloween bommai , the days at the colleges are very good and memorable and made us happy at some times i regret for joining this college but found a good person like u , had a very good memories with u at college and kind and good hearted person with some ego issues .",
        photo: "/images/placeholders/69746.jpg",
        dateBadge: "Pure Joy",
        note: "still laughing about this",
      },
      {
        chapter: "Chapter III",
        title: "college ",
        text: "the campus we have roamed will have the memories of us and the benches where we shared our thoughts which made us laugh and fun at time",
        photo: "/images/placeholders/69772.jpg",
        dateBadge: "On The Road",
        note: "repeat soon please!",
      },
      {
        chapter: "Chapter IV",
        title: "The Silent Support Talks",
        text: "you have made me feel very special and listened to my chaos thoughts at many times gave me support at many times please reduce ur ego and anger which will make u good.",
        photo: "/images/placeholders/69735.jpg",
        dateBadge: "Always There",
        note: "thank you for everything",
      },
      {
        chapter: "Chapter V",
        title: "All the Chapters Still Ahead",
        text: "still many years to go and i want to be with u all the times and be a good wellwisher to u and help at all times never felt greedy abt ur success always happy for ur wins.",
        photo: "/images/placeholders/69770.jpg",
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
        frontText: "Your smile made me feel happy at many times and me feel good to see u happy.",
        backText: "Your laugh is completely like a goddess or a angel which is too cute and fallen for tht  ♡",
        rotation: "-rotate-1",
        washi: "pink",
      },
      {
        id: 1,
        title: "Your Kindness ♡",
        type: "spiral",
        badge: "Golden Heart ✨",
        frontText: "The way you care, understand at many times and being a good friend to me ",
        backText: "u r a very kind person but ur ego made u sometimes act harsh if u reduce it u will shine",
        rotation: "rotate-1",
        washi: "gold",
      },
      {
        id: 2,
        title: "Our Inside Jokes ♡",
        type: "envelope",
        badge: "Classified Laughs 🤫",
        frontText: "The silly things speaches thoughts gossips and many more ",
        backText: "Half our conversations make zero sense to anyone else, and that's exactly why they are my absolute favorite. ♡",
        rotation: "-rotate-1",
        washi: "pink",
      },
      {
        id: 3,
        title: "johhny ♡",
        type: "dog",
        badge: "Best Dog Mom 🐾",
        frontText: "The extra love, patience and care you show to your thambi  is so special to me even though i have not seen him i like him so much.",
        backText: "Our furry best friend couldn't possibly ask for a better human. 🐾♡",
        rotation: "rotate-1",
        washi: "peach",
      },
      {
        id: 4,
        title: "The Ordinary Days ♡",
        type: "latte",
        badge: "Cosy Moments ☕",
        frontText: "Even the simplest days with you feel special and the evening time i will walk till the gate with u felt so special even a few minutes .",
        backText: "Some of my favorite memories are just sitting together talking abt things randomly are very special ♡",
        rotation: "-rotate-1",
        washi: "gold",
      },
      {
        id: 5,
        title: "All the Little Things ♡",
        type: "cloud",
        badge: "Irreplaceable 🌸",
        frontText: "all  the little things are very special u dont know abt tht please leave ur ego aside and talk to me like old one pls ♡",
        backText: "you are irreplacable person in my life . Thank you for being my favorite person! ♡",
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

    // Unlocked Letter Content
    greeting: "My Dearest Bestie, ♡",
    paragraphs: [
      "Happiest birthday kaavanya ( kaavs halloween bommai torture wellwisher and more💌💝🌎) i have a lot to say but dont know how to express tht ✨",
      "i have many frnds but you are the special one for me i cannot loss u at any cost u are not only a person to me u mean a lot u dont know abt, ",
      "how much i love u and like u i cannot express in words more than infinity ivlo days la neraya time happy a feel panirukan unkuda  ",
      "na neraya mistakes panirukan nu nenakeren but athu na ethume venumne panla una happy a vechukanu matu tha nenachan i dont want to lose u ",
      "it turned to anger and issues misunderstanding within us i let my ego for u namma ukantu pesna ellame solve airum ",
      "one last chance please i will never be the person like before who u dint like starting la enna unaku pudikum ipovum pudikum💌💝🌎",
      "i know u stil have feelings for me but u think tht fights a lot and commitments oru commitment um venam nee iruka mariye irunga❤️💕",
      "i really cried for u alot and epovume unakaga tha first pray panuvan epovume i need u happy at all times ipovum neenga ithu padipingala therla🫂💖💗",
      "opposite side la iruka person oda feelings parunga true a tha iruntahn ne win panna very happy oru naaal kuda selfish a aprm greedy a iruka matan unkita ne neraya times hurt paniruka thts ok ",
      "ne kovathula panuva i know u very well neraya time understand panama poi sonnanu nenaipinga but unmaiya tha solirukan at many times u dint know tht aprm na venune antha game app sollala i really dont know i felt a lot fr tht ellaru kitayu asked call pani but neenga ethuvume theriyaama pesninga prvla leave it",
      "epovum unna lose pana kudathu ne poiruva nu than sanda pota all humans will fight and fix we are the same too without any fights misunderstanding =s there wont be anyone in this world please let u ssolve and be happy ",
      "once again happy bdy ngaaa lovveee u a lot and miss u so much unta intha word solli 6 months achu ipovum sollalama therla but solanum nu thonuchu ❤️💕💖💗💌💝🌎🫂♾️",
      "epovume happy a irunga kaavs be blessed with a lot of love and blessing always be kind and reduce ur anger once again happy bdy cheers to 20 kaavs 🫂🌎 "


    ],
    signoff: "— With all my love & best wishes, always ♡",
    bottomNote: "With All My Love ♡",
    bottomSubtext: "forever & always your best friend",

    // Polaroid on Right Side of Letter
    polaroid: {
      image: "/images/placeholders/69731.jpg",
      caption: "My Person ♡",
      alt: "My favourite person",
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
      badge: "A Grand Birthday Surprise for Kaavanya",
      title: "A Little World of Happiness, Just for You! ♡",
      subtitle: "Teddy cuddles, blooming roses, sweet chocolates & sparkling keepsakes — all for the sweetest person! Happy Birthday, Kaavanya!",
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
    heading: "Happy Birthday Once Again kaavanya 🌎♾️ ♡",
    subtitleClosed: "A special surprise gift box awaits you. Tap to open! 🎁",
    subtitleOpened: "All our treasured memories, unlocked from your birthday gift box! ♡",
    dogTagText: "Always by your side 🐾♡",
    treasuredMemoriesTitle: "Our Treasured Scrapbook Memories ♡",
    treasuredMemoriesSubtitle: "Every photo tells a story of late-night talks, spontaneous laughs, and memories that mean the world.",

    // Initial 5 memories stored inside the gift box
    memories: [
      {
        src: "/images/placeholders/69778.jpg",
        caption: "Beach Adventures ♡",
        date: "July 14",
        tape: "pink",
        tilt: "-rotate-2",
      },
      {
        src: "/images/placeholders/69770.jpg",
        caption: "That Fun Day ♡",
        date: "Aug 02",
        tape: "gold",
        tilt: "rotate-2",
      },
      {
        src: "/images/placeholders/69737.jpg",
        caption: "Our Coffee Dates ♡",
        date: "Sept 19",
        tape: "pink",
        tilt: "-rotate-1",
      },
      {
        src: "/images/placeholders/69739.jpg",
        caption: "Food Treats & Chaos ♡",
        date: "Oct 12",
        tape: "gold",
        tilt: "rotate-2",
      },
      {
        src: "/images/placeholders/69768.jpg",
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

    // Screen 5: Personal letter reveal
    letter: {
      envelopePrompt: "A personal letter from the heart... tap to open ✉️",
      letterHeading: "Hi Kaavanya, 💙",
      paragraphs: [
        "I let my ego talk when my heart just wanted peace. I choose us.",
        "Seeing you happy, safe, and smiling means more to me than anything. No argument, no misunderstanding, and no distance could ever change the special place you hold in my life.",
        "Thank you for being my favourite human and the sweetest soul I know.",
      ],
      signature: "— Always with you, with endless love 💙",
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
          image: "images/birthday-memories/69741.jpg",
          caption: "Special Moments We Cherish ♡",
        },
        {
          image: "images/placeholders/69770.jpg",
          caption: "Forever Friends Through Everything ♡",
        },
        {
          image: "images/placeholders/69881.jpg",
          caption: "Smiles That Light Up Every Day ✨",
        },
        {
          image: "images/placeholders/69769.jpg",
          caption: "Sunset Memories & Endless Laughs 🌅",
        },
        {
          image: "images/placeholders/69755.jpg",
          caption: "Every Little Adventure Together 🐾",
        },
      ],
    },

    // Screen 7: Final birthday celebration screen
    finalScreen: {
      heading: "Once Again, Happy Birthday Kaavanya! 🎂💗",
      message:
        "Wishing you a lifetime of happiness. I'll always be here with you, cheering for you and wishing the best for you. I'll always wait for another chance to make you smile and keep you happy. You deserve all the happiness in the world. Miss u so much 🥺 ❤️",
      replayButtonText: "Replay Experience ↺",
      nextButtonText: "Next →",
      closeButtonText: "Return to Scrapbook ♡",
    },

    // Screen 8: One Last Chance ❤️
    screen8: {
      heading: "One Last Chance ❤️",
      message:
        "One last chance, please... Will you forgive me and be happy like before?",
      loveSignOff: "Love u ❤️",
      yesButtonText: "YES ❤️",
      noButtonText: "NO 🥺",
      yesHeading: "You clicked YES! ❤️",
      yesMessage: "Please tell me on Snapchat that you clicked YES.",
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

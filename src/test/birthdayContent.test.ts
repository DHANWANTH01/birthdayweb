import { describe, it, expect } from "vitest";
import { birthdayContent } from "@/data/birthdayContent";

describe("Central Birthday Content System - Complete Website Audit & Integrity", () => {
  it("A. Website-wide content should be properly configured", () => {
    expect(birthdayContent.website.browserTitle).toContain("Kaavanya");
    expect(birthdayContent.website.metaDescription).toBeDefined();
    expect(birthdayContent.website.ogTitle).toContain("Kaavanya");
    expect(birthdayContent.website.headerBadge).toContain("KAAVANYA");
    expect(birthdayContent.website.navigation.welcome).toBe("Welcome");
    expect(birthdayContent.website.notFound.code).toBe("404");
    expect(birthdayContent.website.errorPage.title).toBe("This page didn't load");
  });

  it("B. Entrance PIN screen should have correct PIN and feedback", () => {
    expect(birthdayContent.entrance.pin).toBe("1126");
    expect(birthdayContent.entrance.welcomeHeading).toBe("A Little Surprise Awaits You...");
    expect(birthdayContent.entrance.instructions).toContain("4-digit secret code");
    expect(birthdayContent.entrance.errorMessage).toContain("Oops");
    expect(birthdayContent.entrance.successMessage).toContain("Code Accepted");
    expect(birthdayContent.entrance.unlockButtonText).toContain("Unlock");
    expect(birthdayContent.entrance.keypadClearText).toBe("Clear");
  });

  it("C. Opening heart and video experience should have valid paths and labels", () => {
    expect(birthdayContent.openingHeartAndVideo.glowingHeartHeading).toContain("surprise");
    expect(birthdayContent.openingHeartAndVideo.videoSrc).toBe("/videos/birthday-surprise.mp4");
    expect(birthdayContent.openingHeartAndVideo.arrowHelperBadge).toBe("Tap here! 💖");
    expect(birthdayContent.openingHeartAndVideo.soundOnLabel).toBe("Sound On");
    expect(birthdayContent.openingHeartAndVideo.soundOffLabel).toContain("Sound Off");
    expect(birthdayContent.openingHeartAndVideo.cinematicMessage).toMatch(/Kaav(s|anya)/);
  });

  it("D. Home landing page should have correct celebrant name, heading lines and dog info", () => {
    expect(birthdayContent.home.recipientName).toBe("Kaavanya");
    expect(birthdayContent.home.headingLine1).toBe("Happiest Birthday,");
    expect(birthdayContent.home.headingRecipient).toBe("Kaavanya!");
    expect(birthdayContent.home.headingEmojis).toBe("🌍 ♾️");
    expect(birthdayContent.home.germanShepherd.name).toBe("Johny");
    expect(birthdayContent.home.germanShepherd.collarTagText).toBe("Johny");
    expect(birthdayContent.home.polaroids.left.caption).toBe("golden hour with you ♡");
    expect(birthdayContent.home.polaroids.right.caption).toBe("our favourite story ↗");
    expect(birthdayContent.home.ctaButtonText).toBe("Open Your Surprise ✨ →");
  });

  it("E. Chocolate hamper should contain 6 hand-selected chocolates", () => {
    expect(birthdayContent.chocolateHamper.chocolates.length).toBe(6);
    expect(birthdayContent.chocolateHamper.chocolates[0]?.name).toBe("Cadbury Dairy Milk");
    expect(birthdayContent.chocolateHamper.chocolates[2]?.name).toBe("Ferrero Rocher");
    expect(birthdayContent.chocolateHamper.continueButtonText).toContain("Continue to Birthday Cake");
  });

  it("F. Intro cake surprise should have candle wish messages", () => {
    expect(birthdayContent.introCake.litHeading).toContain("Make a wish");
    expect(birthdayContent.introCake.blownHeading).toContain("May all your wishes come true");
    expect(birthdayContent.introCake.blowButtonText).toContain("Blow");
  });

  it("G. Chapter zero should have note and photo caption", () => {
    expect(birthdayContent.chapterZero.heading).toBe("To My Favourite Human ♡");
    expect(birthdayContent.chapterZero.photoCaption).toBe("My Person ♡");
  });

  it("H. Scrapbook should contain gallery memory cards", () => {
    expect(birthdayContent.scrapbook.memories.length).toBe(7);
    expect(birthdayContent.scrapbook.addMemoriesCardLabel).toBe("Add More Memories ♡");
  });

  it("I. Timeline should contain 5 chapters", () => {
    expect(birthdayContent.timeline.chapters.length).toBe(5);
    expect(birthdayContent.timeline.chapters[0]?.chapter).toBe("Chapter I");
    expect(birthdayContent.timeline.chapters[4]?.chapter).toBe("Chapter V");
  });

  it("J. Reasons should have 6 interactive cards", () => {
    expect(birthdayContent.reasons.notes.length).toBe(6);
    expect(birthdayContent.reasons.notes[0]?.title).toBe("Your Laugh ♡");
    expect(birthdayContent.reasons.bottomBarText).toBe("You make this world a gentler, happier place");
  });

  it("K. Secret letter should have correct PIN 0226 and letter content", () => {
    expect(birthdayContent.secretLetter.pin).toBe("0226");
    expect(birthdayContent.secretLetter.greeting).toBe("My Dearest Bestie, ♡");
    expect(birthdayContent.secretLetter.paragraphs.length).toBeGreaterThan(0);
    expect(birthdayContent.secretLetter.polaroid.caption).toBe("My Person ♡");
  });

  it("L. Secret surprise should have fairy message and grand gift modal", () => {
    expect(birthdayContent.secretSurprise.sectionTitle).toContain("Close your eyes");
    expect(birthdayContent.secretSurprise.fairyModal.whisperQuote).toContain("prettiest fairy");
    expect(birthdayContent.secretSurprise.grandGiftModal.image).toBe("/images/grand-birthday-gifts.jpg");
    expect(birthdayContent.secretSurprise.grandGiftModal.title).toBe("A Little World of Happiness, Just for You! ♡");
  });

  it("M. Finale should have memories and action buttons", () => {
    expect(birthdayContent.finale.memories.length).toBe(5);
    expect(birthdayContent.finale.sendLoveButtonText).toBe("Send Birthday Love");
    expect(birthdayContent.finale.littleMoreLoveButtonText).toBe("A Little More Love");
  });

  it("N. A Little More Love Experience should have all 7 screens configured", () => {
    expect(birthdayContent.aLittleMoreLove.screen1.heading).toBe("I Have Something to Say 🥺");
    expect(birthdayContent.aLittleMoreLove.screen2.heading).toBe("I Know I Hurt You");
    expect(birthdayContent.aLittleMoreLove.screen3.heading).toBe("I'm Truly Sorry");
    expect(birthdayContent.aLittleMoreLove.screen4.heading).toBe("There's No Ego When It Comes to You");
    expect(birthdayContent.aLittleMoreLove.letter.paragraphs.length).toBe(3);
    expect(birthdayContent.aLittleMoreLove.gallery.photos.length).toBe(5);
    expect(birthdayContent.aLittleMoreLove.finalScreen.heading).toContain("Happy Birthday");
  });

  it("O. Screen 8 One Last Chance should have message, YES/NO responses, and 4 audio songs configured", () => {
    expect(birthdayContent.aLittleMoreLove.screen8?.heading).toBe("One Last Chance ❤️");
    expect(birthdayContent.aLittleMoreLove.screen8?.message).toBe(
      "One last chance, please... Will you forgive me and be happy like before?"
    );
    expect(birthdayContent.aLittleMoreLove.screen8?.loveSignOff).toBe("Love u ❤️");
    expect(birthdayContent.aLittleMoreLove.screen8?.yesHeading).toBe("You clicked YES! ❤️");
    expect(birthdayContent.aLittleMoreLove.screen8?.yesMessage).toBe(
      "Please tell me on Snapchat that you clicked YES."
    );
    expect(birthdayContent.aLittleMoreLove.screen8?.noMessage).toBe(
      "I'll always cherish our memories. ❤️"
    );
    expect(birthdayContent.aLittleMoreLove.screen8?.songsSectionTitle).toBe(
      "Our Favourite Song Memories 🎵"
    );
    expect(birthdayContent.aLittleMoreLove.screen8?.songs.length).toBe(4);
    expect(birthdayContent.aLittleMoreLove.screen8?.songs[0]?.title).toBe("Yaaradiyo");
    expect(birthdayContent.aLittleMoreLove.screen8?.songs[1]?.title).toBe("Marudaani");
    expect(birthdayContent.aLittleMoreLove.screen8?.songs[2]?.title).toBe("Thaaramae Thaaramae");
    expect(birthdayContent.aLittleMoreLove.screen8?.songs[3]?.title).toBe("Kannaana Kanne");
  });
});

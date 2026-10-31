import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { FRIEND_NAME } from "@/content/birthday";
import { Welcome, LittleNote, Scrapbook, Timeline, StickyNotes } from "@/components/birthday/sections-a";
import { LittleSurprises, SecretSurprise, LetterEnvelope, FinalScene, MusicControl } from "@/components/birthday/sections-b";
import { ScissorsDivider } from "@/components/birthday/decor";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `A Little World Made Just for You ♡ — Happy Birthday, ${FRIEND_NAME}` },
      { name: "description", content: "A handmade digital birthday scrapbook full of memories, notes, a wish and a letter." },
      { property: "og:title", content: "A Little World Made Just for You ♡" },
      { property: "og:description", content: "Someone made something for you. Open your little birthday world." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [opened, setOpened] = useState(false);
  const open = () => {
    setOpened(true);
    setTimeout(() => document.getElementById("world")?.scrollIntoView({ behavior: "smooth" }), 60);
  };
  return (
    <main>
      <Welcome onOpen={open} />
      {opened && (
        <div className="animate-page-open">
          <LittleNote />
          <Scrapbook />
          <Timeline />
          <ScissorsDivider />
          <StickyNotes />
          <LittleSurprises />
          <ScissorsDivider />
          <SecretSurprise />
          <LetterEnvelope />
          <FinalScene />
        </div>
      )}
      <MusicControl />
    </main>
  );
}

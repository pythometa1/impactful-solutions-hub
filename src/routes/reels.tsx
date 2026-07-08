import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { ReelsGrid } from "@/components/site/Reels";
import { reels } from "@/data/reels";

export const Route = createFileRoute("/reels")({
  head: () => ({
    meta: [
      { title: "Reels — Jahirat Bazi" },
      {
        name: "description",
        content:
          "A curated gallery of Instagram reels we've produced for brands across food, fashion, fitness, interiors and more.",
      },
      { property: "og:title", content: "Reels — Jahirat Bazi" },
      {
        property: "og:description",
        content:
          "Instagram reels produced for brands across food, fashion, fitness, interiors and more. Tap any tile to watch on Instagram.",
      },
    ],
  }),
  component: ReelsPage,
});

function ReelsPage() {
  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-14 md:px-10 md:pt-20">
        <SectionHeading
          eyebrow="Instagram video gallery"
          title={
            <>
              Reels that <em className="text-primary">travel</em>
              <br />
              beyond the follow.
            </>
          }
          intro="Original short-form for brands, founders and cultural moments. Every reel here is one we scripted, shot or edited. Tap any tile to open the reel on Instagram."
        />
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10">
        <ReelsGrid reels={reels} />
      </section>
    </div>
  );
}

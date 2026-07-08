import { createFileRoute } from "@tanstack/react-router";
import { SectionHeading } from "@/components/site/SectionHeading";
import { PortfolioGallery } from "@/components/site/PortfolioGallery";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      { title: "Work — Jahirat Bazi" },
      {
        name: "description",
        content:
          "Our portfolio of impactful digital marketing solutions across creative design, websites, reels, SEO and performance marketing.",
      },
      { property: "og:title", content: "Work — Jahirat Bazi" },
      {
        property: "og:description",
        content:
          "A gallery of campaigns and case studies across creative design, websites, reels, SEO and performance marketing.",
      },
    ],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <div>
      <section className="mx-auto max-w-[1440px] px-6 pt-10 pb-10 md:px-10 md:pt-20">
        <SectionHeading
          eyebrow="Our portfolio of impactful solutions"
          title={
            <>
              Great marketing drives
              <br />
              <em className="text-primary">measurable</em> results.
            </>
          }
          intro="At Jahirat Bazi, we believe great marketing is about driving measurable results while building lasting connections. Our portfolio spans business development strategies and social media campaigns to digital marketing solutions and creative design — each project reflects our commitment to innovation, creativity and ROI-driven execution. Explore some of our recent work below."
        />
      </section>

      <section className="mx-auto max-w-[1440px] px-6 pb-24 md:px-10">
        <PortfolioGallery />
      </section>
    </div>
  );
}

import type { Metadata } from "next";
import { albums } from "@/content/gallery";
import { PageHeader } from "@/components/ui/PageHeader";
import { Gallery } from "@/components/gallery/Gallery";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos from the Atamu Social Club of Nigeria: annual retreats, free medical outreach, the finishing school, Atamu Day and more.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHeader
        kicker="Gallery"
        title={
          <>
            Moments we <em className="text-teal-700">keep.</em>
          </>
        }
        intro="Retreats, outreach, lectures and the people who make them happen. Tap any photo to see it full size."
      />
      <section aria-label="Photo gallery" className="container-site pb-24 md:pb-32">
        <Gallery albums={albums} />
      </section>
    </>
  );
}

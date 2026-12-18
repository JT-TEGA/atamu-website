import { UrhoboMap } from "@/components/map/UrhoboMap";
import { places } from "@/content/places";
import { programmes } from "@/content/programmes";
import { Reveal } from "@/components/ui/Reveal";

/** Home section wrapping the clickable map (PRD F7). */
export function WhereWeWork() {
  return (
    <section aria-labelledby="map-title" className="container-site py-24 md:py-36">
      <Reveal className="mb-12 max-w-3xl">
        <p data-reveal className="kicker text-coral-600">
          Where we work
        </p>
        <h2 data-reveal id="map-title" className="text-h2 mt-4">
          From Lagos, <em className="text-teal-700">back home.</em>
        </h2>
      </Reveal>
      <UrhoboMap places={places} programmes={programmes} />
    </section>
  );
}

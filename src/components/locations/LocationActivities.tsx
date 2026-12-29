import { ActivityCards } from "@/components/cards/ActivityCards";
import { getNurseryLabel, type LocationData } from "./location-utils";

export function LocationActivities({ location }: { location: LocationData }) {
  return (
    <section className="border-b border-charcoal/10 bg-surface-warm py-20 md:py-24">
      <div className="max-w-6xl mx-auto px-6">
        <div className="max-w-3xl mb-10">
          <p className="text-xs tracking-[0.4em] uppercase text-mauve-dark mb-5">
            Activities at {getNurseryLabel(location)}
          </p>
          <h2
            className="text-4xl md:text-5xl font-light text-charcoal mb-5"
            style={{ fontFamily: "var(--font-fraunces)" }}
          >
            Play, learning and daily rhythm.
          </h2>
          <p className="text-charcoal-light leading-relaxed">
            These activities are available across Eden nurseries, with the team
            adapting each day to the children&apos;s age, room and needs.
          </p>
        </div>

        <ActivityCards />
      </div>
    </section>
  );
}

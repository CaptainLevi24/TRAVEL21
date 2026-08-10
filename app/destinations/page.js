import { trips } from "@/data/trips";
import TripCard from "@/components/TripCard";
import styles from "./page.module.css";

export const metadata = {
  title: "Destinations — Milo Hart",
  description: "Every trip I've logged, in one place.",
};

export default function DestinationsPage() {
  return (
    <div className={`container section`}>
      <div className="section-head">
        <p className="eyebrow">Destinations</p>
        <h1>Where I&apos;ve been</h1>
        <p className="muted">
          {trips.length} trips logged so far — click into any of them for the
          full story.
        </p>
      </div>
      <div className={styles.grid}>
        {trips.map((trip) => (
          <TripCard key={trip.slug} trip={trip} />
        ))}
      </div>
    </div>
  );
}

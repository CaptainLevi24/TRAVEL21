import Image from "next/image";
import Link from "next/link";
import { trips } from "@/data/trips";
import { photos } from "@/data/photos";
import styles from "./page.module.css";

export default function HomePage() {
  const recentTrips = trips.slice(0, 3);
  const snapshots = photos.slice(0, 4);

  return (
    <>
      <section className={`container ${styles.hero}`}>
        <div className={styles.heroText}>
          <p className="eyebrow">Travel journal</p>
          <h1 className={styles.heading}>
            Hi, I&apos;m Milo — I write software and travel whenever I can get away
            with it.
          </h1>
          <p className={styles.intro}>
            This is a running log of the trips I take, the routes I&apos;d
            recommend, and the ones I&apos;d skip. Currently based in Lisbon,
            usually planning the next one before the last one&apos;s fully
            unpacked.
          </p>
          <div className={styles.actions}>
            <Link href="/destinations" className="btn btn-primary">
              See destinations
            </Link>
            <Link href="/stories" className="btn">
              Read the stories
            </Link>
          </div>
          <p className={styles.stat}>
            <span className={styles.statNumber}>21</span> countries logged so
            far
          </p>
        </div>
        <div className={styles.heroImage}>
          <Image
            src="https://images.unsplash.com/photo-1526392060635-9d6019884377?w=900&q=80"
            alt="Sunrise over Machu Picchu"
            fill
            priority
            sizes="(max-width: 900px) 100vw, 440px"
            className={styles.heroImg}
          />
        </div>
      </section>

      <section className={`container section`}>
        <div className={styles.snapshotsHead}>
          <h2>Recent snapshots</h2>
          <Link href="/gallery" className={styles.viewAll}>
            View full gallery →
          </Link>
        </div>
        <div className={styles.snapshotGrid}>
          {snapshots.map((photo) => (
            <div key={photo.src} className={styles.snapshot}>
              <Image
                src={photo.src}
                alt={photo.alt}
                fill
                sizes="(max-width: 700px) 50vw, 25vw"
                className={styles.snapshotImg}
              />
            </div>
          ))}
        </div>
      </section>

      <section className={`container section`}>
        <div className="section-head">
          <h2>Recent trips</h2>
          <p className="muted">A few of the places I&apos;ve logged lately.</p>
        </div>
        <div className={styles.tripsGrid}>
          {recentTrips.map((trip) => (
            <Link
              key={trip.slug}
              href={`/destinations/${trip.slug}`}
              className={styles.tripCard}
            >
              <div className={styles.tripImageWrap}>
                <Image
                  src={trip.image}
                  alt={trip.title}
                  fill
                  sizes="(max-width: 700px) 100vw, 33vw"
                  className={styles.tripImage}
                />
              </div>
              <div className={styles.tripMeta}>
                <span>{trip.country}</span>
                <span>{trip.date}</span>
              </div>
              <h3 className={styles.tripTitle}>{trip.title}</h3>
            </Link>
          ))}
        </div>
        <div className={styles.moreLink}>
          <Link href="/destinations" className="btn">
            See all destinations
          </Link>
        </div>
      </section>
    </>
  );
}

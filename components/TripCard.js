import Image from "next/image";
import Link from "next/link";
import styles from "./TripCard.module.css";

export default function TripCard({ trip }) {
  return (
    <Link href={`/destinations/${trip.slug}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={trip.image}
          alt={`${trip.title}, ${trip.country}`}
          fill
          sizes="(max-width: 700px) 100vw, 33vw"
          className={styles.image}
        />
        <span className={styles.code}>{trip.code}</span>
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{trip.country}</span>
          <span>{trip.date}</span>
        </div>
        <h3 className={styles.title}>{trip.title}</h3>
        <p className={styles.summary}>{trip.summary}</p>
        <span className={styles.link}>Read the story →</span>
      </div>
    </Link>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { trips, getTripBySlug } from "@/data/trips";
import { posts } from "@/data/posts";
import PostCard from "@/components/PostCard";
import styles from "./page.module.css";

export function generateStaticParams() {
  return trips.map((trip) => ({ slug: trip.slug }));
}

export function generateMetadata({ params }) {
  const trip = getTripBySlug(params.slug);
  if (!trip) return {};
  return {
    title: `${trip.title} — Milo Hart`,
    description: trip.summary,
  };
}

export default function TripPage({ params }) {
  const trip = getTripBySlug(params.slug);
  if (!trip) notFound();

  const relatedPosts = posts.filter((post) => post.tripSlug === trip.slug);

  return (
    <div>
      <div className={styles.imageWrap}>
        <Image
          src={trip.image}
          alt={trip.title}
          fill
          priority
          sizes="100vw"
          className={styles.image}
        />
      </div>

      <div className={`container ${styles.content}`}>
        <Link href="/destinations" className={styles.back}>
          ← All destinations
        </Link>

        <div className={styles.header}>
          <div>
            <p className="eyebrow">{trip.country}</p>
            <h1 className={styles.title}>{trip.title}</h1>
          </div>
          <dl className={styles.facts}>
            <div>
              <dt>Airport</dt>
              <dd>{trip.code}</dd>
            </div>
            <div>
              <dt>When</dt>
              <dd>{trip.date}</dd>
            </div>
            <div>
              <dt>Length</dt>
              <dd>{trip.duration}</dd>
            </div>
          </dl>
        </div>

        <div className={styles.body}>
          {trip.story.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        {relatedPosts.length > 0 && (
          <div className={styles.related}>
            <h2>Stories from this trip</h2>
            <div>
              {relatedPosts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { posts, getPostBySlug } from "@/data/posts";
import { getTripBySlug } from "@/data/trips";
import styles from "./page.module.css";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) return {};
  return {
    title: `${post.title} — Milo Hart`,
    description: post.excerpt,
  };
}

export default function StoryPage({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) notFound();

  const trip = getTripBySlug(post.tripSlug);

  return (
    <article className="container">
      <div className={styles.wrap}>
        <Link href="/stories" className={styles.back}>
          ← All stories
        </Link>

        <p className="eyebrow">
          {post.date} · {post.readTime}
        </p>
        <h1 className={styles.title}>{post.title}</h1>

        {trip && (
          <Link href={`/destinations/${trip.slug}`} className={styles.tripLink}>
            Part of the {trip.title} trip →
          </Link>
        )}

        <div className={styles.imageWrap}>
          <Image
            src={post.image}
            alt={post.title}
            fill
            priority
            sizes="(max-width: 800px) 100vw, 760px"
            className={styles.image}
          />
        </div>

        <div className={styles.body}>
          {post.content.split("\n\n").map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </div>
    </article>
  );
}

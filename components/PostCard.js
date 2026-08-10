import Image from "next/image";
import Link from "next/link";
import styles from "./PostCard.module.css";

export default function PostCard({ post }) {
  return (
    <Link href={`/stories/${post.slug}`} className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 700px) 100vw, 220px"
          className={styles.image}
        />
      </div>
      <div className={styles.body}>
        <div className={styles.meta}>
          <span>{post.date}</span>
          <span>·</span>
          <span>{post.readTime}</span>
        </div>
        <h3 className={styles.title}>{post.title}</h3>
        <p className={styles.excerpt}>{post.excerpt}</p>
      </div>
    </Link>
  );
}

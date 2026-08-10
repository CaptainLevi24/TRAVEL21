import Link from "next/link";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p className={styles.copy}>
          © {year} Milo Hart. Built by hand with Next.js.
        </p>
        <div className={styles.links}>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            Instagram
          </a>
          <a href="mailto:hello@milohart.dev">hello@milohart.dev</a>
          <Link href="/contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}

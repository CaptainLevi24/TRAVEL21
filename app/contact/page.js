import ContactForm from "./ContactForm";
import styles from "./page.module.css";

export const metadata = {
  title: "Contact — Milo Hart",
  description: "Get in touch — trip recommendations always welcome.",
};

export default function ContactPage() {
  return (
    <div className="container section">
      <div className={styles.layout}>
        <div>
          <p className="eyebrow">Contact</p>
          <h1 className={styles.title}>Get in touch</h1>
          <p className={styles.intro}>
            Trip recommendations, questions about a route, or just want to
            say you&apos;ve been to one of these places too — my inbox is
            open.
          </p>

          <ul className={styles.list}>
            <li>
              <span className={styles.label}>Email</span>
              <a href="mailto:hello@milohart.dev">hello@milohart.dev</a>
            </li>
            <li>
              <span className={styles.label}>Instagram</span>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                @milo.on.the.road
              </a>
            </li>
            <li>
              <span className={styles.label}>Based in</span>
              <span>Lisbon, Portugal</span>
            </li>
          </ul>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}

import Image from "next/image";
import styles from "./page.module.css";

export const metadata = {
  title: "About — Milo Hart",
  description: "A little about who's behind this site.",
};

const stats = [
  { label: "Countries visited", value: "21" },
  { label: "Trips logged", value: "14" },
  { label: "Home base", value: "Lisbon, PT" },
  { label: "Currently planning", value: "Sri Lanka" },
];

export default function AboutPage() {
  return (
    <div className="container section">
      <div className={styles.layout}>
        <div className={styles.imageWrap}>
          <Image
            src="https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80"
            alt="Milo on the road"
            fill
            sizes="(max-width: 800px) 100vw, 320px"
            className={styles.image}
          />
        </div>

        <div>
          <p className="eyebrow">About</p>
          <h1 className={styles.title}>Hi, I&apos;m Milo.</h1>

          <div className={styles.body}>
            <p>
              I&apos;m a software developer who spends most of his vacation
              days somewhere without reliable Wi-Fi. This site started as a
              way to keep my own notes straight — which trail to take, which
              hostel to avoid, which street food stall was actually worth the
              wait — and turned into something I just enjoy maintaining.
            </p>
            <p>
              I build this site myself, which is also why it&apos;s plain:
              a Next.js app, some CSS, a folder of trip notes. No CMS, no
              plugins, nothing to fight with when I just want to add a new
              trip after getting home.
            </p>
            <p>
              I mostly travel solo, mostly plan less than I should, and I
              always regret not packing lighter. If you&apos;ve got a
              recommendation for somewhere I haven&apos;t been, I&apos;d
              genuinely love to hear it — see the contact page.
            </p>
          </div>

          <dl className={styles.stats}>
            {stats.map((stat) => (
              <div key={stat.label} className={styles.stat}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}

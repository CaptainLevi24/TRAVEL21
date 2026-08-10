"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "./page.module.css";

export default function Gallery({ photos }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const active = activeIndex !== null ? photos[activeIndex] : null;

  function close() {
    setActiveIndex(null);
  }

  function showNext(e) {
    e.stopPropagation();
    setActiveIndex((i) => (i + 1) % photos.length);
  }

  function showPrev(e) {
    e.stopPropagation();
    setActiveIndex((i) => (i - 1 + photos.length) % photos.length);
  }

  return (
    <>
      <div className={styles.grid}>
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className={styles.tile}
            onClick={() => setActiveIndex(index)}
            aria-label={`Open photo: ${photo.alt}`}
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 700px) 50vw, 25vw"
              className={styles.tileImg}
            />
          </button>
        ))}
      </div>

      {active && (
        <div className={styles.lightbox} onClick={close}>
          <button
            type="button"
            className={styles.close}
            onClick={close}
            aria-label="Close"
          >
            ✕
          </button>
          <button
            type="button"
            className={`${styles.nav} ${styles.navPrev}`}
            onClick={showPrev}
            aria-label="Previous photo"
          >
            ‹
          </button>
          <div className={styles.lightboxImageWrap} onClick={(e) => e.stopPropagation()}>
            <Image
              src={active.src}
              alt={active.alt}
              fill
              sizes="90vw"
              className={styles.lightboxImg}
            />
          </div>
          <button
            type="button"
            className={`${styles.nav} ${styles.navNext}`}
            onClick={showNext}
            aria-label="Next photo"
          >
            ›
          </button>
          <p className={styles.caption}>{active.location}</p>
        </div>
      )}
    </>
  );
}

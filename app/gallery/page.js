import { photos } from "@/data/photos";
import Gallery from "./Gallery";

export const metadata = {
  title: "Gallery — Milo Hart",
  description: "A simple photo gallery from various trips.",
};

export default function GalleryPage() {
  return (
    <div className="container section">
      <div className="section-head">
        <p className="eyebrow">Gallery</p>
        <h1>Photo gallery</h1>
        <p className="muted">A grab bag of shots from different trips. Click any photo to enlarge.</p>
      </div>
      <Gallery photos={photos} />
    </div>
  );
}

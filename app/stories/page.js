import { posts } from "@/data/posts";
import PostCard from "@/components/PostCard";

export const metadata = {
  title: "Stories — Milo Hart",
  description: "Longer write-ups from trips — the stuff that doesn't fit in a caption.",
};

export default function StoriesPage() {
  return (
    <div className="container section">
      <div className="section-head">
        <p className="eyebrow">Stories</p>
        <h1>Notes from the road</h1>
        <p className="muted">
          The longer write-ups — the stuff that doesn&apos;t fit in a photo
          caption.
        </p>
      </div>
      <div>
        {posts.map((post) => (
          <PostCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}

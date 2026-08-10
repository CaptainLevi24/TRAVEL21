import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container section" style={{ textAlign: "center" }}>
      <p className="eyebrow">404</p>
      <h1>Wrong turn.</h1>
      <p className="muted" style={{ marginBottom: "24px" }}>
        This page doesn&apos;t exist — maybe it&apos;s a trip I haven&apos;t
        taken yet.
      </p>
      <Link href="/" className="btn btn-primary">
        Back home
      </Link>
    </div>
  );
}

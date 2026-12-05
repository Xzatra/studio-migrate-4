import { blogCoverText } from "@/lib/blog/cover-text";

/**
 * Text overlay for a blog cover. Place inside a cover/thumbnail box; it
 * fills the box and scales its type with the box width (container units),
 * so the same overlay works on 164px thumbnails and full-width covers.
 * Decorative only: the real title is in the page/card text.
 */
export function BlogCoverText({ slug }: { slug: string }) {
  const text = blogCoverText[slug];
  if (!text) return null;
  return (
    <span className="blog-cover-text" aria-hidden="true">
      <span className="blog-cover-text-inner">
        <span className="blog-cover-kicker">{text.kicker}</span>
        <span className="blog-cover-title">{text.title}</span>
      </span>
    </span>
  );
}

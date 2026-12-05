/*
 * Blog article types. Body text supports inline internal links written as
 * [label](/path); the article page renders them as router links.
 */

export type Faq = { question: string; answer: string };

export type ArticleSection = {
  heading: string;
  /** First paragraph. Supports inline [label](/path) links. */
  body: string;
  /** Extra paragraphs after the first. */
  paragraphs?: string[];
  /** H3 sub-steps rendered under the section. */
  subsections?: { heading: string; body: string }[];
  /** Checklist rendered after the paragraphs. */
  list?: string[];
};

export type Article = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** Short label shown in pills. Omitted until published. */
  date: string;
  image: string;
  readTime: string;
  /** Optional YouTube video shown after the key takeaways. */
  video?: { id: string; title: string };
  intro: string;
  /** Short bullet summary shown near the top of the article. */
  takeaways?: string[];
  sections: ArticleSection[];
  faqs: Faq[];
  /** Internal links shown as pills under the body. */
  links?: { label: string; to: string }[];
  /** Slugs of related posts for "Explore More Posts". */
  related?: string[];
};

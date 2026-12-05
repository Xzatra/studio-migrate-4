/*
 * Shared blog data used by the homepage Blog Preview, the /blog listing and
 * the /blog/$slug article template. Articles live one per file in
 * src/lib/blog/ and are mirrored from khuramshahzad.com/blog.
 * No invented client results or guarantees. Dates omitted until published.
 */

import type { Article } from "./blog/types";
import { whatIsGhl } from "./blog/what-is-gohighlevel";
import { crmChecklist } from "./blog/crm-setup-checklist";
import { followUpAutomation } from "./blog/lead-follow-up-automation";
import { aiAgentUseCases } from "./blog/ai-agent-use-cases";
import { funnelsVsWebsites } from "./blog/funnels-vs-websites";
import { adsCrmFollowUp } from "./blog/ads-crm-follow-up";
import { setUpGhlAccount } from "./blog/how-to-set-up-gohighlevel-account";
import { ghlForBeginners } from "./blog/gohighlevel-for-beginners";

export type { Article, ArticleSection, Faq } from "./blog/types";

export const blogConfig = {
  label: "My Blog",
  heading: "Practical GoHighLevel guides",
  viewAllLabel: "View All Posts",
};

export const blogArticles: Article[] = [
  setUpGhlAccount,
  ghlForBeginners,
  whatIsGhl,
  crmChecklist,
  followUpAutomation,
  aiAgentUseCases,
  funnelsVsWebsites,
  adsCrmFollowUp,
];

export const blogArticleBySlug = (slug: string): Article | undefined =>
  blogArticles.find((a) => a.slug === slug);

/** Curated related posts, topped up with the next articles in order. */
export const relatedArticles = (article: Article, count = 3): Article[] => {
  const picked: Article[] = [];
  for (const s of article.related ?? []) {
    const a = blogArticleBySlug(s);
    if (a && a.slug !== article.slug) picked.push(a);
  }
  const rest = blogArticles.filter(
    (a) => a.slug !== article.slug && !picked.some((p) => p.slug === a.slug),
  );
  return [...picked, ...rest].slice(0, count);
};

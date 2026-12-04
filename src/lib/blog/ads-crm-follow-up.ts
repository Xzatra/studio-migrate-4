import type { Article } from "./types";

export const adsCrmFollowUp: Article = {
  id: "a6",
  slug: "ads-crm-follow-up",
  title: "How to connect paid ads with your CRM follow-up",
  excerpt:
    "Ads only produce leads when the follow-up is connected. Campaign-to-form tracking, attribution, ownership, and why lead quality matters more than cost per lead.",
  category: "Ads & CRM",
  date: "",
  image:
    "https://vibe.filesafe.space/1795791264450580097/assets/994c6f2d-0fc1-4ccb-bd11-a695a2c68be8.png",
  readTime: "8 min read",
  intro:
    "A lead from a paid ad is only as valuable as the follow-up that catches it. If the ad sends traffic to a form that emails someone, you've paid for a lead the system will lose. Connecting the ad to the CRM is what turns spend into booked work.",
  takeaways: [
    "A lead from a paid ad is only as valuable as the follow-up that catches it.",
    "Tag the contact by campaign at the form so you can attribute bookings to ad spend.",
    "Assign an owner the moment the lead lands so it does not sit cold.",
    "Optimise for campaigns that produce bookings, not just the cheapest form fills.",
    "A cheap lead that never books is the most expensive one you bought.",
  ],
  sections: [
    {
      heading: "Campaign-to-form tracking",
      body: "Every campaign should send traffic to a form that captures the source, the campaign, the ad set, the keyword or audience, and writes it to the contact record. Without that, you can't tell which campaign actually produced the leads that booked. Tag the contact at the source so the CRM knows where they came from before any follow-up fires.",
    },
    {
      heading: "Attribution and pipeline entry",
      body: "When the form submits, the contact should enter the pipeline at the right stage, with the right owner, and the right follow-up workflow. Attribution tells you which campaign produced a contact that moved from enquiry to booking, not just which one produced a form fill.",
    },
    {
      heading: "Ownership and booking",
      body: "Assign an owner the moment the lead lands, and let the booking move the contact forward automatically. A lead with no owner sits in the pipeline until it goes cold. The ad did its job when the lead arrived; the system's job is to make sure someone responds before that intent fades.",
    },
    {
      heading: "Lead quality beyond cost per lead",
      body: "Cost per lead tells you what you paid for a form fill. It doesn't tell you whether those leads book, or whether they're the kind of client you actually want. Tie the ad source to the pipeline outcome and optimise for the campaigns that produce booked calls. A cheap lead that never books is the most expensive one you bought.",
    },
    {
      heading: "What to decide before building",
      body: "Before running a campaign, decide where the traffic lands, what the form captures, and what happens after the form submits. If the ad sends traffic to a form that emails someone, you have paid for a lead the system will lose.",
      paragraphs: [
        "Write down the path: campaign, page, form, contact, owner, follow-up, booking. If any link is missing, the lead goes cold.",
      ],
    },
    {
      heading: "A step-by-step walkthrough",
      body: "Here is the build order for connecting ads to CRM follow-up.",
      subsections: [
        {
          heading: "Set up the landing page",
          body: "The ad sends traffic to a focused page with one action: a form that captures the enquiry. A page with five links is a website, not a funnel. See [funnels versus websites](/blog/gohighlevel-funnels-vs-websites) for the difference.",
        },
        {
          heading: "Capture the source on the form",
          body: "The form should write the campaign, the ad set, the keyword or audience, and the source to the contact record. Tag the contact at the source before any follow-up fires.",
        },
        {
          heading: "Create the contact and assign an owner",
          body: "When the form submits, the contact enters the pipeline at the right stage with the right owner. A lead with no owner sits in the pipeline until it goes cold.",
        },
        {
          heading: "Start the follow-up workflow",
          body: "The follow-up fires immediately: a reply with a booking link, then one nudge if no booking. Stop on booking or reply. [How to plan lead follow-up automation](/blog/lead-follow-up-automation-gohighlevel) covers the workflow itself.",
        },
        {
          heading: "Track the pipeline outcome",
          body: "Tie the ad source to the pipeline outcome: which tagged contacts reached the booking stage. That is the link between ad spend and revenue, and it only exists if the form writes the source to the CRM.",
        },
      ],
    },
    {
      heading: "Example scenario: connecting ads to follow-up for a generic local service",
      body: "Consider a generic gutter business running a Google Ads campaign for 'gutter cleaning in [city].' The ad sends traffic to a funnel page with a form that captures the campaign source.",
      paragraphs: [
        "The form creates a contact tagged by that campaign, assigns an owner, and starts the follow-up. The business optimises for the campaigns that produce bookings, not just the cheapest form fills. This is a hypothetical example, not a specific client result.",
      ],
    },
    {
      heading: "Common mistakes and how to avoid them",
      body: "Ads and CRM follow-up fail for predictable reasons. Here are the ones to watch for.",
      list: [
        "Sending ad traffic to the main site instead of a focused funnel",
        "A form that emails someone instead of creating a CRM contact",
        "No campaign source captured on the form, so attribution is impossible",
        "No owner assigned, so the lead sits cold in the pipeline",
        "Optimising for cost per lead instead of which campaigns produce bookings",
        "No follow-up workflow, so the lead waits for a manual reply that may not come",
      ],
    },
    {
      heading: "Pre-launch review checklist",
      body: "Before the campaign goes live, run through this checklist.",
      list: [
        "The landing page has one action and carries tracking",
        "The form captures the campaign source and creates a CRM contact",
        "An owner is assigned the moment the form submits",
        "The follow-up workflow fires with a booking link",
        "Stop conditions halt the follow-up on booking or reply",
        "A test lead walked through the full path from ad to booking",
      ],
    },
    {
      heading: "How to measure whether it's working",
      body: "The connection is working when you can see which campaigns produced contacts that booked, not just which ones produced form fills.",
      paragraphs: [
        "Tie the ad source to the pipeline outcome and optimise for the campaigns that move. The metric that matters is bookings by campaign, not form fills by campaign.",
      ],
    },
    {
      heading: "How this connects to the services I offer",
      body: "Running ads tied to CRM follow-up is part of my [Google and Meta ads service](/services/ads). You can also read [funnels versus websites](/blog/gohighlevel-funnels-vs-websites) for where the ad traffic should land, or [how to plan lead follow-up automation](/blog/lead-follow-up-automation-gohighlevel) for the workflow that catches the lead. The [In Home Trainer case study](/works/in-home-trainer) and the [Lakeshore RV Park case study](/works/lakeshore-rv-park) show ads tied to follow-up in practice. [Book a strategy call](/book) if you want to connect your campaigns to your CRM.",
    },
  ],
  faqs: [
    {
      question: "What's the minimum to connect ads and CRM follow-up?",
      answer:
        "A form that captures the campaign source, creates a contact tagged by that source, assigns an owner, and starts the follow-up workflow. Without those four, a lead from an ad is just an email in someone's inbox.",
    },
    {
      question: "How do I know which ad actually produced bookings?",
      answer:
        "Tag the contact by campaign at the form, then track which tagged contacts reach the booking stage. That link only exists if the form writes the source to the CRM.",
    },
    {
      question: "Should I optimise purely for cost per lead?",
      answer:
        "No. A low cost per lead that produces contacts who never book is worse than a higher one that produces clients. Optimise for the campaigns that lead to bookings.",
    },
  ],
  links: [
    { label: "Google & Meta ads with CRM tracking", to: "/services/ads" },
    { label: "Funnels vs websites", to: "/blog/gohighlevel-funnels-vs-websites" },
    { label: "Lead follow-up automation", to: "/blog/lead-follow-up-automation-gohighlevel" },
    { label: "In Home Trainer case study", to: "/works/in-home-trainer" },
    { label: "Lakeshore RV Park case study", to: "/works/lakeshore-rv-park" },
    { label: "Book a strategy call", to: "/book" },
  ],
  related: [
    "gohighlevel-funnels-vs-websites",
    "lead-follow-up-automation-gohighlevel",
    "what-is-gohighlevel-for-small-business",
  ],
};

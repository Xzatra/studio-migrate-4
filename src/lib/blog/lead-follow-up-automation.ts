import type { Article } from "./types";

export const followUpAutomation: Article = {
  id: "a3",
  slug: "lead-follow-up-automation-gohighlevel",
  title: "How to plan lead follow-up automation in GoHighLevel",
  excerpt:
    "Planning follow-up before you build it, source, first response, owner, timing, stop conditions, and how to keep one lead from getting messaged twice.",
  category: "Automation",
  date: "",
  image:
    "https://vibe.filesafe.space/1795791264450580097/assets/9142a26f-a62a-4841-9c4b-84b0bd1ef028.png",
  readTime: "8 min read",
  intro:
    "Follow-up automation fails for predictable reasons: it messages the wrong lead, at the wrong time, or long after the conversation has moved on. The fix isn't more automation, it's a short plan made before you build anything.",
  takeaways: [
    "Name the lead source and the owner of the first response before building anything.",
    "Set realistic timing and define stop conditions so the sequence does not keep nudging a lead who already replied.",
    "Handle duplicates so one lead never receives two conflicting sequences at once.",
    "Build the simplest workflow that works before adding branches or conditions.",
    "Review the workflow regularly. Automation that no one watches quietly teaches itself the wrong patterns.",
  ],
  sections: [
    {
      heading: "Source, first response, and owner",
      body: "Name where the lead comes from and who owns the first response. The workflow's job is to handle the first reply fast and hand off cleanly, not to replace the human who closes the conversation. If no one is assigned, the automation is just sending messages into a void.",
    },
    {
      heading: "Timing and stop conditions",
      body: "Set realistic timing for each step, and define what stops the sequence: a booking, a reply, a stage change, or the lead marking themselves not interested. Without stop conditions, automation keeps nudging a lead who already answered, which is the fastest way to look careless and lose them.",
    },
    {
      heading: "Handling duplicates and missed bookings",
      body: "Decide what happens when the same lead enters twice from different sources, and what happens when a booking doesn't complete. A duplicate check before the workflow fires, and a fallback when a calendar slot isn't taken, keep the experience clean. The goal is that a lead never receives two conflicting sequences at once.",
    },
    {
      heading: "A sample workflow you can adapt",
      body: "Form submitted → send an immediate reply with a booking link → wait for a booked stage change → if no booking in two days, send one follow-up → stop on booking or reply. That is five steps, it has a clear owner, and it has stop conditions. Build that before you build anything fancier.",
    },
    {
      heading: "What to decide before building",
      body: "Before creating a workflow, answer four questions. Where does the lead come from? Who owns the first response? What is the realistic timing for each step? And what stops the sequence? If you build before answering these, the automation will message the wrong lead at the wrong time, or keep going after the conversation has moved on.",
      paragraphs: [
        "Write the answers in one sentence each. They become the rules the workflow follows. If you cannot answer one of the four questions, you are not ready to build yet. You are ready to map the journey, which comes first. The [CRM setup checklist](/blog/gohighlevel-crm-setup-checklist) covers that mapping step.",
      ],
    },
    {
      heading: "A step-by-step walkthrough",
      body: "Here is the build order for a follow-up workflow that stays under control.",
      subsections: [
        {
          heading: "Define the trigger",
          body: "The trigger is the event that starts the workflow: a form submission, a stage change, or a missed call. Pick one trigger per workflow so you can predict what starts it. Multiple triggers on one workflow make it hard to debug when something fires unexpectedly.",
        },
        {
          heading: "Set the first reply",
          body: "The first reply should go out immediately and carry a clear next step, usually a booking link. Speed of first response is the single biggest reason automation helps. The message should sound like a person, not a template.",
        },
        {
          heading: "Add the follow-up steps",
          body: "After the first reply, add one or two follow-up steps with realistic gaps between them. Two days, then four days. Do not stack five messages in the first week. That turns a lead off, not on.",
        },
        {
          heading: "Set the stop conditions",
          body: "Define what halts the sequence: a booking, a reply, a stage change, or the lead marking themselves not interested. Without stop conditions, the workflow keeps messaging a lead who already answered.",
        },
        {
          heading: "Test with a dummy lead",
          body: "Run a test contact through the workflow before it goes live. Confirm the first reply fires, the follow-ups send at the right time, and the stop conditions work. If the first real lead hits a gap, the team will stop trusting the automation.",
        },
      ],
    },
    {
      heading: "Example scenario: automating follow-up for a generic service business",
      body: "Consider a generic home-services business where enquiries come from a website form and the owner replies when they can, which might be hours later. By then the lead has moved on or found a competitor who answered first.",
      paragraphs: [
        "The workflow is simple: form submitted triggers an immediate reply with a booking link, then one follow-up two days later if no booking has happened, then stop on booking or reply. The owner stops being the bottleneck on the first response, and no lead waits in silence. This is a hypothetical example to show the pattern, not a specific client result.",
      ],
    },
    {
      heading: "Common mistakes and how to avoid them",
      body: "Follow-up automation fails for predictable reasons. Here are the ones to watch for.",
      list: [
        "No stop conditions, so the workflow keeps messaging after a reply",
        "Multiple triggers on one workflow, making it hard to debug",
        "Five messages in the first week, which turns leads off",
        "No duplicate check, so one lead gets two conflicting sequences",
        "No owner assigned, so the automation sends into a void",
        "No test with a dummy lead before going live",
      ],
    },
    {
      heading: "Pre-launch review checklist",
      body: "Before the workflow goes live, run through this checklist.",
      list: [
        "The trigger fires only on the intended event",
        "The first reply sends immediately with a booking link",
        "Follow-up steps have realistic gaps, not stacked in one day",
        "Stop conditions halt on booking, reply, or not interested",
        "A duplicate check prevents two sequences on one lead",
        "A test lead walked through the full path cleanly",
      ],
    },
    {
      heading: "How to measure whether it's working",
      body: "The workflow is working when the first reply goes out faster than before and leads stop going cold from a slow response. Watch for leads who reply and then keep getting automated messages. That means a stop condition is missing.",
      paragraphs: [
        "Watch for leads who never get a first reply. That means the trigger is not firing. The metric that matters is how many enquiries get a timely first response, not how many messages the workflow sent.",
      ],
    },
    {
      heading: "How this connects to the services I offer",
      body: "Planning and building follow-up automation is part of my [automation and AI agents service](/services/automation-ai). You can also read the [CRM setup checklist](/blog/gohighlevel-crm-setup-checklist) for the foundation the workflow sits on, or [what an AI agent should handle](/blog/gohighlevel-ai-agent-use-cases) for where conversational automation fits in. The [In Home Trainer case study](/works/in-home-trainer) shows follow-up and an AI agent working together. [Book a strategy call](/book) if you want to map your follow-up before building it.",
    },
  ],
  faqs: [
    {
      question: "How soon should the first automated reply go out?",
      answer:
        "Immediately. The first reply should be near-instant and carry a clear next step, usually a booking link. Speed of first response is the single biggest reason automation helps.",
    },
    {
      question: "What stops a follow-up sequence?",
      answer:
        "A booking, a reply, a stage change, or the lead marking themselves not interested. Define these before launch so the workflow doesn't keep messaging a lead who has already moved on.",
    },
    {
      question: "How do I stop a lead getting messaged twice?",
      answer:
        "Use a duplicate or entry-condition check before the workflow fires, for example, 'only if the contact is not already in an active booking sequence.' One lead, one sequence.",
    },
  ],
  links: [
    { label: "Automation & AI agents service", to: "/services/automation-ai" },
    { label: "The CRM setup checklist", to: "/blog/gohighlevel-crm-setup-checklist" },
    { label: "What an AI agent should handle", to: "/blog/gohighlevel-ai-agent-use-cases" },
    { label: "In Home Trainer case study", to: "/works/in-home-trainer" },
    { label: "Book a strategy call", to: "/book" },
  ],
  related: [
    "gohighlevel-crm-setup-checklist",
    "gohighlevel-ai-agent-use-cases",
    "ads-crm-follow-up",
  ],
};

import type { Article } from "./types";

export const crmChecklist: Article = {
  id: "a2",
  slug: "gohighlevel-crm-setup-checklist",
  title: "A practical GoHighLevel CRM setup checklist",
  excerpt:
    "A build order for setting up a GoHighLevel CRM around a real customer journey, fields, pipeline, calendars, ownership, and what to test before launch.",
  category: "CRM Setup",
  date: "",
  image:
    "https://vibe.filesafe.space/1795791264450580097/assets/a32f1c83-e79d-4714-88d1-eaa0ad7765b3.png",
  readTime: "8 min read",
  intro:
    "A good CRM setup isn't measured by how many features you turned on. It's measured by whether every enquiry has a clear owner and a visible next step. This is the build order I follow so the system stays usable past the first week.",
  takeaways: [
    "Map the customer journey before creating any field or pipeline stage.",
    "Build only the custom fields and stages the journey actually needs.",
    "Assign an owner to every stage so no contact sits without a next step.",
    "Test the full path with a dummy lead before the first real enquiry.",
    "A setup the team trusts beats one with every feature turned on.",
  ],
  sections: [
    {
      heading: "Map the customer journey first",
      body: "Before any field is created, write out the journey a lead takes from first contact to booking. Note where they come from, who responds, and where things currently stall. The CRM is built to match that journey, not the platform's default labels. If you are new to the platform, start with [what GoHighLevel is for a small business](/blog/what-is-gohighlevel-for-small-business).",
    },
    {
      heading: "Fields, pipeline, and ownership",
      body: "Set up only the custom fields the journey actually needs. Build the pipeline stages to mirror the real stages a lead moves through, and assign an owner to every stage so a contact is never sitting in the system without someone responsible for it. If a stage has no owner, follow-up will quietly stop there.",
    },
    {
      heading: "Calendars and forms",
      body: "Calendars and forms come after the pipeline, because they feed it. Each form should create a contact, drop them into the right stage, and capture the details the team needs to respond. The booking calendar should move the contact forward automatically so no one has to update the pipeline by hand.",
    },
    {
      heading: "The testing checklist",
      body: "Before launch, walk a test lead through every entry point: each form, each calendar, each message that should fire. Confirm the contact lands in the right stage, the owner is assigned, and the follow-up sends. If the first real enquiry doesn't flow cleanly, the team will stop trusting the system, so test the path before you rely on it.",
    },
    {
      heading: "What to decide before building",
      body: "Before building anything, write down the journey a lead takes from first contact to booking. Note where they come from, who responds, and where things stall. This is not a document you file away. It is the reference you check every time you decide whether to add a field, a stage, or a workflow.",
      paragraphs: [
        "If a proposed addition does not serve a step in that journey, it does not belong in the first build. The most common setup mistake is adding fields and stages for situations that might happen someday, which creates noise the team has to work around every day.",
      ],
    },
    {
      heading: "A step-by-step walkthrough",
      body: "Here is the build order I follow, in the sequence that keeps the system usable.",
      subsections: [
        {
          heading: "Map the journey",
          body: "Write the stages a lead passes through in plain language. New enquiry, booked a call, proposal sent, won, lost. Those are your pipeline stages. Do not add stages the team does not use.",
        },
        {
          heading: "Set up contacts and fields",
          body: "Create the contact record and only the custom fields the journey needs. Name, email, phone, and one or two fields that capture what the team asks on a first call. Unused fields create noise and make the record harder to read.",
        },
        {
          heading: "Build the pipeline",
          body: "Create the stages from the journey map. Assign an owner to every stage so a contact is never sitting without someone responsible. If a stage has no owner, follow-up will quietly stop there.",
        },
        {
          heading: "Add calendars and forms",
          body: "Each form creates a contact, captures the source, and drops the lead into the right stage. The booking calendar moves the contact forward automatically so no one updates the pipeline by hand.",
        },
        {
          heading: "Build the first workflow",
          body: "One workflow: immediate reply with a booking link, then one follow-up if no booking. Stop on booking or reply. Build that before anything more complex. See [how to plan lead follow-up automation](/blog/lead-follow-up-automation-gohighlevel) for the details.",
        },
      ],
    },
    {
      heading: "Example scenario: setting up a CRM for a generic service business",
      body: "Consider a generic consulting business that gets enquiries from a website form, a referral, and an occasional ad. Today, each lands in an inbox and gets replied to when someone remembers. The spreadsheet tracking leads is updated whenever someone has time, which is rarely.",
      paragraphs: [
        "The CRM setup starts with three pipeline stages (new enquiry, call booked, proposal sent) and a form for each source that tags the lead by where they came from. One workflow handles the first reply and the booking nudge. The owner can see every enquiry in the pipeline and knows which ones are waiting on them. This is a hypothetical example, not a specific client story.",
      ],
    },
    {
      heading: "Common mistakes and how to avoid them",
      body: "The mistakes that break a CRM setup are predictable. Here are the ones to watch for.",
      list: [
        "Too many pipeline stages the team does not use",
        "Custom fields created 'just in case' that never get filled in",
        "No owner on a stage, so leads sit untouched",
        "Forms that email someone instead of creating a CRM contact",
        "No end-to-end test with a dummy lead before launch",
        "Building every workflow at once instead of starting with the first reply",
      ],
    },
    {
      heading: "Pre-launch review checklist",
      body: "Before the first real enquiry, walk a test lead through every entry point. This is the checklist I run.",
      list: [
        "Each form creates a contact in the right pipeline stage",
        "Every stage has an owner assigned",
        "The first-reply workflow fires and sends the booking link",
        "A booking moves the contact to the next stage automatically",
        "Stop conditions halt the follow-up on a reply or booking",
        "The team can see every lead in the pipeline and knows the next step",
      ],
    },
    {
      heading: "How to measure whether the setup is working",
      body: "The setup is working when every enquiry has an owner and a visible next step, and the first reply goes out faster than before. Watch for leads that sit in one stage longer than they should. That is where the next improvement lives.",
      paragraphs: [
        "If the team stops using the system within the first month, the setup was too complicated. The fix is to simplify, not to add more automation. A CRM the team trusts and uses daily is worth more than one with every feature turned on that no one opens.",
      ],
    },
    {
      heading: "How this connects to the services I offer",
      body: "This checklist is the build order I follow in my [CRM setup service](/services/crm-setup). If you want it done for you, that is the service to look at. You can also read [what GoHighLevel is for a small business](/blog/what-is-gohighlevel-for-small-business) for the broader picture, or see the [MFA Underwriting case study](/works/mfa-underwriting) for a real migration. [Book a strategy call](/book) if you want to talk through your current setup.",
    },
  ],
  faqs: [
    {
      question: "How many pipeline stages should I start with?",
      answer:
        "Start with the stages a lead actually passes through today, usually four to six. Add stages only when the journey genuinely needs them. More stages than the team uses just creates gaps where leads sit untouched.",
    },
    {
      question: "Should every contact have an owner?",
      answer:
        "Yes. A contact without an owner is the most common reason follow-up stops. Assign ownership per stage or per source so every enquiry has someone responsible for the next step.",
    },
    {
      question: "What's the most skipped part of the setup?",
      answer:
        "Testing the full path with a dummy lead. Teams often build the pipeline and forms but never run a contact through end to end, so the first real enquiry hits a gap no one noticed.",
    },
  ],
  links: [
    { label: "GoHighLevel CRM setup service", to: "/services/crm-setup" },
    {
      label: "What GoHighLevel is for small business",
      to: "/blog/what-is-gohighlevel-for-small-business",
    },
    { label: "Lead follow-up automation", to: "/blog/lead-follow-up-automation-gohighlevel" },
    { label: "MFA Underwriting case study", to: "/works/mfa-underwriting" },
    { label: "Book a strategy call", to: "/book" },
  ],
  related: [
    "what-is-gohighlevel-for-small-business",
    "lead-follow-up-automation-gohighlevel",
    "gohighlevel-ai-agent-use-cases",
  ],
};

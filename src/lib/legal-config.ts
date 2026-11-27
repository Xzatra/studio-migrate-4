/*
 * Legal page content — Privacy Policy & Terms of Service.
 *
 * Based on the KDM Growth LLC terms published at kdmgrowth.com, adapted for
 * this website (strategy-call booking, contact form, GoHighLevel services).
 * Contact details are KDM Growth LLC's published business details.
 * Have these reviewed by a legal professional before relying on them.
 */

export interface LegalContentItem {
  type: "paragraph" | "subheading" | "list";
  text?: string;
  items?: string[];
}

export interface LegalBlock {
  number: string;
  heading: string;
  content: LegalContentItem[];
}

export interface LegalPageConfig {
  slug: string;
  title: string;
  breadcrumb: string;
  blocks: LegalBlock[];
}

const EFFECTIVE = "Effective date: November 27, 2026. Last updated: November 27, 2026.";

const contactItems = [
  "KDM Growth LLC",
  "Email: support@kdmgrowth.com",
  "Phone: +1 (817) 382-3272",
  "Address: 651 N Broad St., Middletown, DE 19709, United States",
];

export const privacyPolicyConfig: LegalPageConfig = {
  slug: "/privacy-policy",
  title: "Privacy Policy",
  breadcrumb: "Privacy Policy",
  blocks: [
    {
      number: "01",
      heading: "Who We Are",
      content: [
        { type: "paragraph", text: EFFECTIVE },
        {
          type: "paragraph",
          text: "This website is operated by Khuram Shahzad through KDM Growth LLC (“we,” “us,” or “our”). This Privacy Policy explains what information we collect when you visit this website, book a strategy call, or contact us, and how we use and protect it.",
        },
      ],
    },
    {
      number: "02",
      heading: "Information We Collect",
      content: [
        { type: "subheading", text: "Information you provide" },
        {
          type: "list",
          items: [
            "Your name, email address and phone number when you book a call or submit a form.",
            "Business details you share, such as your company name, website, current tools and goals.",
            "Any messages, files or answers you send us before or during a project.",
          ],
        },
        { type: "subheading", text: "Information collected automatically" },
        {
          type: "list",
          items: [
            "Device, browser and operating system information.",
            "Pages visited, referring pages and approximate location based on IP address.",
            "Cookies and similar technologies used for site functionality and analytics.",
          ],
        },
      ],
    },
    {
      number: "03",
      heading: "How We Use Your Information",
      content: [
        {
          type: "list",
          items: [
            "To schedule, confirm and remind you about booked calls.",
            "To reply to enquiries and prepare proposals.",
            "To deliver the CRM, automation, funnel, website and advertising services you engage us for.",
            "To send service-related emails and SMS messages you have agreed to receive.",
            "To understand how the website is used and improve it.",
            "To meet legal, tax and accounting obligations.",
          ],
        },
      ],
    },
    {
      number: "04",
      heading: "SMS and Email Communications",
      content: [
        {
          type: "paragraph",
          text: "If you provide your phone number and agree to receive text messages, we may send appointment confirmations, reminders and follow-ups related to your enquiry. Message frequency varies. Message and data rates may apply. Reply STOP to opt out at any time, or HELP for help. You can unsubscribe from emails using the link in any message.",
        },
        {
          type: "paragraph",
          text: "Mobile numbers and SMS opt-in consent are never sold or shared with third parties or affiliates for their marketing purposes.",
        },
      ],
    },
    {
      number: "05",
      heading: "How We Share Information",
      content: [
        {
          type: "paragraph",
          text: "We do not sell your personal information. We share it only with service providers that help us run this website and our services, such as our CRM and scheduling platform, email and SMS providers, analytics tools and payment processors. They may use it only to provide those services to us. We may also disclose information when required by law.",
        },
      ],
    },
    {
      number: "06",
      heading: "Data Retention and Security",
      content: [
        {
          type: "paragraph",
          text: "We keep personal information only as long as needed for the purposes above or as required by law. We use reasonable technical and organisational measures to protect it, but no method of transmission or storage over the internet is completely secure.",
        },
      ],
    },
    {
      number: "07",
      heading: "Your Rights",
      content: [
        {
          type: "paragraph",
          text: "Depending on where you live, you may have the right to:",
        },
        {
          type: "list",
          items: [
            "Request a copy of the personal information we hold about you.",
            "Ask us to correct inaccurate information.",
            "Ask us to delete your information, where applicable.",
            "Withdraw consent to marketing emails or SMS at any time.",
          ],
        },
        {
          type: "paragraph",
          text: "To make a request, email support@kdmgrowth.com.",
        },
      ],
    },
    {
      number: "08",
      heading: "Third-Party Links",
      content: [
        {
          type: "paragraph",
          text: "This website links to external sites such as social media profiles and the GHL Growth Success Academy. We are not responsible for the content or privacy practices of those websites.",
        },
      ],
    },
    {
      number: "09",
      heading: "Children’s Privacy",
      content: [
        {
          type: "paragraph",
          text: "This website and our services are intended for people aged 18 and over. We do not knowingly collect personal information from children.",
        },
      ],
    },
    {
      number: "10",
      heading: "Changes to This Policy",
      content: [
        {
          type: "paragraph",
          text: "We may update this Privacy Policy from time to time. Changes will be posted on this page with a new effective date.",
        },
      ],
    },
    {
      number: "11",
      heading: "Contact Us",
      content: [{ type: "list", items: contactItems }],
    },
  ],
};

export const termsOfServiceConfig: LegalPageConfig = {
  slug: "/terms-of-service",
  title: "Terms of Service",
  breadcrumb: "Terms of Service",
  blocks: [
    {
      number: "01",
      heading: "Acceptance of Terms",
      content: [
        { type: "paragraph", text: EFFECTIVE },
        {
          type: "paragraph",
          text: "These Terms of Service (“Terms”) govern your access to and use of this website and the services provided by Khuram Shahzad through KDM Growth LLC (“we,” “us,” or “our”). By using the website or our services, you agree to these Terms and to our Privacy Policy. If you do not agree, do not use the website or services.",
        },
      ],
    },
    {
      number: "02",
      heading: "Eligibility",
      content: [
        {
          type: "paragraph",
          text: "You must be at least 18 years old and able to enter into a binding contract to use our services.",
        },
      ],
    },
    {
      number: "03",
      heading: "Services Provided",
      content: [
        {
          type: "paragraph",
          text: "We provide GoHighLevel CRM setup, pipelines and calendars, workflow and lead follow-up automation, AI agents, sales funnels, websites, Google Ads and Meta Ads management, and GoHighLevel training. The scope, deliverables, timeline and price of each engagement are set out in a separate proposal or agreement, which takes priority over these Terms where they differ.",
        },
      ],
    },
    {
      number: "04",
      heading: "Strategy Calls",
      content: [
        {
          type: "paragraph",
          text: "Booking a strategy call does not create a client relationship or an obligation to buy. Please reschedule or cancel through the link in your confirmation if you cannot attend.",
        },
      ],
    },
    {
      number: "05",
      heading: "Your Obligations",
      content: [
        { type: "paragraph", text: "You agree not to:" },
        {
          type: "list",
          items: [
            "Use the website or services for unlawful purposes.",
            "Harm, disrupt or interfere with the website or services.",
            "Violate applicable laws or the rights of others.",
            "Use automated systems to access the website without permission.",
            "Attempt unauthorised access to systems or data.",
          ],
        },
        {
          type: "paragraph",
          text: "For client projects, you agree to provide accurate information, account access, content and approvals on time. Delays on your side may affect delivery timelines. You are responsible for making sure your marketing messages, including email and SMS, comply with applicable laws.",
        },
      ],
    },
    {
      number: "06",
      heading: "Payment and Billing",
      content: [
        {
          type: "paragraph",
          text: "If you buy paid services or products, you agree to provide accurate billing information and authorise us or our payment processor to charge your payment method according to the agreed pricing. Third-party software subscriptions, ad spend and usage fees (for example SMS, calls or AI usage) are your responsibility unless your agreement says otherwise.",
        },
      ],
    },
    {
      number: "07",
      heading: "Intellectual Property",
      content: [
        {
          type: "paragraph",
          text: "All content on this website, including text, graphics, logos and training material, is owned by KDM Growth LLC or its licensors and protected by U.S. intellectual property laws. You may not copy, modify or distribute it without written permission. Ownership of project deliverables is set out in your project agreement.",
        },
      ],
    },
    {
      number: "08",
      heading: "Third-Party Platforms and Links",
      content: [
        {
          type: "paragraph",
          text: "Our services rely on third-party platforms such as GoHighLevel, Google and Meta. We are not responsible for their availability, policy changes or account decisions. This website may also link to third-party websites whose content we do not control.",
        },
      ],
    },
    {
      number: "09",
      heading: "No Guarantee of Results",
      content: [
        {
          type: "paragraph",
          text: "We work to build effective systems, but results depend on factors outside our control, including your offer, market, budget and follow-through. We do not guarantee specific leads, sales or revenue.",
        },
      ],
    },
    {
      number: "10",
      heading: "Termination",
      content: [
        {
          type: "paragraph",
          text: "We may suspend or end your access to the website or services if we believe you have violated these Terms or acted unlawfully. Client engagements may be ended according to the terms of the relevant agreement.",
        },
      ],
    },
    {
      number: "11",
      heading: "Limitation of Liability",
      content: [
        {
          type: "paragraph",
          text: "To the fullest extent permitted by law, KDM Growth LLC will not be liable for any indirect, incidental, special or consequential damages arising from your use of, or inability to use, the website or services. Our total liability for any claim will not exceed the amount you paid us for the service giving rise to the claim in the three months before it arose.",
        },
      ],
    },
    {
      number: "12",
      heading: "Indemnification",
      content: [
        {
          type: "paragraph",
          text: "You agree to indemnify and hold harmless KDM Growth LLC, its team members and partners from claims, damages and expenses arising from your use of the website or services or your violation of these Terms.",
        },
      ],
    },
    {
      number: "13",
      heading: "Governing Law",
      content: [
        {
          type: "paragraph",
          text: "These Terms are governed by the laws of the State of Delaware, United States, without regard to conflict-of-law principles.",
        },
      ],
    },
    {
      number: "14",
      heading: "Changes to These Terms",
      content: [
        {
          type: "paragraph",
          text: "We may update these Terms at any time. Changes will be posted on this page with a new effective date. Continued use of the website or services means you accept the updated Terms.",
        },
      ],
    },
    {
      number: "15",
      heading: "Contact Us",
      content: [{ type: "list", items: contactItems }],
    },
  ],
};

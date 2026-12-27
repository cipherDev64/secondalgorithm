// Privacy policy and terms. Plain English on purpose. If the way the studio works changes, change this
// file and the `updated` date with it: a policy we don’t follow is worse than none.

// A paragraph, or a list of points.
export type LegalBlock = string | string[];
export type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  intro: string;
  short: string[];
  sections: { id: string; heading: string; body: LegalBlock[] }[];
};

const updated = "27 December 2026";

export const privacy: LegalDoc = {
  title: "Privacy policy",
  description: "What Second Algorithm collects, why, how long we keep it, and the rules our team follows with your data.",
  updated,
  intro:
    "This page covers this website, the calls you book with us, the emails you send us, and the data we handle while working on your project. “We” means Second Algorithm, an independent digital studio in Bengaluru, India.",
  short: [
    "This website has no contact form, no advertising trackers and no cookies of ours. We only see overall visitor counts.",
    "We only learn who you are if you email us, book a call, or hire us.",
    "We never sell your data or share it for anyone else’s marketing.",
    "Your customers’ data belongs to you. We use it only to do the work you asked for.",
    "Write to hello@secondalgorithm.space to see, correct or delete what we hold.",
  ],
  sections: [
    {
      id: "website",
      heading: "When you visit this website",
      body: [
        "You can read every page without telling us who you are. We don’t run advertising pixels or social media trackers here, and we don’t set cookies. Fonts, photos and video are served from this site.",
        "We use Cloudflare Web Analytics to see overall numbers, such as how many people visited a page and how fast it loaded. A small script from Cloudflare sends it the page address, the page you came from, your browser type and loading times. It doesn’t use cookies, and we don’t use it to follow you or work out who you are.",
        "Vercel, which hosts this site, and Cloudflare, which protects and delivers it, receive basic technical details with every request, as any web host does: your IP address, approximate location worked out from it, browser type, the page requested and the time. This keeps the site running and protects it from abuse. Cloudflare may set a strictly necessary security cookie if it needs to check that a visitor isn’t a bot.",
        "Links to Cal.com, X, Instagram and client websites take you to services we don’t control. Their own privacy policies apply once you’re there.",
      ],
    },
    {
      id: "contact",
      heading: "When you email us or book a call",
      body: [
        "If you email us, we receive your name, your email address and whatever you choose to write or attach.",
        "If you book a call, Cal.com collects your name, email address, time zone, chosen slot and any notes you add, and passes them to us so the call can happen.",
        "We use these details to reply, hold the call, prepare a quote and keep a record of what we agreed. We don’t add you to a mailing list, and we won’t record a call unless everyone on it agrees first.",
        "Please don’t send passwords, bank details, health information or identity documents by email. If a project needs something sensitive, ask us first and we’ll agree a safer way to share it.",
      ],
    },
    {
      id: "project",
      heading: "When we work on your project",
      body: [
        "To do the work we may need contact details for your team, brand files, content, access to your accounts, and billing details for invoices. We ask only for what the project needs.",
        "Sometimes your systems contain other people’s data, such as customer enquiries or bookings. You decide why and how that data is used. We handle it on your instructions, only for the project, and never for our own purposes. We’re happy to sign a data processing agreement if you need one.",
        "Where we can, we build and test with made-up data instead of real customer records.",
      ],
    },
    {
      id: "why",
      heading: "Why we’re allowed to use it",
      body: [
        "We use personal data only when we have a proper reason to:",
        [
          "You gave it to us for a clear purpose, such as asking for a quote or booking a call.",
          "We need it to carry out a contract with you.",
          "The law requires it, for example for tax and accounting records.",
          "We need it to keep our systems secure, in a way that doesn’t override your rights.",
        ],
        "Where we rely on your consent, you can withdraw it at any time by emailing us. That won’t affect anything done before you withdrew it.",
      ],
    },
    {
      id: "sharing",
      heading: "Who else sees it",
      body: [
        "We share data only with services that help us do the work, and only as much as they need:",
        [
          "Vercel, which hosts this website.",
          "Cloudflare, which delivers and protects this website and counts visits.",
          "Cal.com, which runs our booking page.",
          "Our email, file storage, design, code hosting and accounting providers.",
          "Tools we agree with you for your project, such as a content management system or an automation service.",
          "Professional advisers, or public authorities when the law requires it.",
        ],
        "Ask us and we’ll tell you exactly which providers handle your project’s data. Some of them store data outside India. When that happens, we choose established providers whose terms commit them to protecting it.",
        "We don’t sell personal data. We don’t trade it. We don’t share it with advertisers.",
      ],
    },
    {
      id: "ai",
      heading: "How we use AI tools",
      body: [
        "We use AI tools in our own work, for example to help sort our inbox, draft project notes, write code and check for mistakes. This means a message you send us may be processed by an AI provider on our behalf.",
        "These are the limits we work within:",
        [
          "We don’t put passwords, access keys, payment details or your customers’ personal data into general-purpose AI tools.",
          "We don’t use your data to train AI models of our own, and we choose tools and settings that don’t allow providers to train on it.",
          "A person reviews AI-assisted work before it reaches you.",
          "If your project itself includes an AI feature, we tell you which provider it uses and what data it sends before it goes live.",
        ],
        "If you’d rather we kept AI tools away from your project or your messages, tell us and we will.",
      ],
    },
    {
      id: "retention",
      heading: "How long we keep it",
      body: [
        [
          "Enquiries that don’t become projects: up to 12 months after our last message, then deleted.",
          "Project files and messages: for the length of the project and up to 24 months after, so we can answer questions and fix problems.",
          "Access to your accounts, and any copies of your customers’ data: removed within 30 days of the project or care plan ending.",
          "Contracts, invoices and payment records: for as long as Indian tax and company law requires.",
        ],
        "You can ask us to delete things sooner. We will, unless the law says we must keep them. Copies in backups are removed as those backups expire.",
      ],
    },
    {
      id: "team-rules",
      heading: "The rules our team follows",
      body: [
        "Everyone who works with us, including freelancers, agrees to these rules before they touch client data:",
        [
          "Least access. You get access only to the projects you’re working on, and lose it when your part is done.",
          "Your own login. We don’t share accounts. Where a client’s tool allows it, we ask to be invited as a user instead of being given a password.",
          "Passwords live in a password manager, never in chats, emails, documents or code. Two-factor sign-in is on wherever it’s offered.",
          "Devices are locked with a password, encrypted and kept up to date. No client files on shared or public computers.",
          "No client data in personal email, personal cloud storage or personal messaging backups.",
          "Test with made-up data. If real data is truly needed, get the client’s approval and delete it afterwards.",
          "Never post a client’s work, screens, numbers or names in public without their written approval.",
          "Follow the AI limits on this page.",
          "If something looks wrong, such as a lost laptop, a strange login or a file sent to the wrong person, tell the team straight away. Nobody gets in trouble for reporting quickly.",
          "When a project ends, hand over, remove access and delete what we no longer need. Someone checks that it’s done.",
        ],
      ],
    },
    {
      id: "breach",
      heading: "If something goes wrong",
      body: [
        "No system is perfectly secure. If personal data we hold is lost, leaked or accessed by someone who shouldn’t have it, we will contain it, work out what happened and fix the cause.",
        "We’ll tell affected clients and people without undue delay, in plain language: what happened, what data was involved, what we’re doing about it and what you can do to protect yourself. We’ll also report it to the authorities where the law requires it.",
      ],
    },
    {
      id: "rights",
      heading: "Your rights",
      body: [
        "Wherever you live, you can ask us to:",
        [
          "Tell you what personal data we hold about you and who we’ve shared it with.",
          "Correct or update it.",
          "Delete it.",
          "Stop using it, or withdraw consent you gave earlier.",
          "Give you a copy you can take elsewhere.",
        ],
        "Email hello@secondalgorithm.space with “Privacy” in the subject line. We’ll confirm we’ve received it, check it’s really you, and answer within 30 days. There’s no charge.",
        "In India, the Digital Personal Data Protection Act, 2023 is coming into force in stages. It also lets you name someone to use your rights if you die or can’t act for yourself. If you live in the EU or UK, you have rights under the GDPR, including the right to complain to your local data protection authority.",
        "If your data reached us through one of our clients, such as a salon you booked with, please ask them first. We’ll help them respond.",
      ],
    },
    {
      id: "children",
      heading: "Children",
      body: [
        "Our services are for businesses. We don’t knowingly collect personal data from anyone under 18. If you think a child has sent us their details, write to us and we’ll delete them.",
      ],
    },
    {
      id: "complaints",
      heading: "Questions, complaints and changes",
      body: [
        "For any privacy question or complaint, write to hello@secondalgorithm.space. It goes to the people who run the studio. If you’re in India and our answer doesn’t settle it, you can take a complaint to the Data Protection Board of India once its complaint process applies to your case.",
        "When we change this policy, we update the date at the top. If a change affects how we use data you’ve already given us, we’ll tell you directly.",
      ],
    },
  ],
};

export const terms: LegalDoc = {
  title: "Terms",
  description: "The terms for using this website and for working with Second Algorithm.",
  updated,
  intro:
    "Part of this page covers using our website. The rest covers how we work with clients. “We” means Second Algorithm, an independent digital studio in Bengaluru, India. “You” means the person or business using this site or hiring us.",
  short: [
    "The quote you accept is the agreement. If it says something different from this page, the quote wins.",
    "The price is agreed in writing before work starts. Extra work is never billed without your written yes.",
    "Your domain, hosting and accounts are set up in your name or moved to you. Our work becomes yours once it’s fully paid for.",
    "If something we built is broken, tell us and we’ll put it right.",
    "Either of us can end a project in writing. You pay for work done up to that point.",
  ],
  sections: [
    {
      id: "site",
      heading: "Using this website",
      body: [
        "You’re welcome to read, link to and share this site. Please don’t copy its design or content as your own, try to break into it, overload it, or use it to do anything unlawful.",
        "What we write here is general information, not advice for your particular business, and it isn’t a binding offer. We try to keep it accurate, but we can’t promise it’s always complete or that the site is always available.",
        "Links to other websites are there to help. We’re not responsible for what’s on them.",
      ],
    },
    {
      id: "quote",
      heading: "Quotes and starting work",
      body: [
        "After our first call we send a written quote. It sets out what we’ll make, what’s not included, the price, the payment dates and a dated plan.",
        "A project starts when you accept the quote in writing (email counts) and make any first payment it asks for. Your accepted quote and these terms together form our agreement. If they disagree, the quote wins.",
        "A quote is valid for 30 days unless it says otherwise.",
      ],
    },
    {
      id: "payment",
      heading: "Payment",
      body: [
        "You pay the amounts, on the dates, in your quote. The quote says whether tax is included. Your bank’s own transfer and currency charges are yours to cover.",
        "Costs for outside services, such as domains, hosting, fonts, stock images, software plans and advertising spend, are yours unless the quote includes them. We’ll tell you about them before you commit.",
        "If a payment is late, we’ll remind you. If it’s still unpaid 14 days after the due date, we may pause work until it’s settled, and the dates in the plan will move.",
      ],
    },
    {
      id: "changes",
      heading: "Changes along the way",
      body: [
        "Your quote says how many rounds of changes are included at each stage. Small adjustments are part of the work.",
        "If you’d like something that isn’t in the quote, we’ll tell you what it adds in cost and time, and start only when you agree in writing.",
      ],
    },
    {
      id: "your-part",
      heading: "What we need from you",
      body: [
        [
          "One person who can make decisions and give feedback.",
          "Content, access and answers by the dates in the plan.",
          "The right to use everything you give us, including text, photos, logos and customer data.",
          "Your own checks that the finished work meets the rules of your industry.",
        ],
        "If we’re waiting on something, the plan moves by the same amount of time. If a project goes quiet for 60 days, we may close it, invoice the work done so far and give you a new plan when you’re ready to restart.",
      ],
    },
    {
      id: "ownership",
      heading: "Who owns what",
      body: [
        "Your accounts belong to you. We set up domains, hosting, code repositories and tools in your name, or move them to you, and you keep full control.",
        "Everything you give us stays yours. You let us use it only to do the project.",
        "Once you’ve paid in full, you own the final work we made for you: the design files, the code written for your project, the copy and the brand assets. Until then, you may review and test it, but the rights stay with us.",
        "A few things aren’t ours to hand over, or are shared by everyone:",
        [
          "Open-source code, fonts, stock photos and other third-party items stay under their own licences. We’ll tell you which ones we used.",
          "General tools, methods and reusable code we had before your project, or that aren’t specific to you, stay ours. You get a permanent, free licence to use them as part of your work.",
          "Ideas and drafts you didn’t choose stay ours unless we agree otherwise.",
        ],
      ],
    },
    {
      id: "portfolio",
      heading: "Showing the work",
      body: [
        "We’d like to show finished work in our portfolio. We’ll ask for your written approval before we publish your name, screens or a description of the project. You can ask us to take it down later.",
      ],
    },
    {
      id: "confidentiality",
      heading: "Confidentiality and data",
      body: [
        "We each keep the other’s private information private and use it only for the project. This continues after the project ends. It doesn’t apply to information that’s already public, that was already known, or that the law requires someone to disclose.",
        "We handle personal data as described in our privacy policy. If your project involves your customers’ data, you’re responsible for having the right to share it with us.",
      ],
    },
    {
      id: "ai",
      heading: "AI in our work",
      body: [
        "We may use AI tools to help with research, drafts, code and testing. A person reviews the result, and we remain responsible for what we deliver. If you don’t want AI used on your project, say so before we start and we’ll put it in the quote.",
        "If we build an AI feature for you, remember that AI can be wrong. We’ll explain its limits and add sensible checks, but important decisions should still be made by a person.",
      ],
    },
    {
      id: "quality",
      heading: "Launch, fixes and results",
      body: [
        "We’ll do the work with reasonable skill and care, and test it before launch.",
        "If something we built doesn’t work the way the quote describes, tell us within 30 days of handover and we’ll fix it at no charge. This doesn’t cover changes made by someone else, new requests, or problems caused by outside services.",
        "We can’t promise particular results, such as search rankings, sales, leads or advertising returns. Those depend on things none of us control. Anyone who guarantees them is guessing.",
      ],
    },
    {
      id: "care",
      heading: "Ongoing care",
      body: [
        "Maintenance is optional and has its own written plan. The plan sets out what’s covered, how quickly we respond and how either of us can stop it. General statements on this website about uptime or reply times describe what we aim for. Only the figures in your plan are commitments.",
      ],
    },
    {
      id: "ending",
      heading: "Ending a project early",
      body: [
        "Either of us can end a project with 14 days’ written notice, or straight away if the other has seriously broken the agreement and hasn’t put it right within 14 days of being told.",
        "You pay for work done and costs we’ve committed to up to that date. If you’ve paid for more than that, we refund the difference. We’ll hand over the work you’ve paid for and remove our access to your accounts.",
      ],
    },
    {
      id: "liability",
      heading: "If something goes wrong",
      body: [
        "If we cause you a loss by breaking our agreement, our total responsibility is limited to the amount you paid us for that project in the 12 months before the problem. Neither of us is responsible for indirect losses, such as lost profit or lost business, or for outages and changes at outside services.",
        "Neither of us is in breach for delays caused by events outside our reasonable control, such as natural disasters, power or internet failures, or government orders.",
        "Nothing here limits responsibility that the law doesn’t allow to be limited, including for fraud.",
      ],
    },
    {
      id: "law",
      heading: "Disagreements and governing law",
      body: [
        "If you’re unhappy, write to us first. Most problems are solved by a conversation, and we’ll both try in good faith for 30 days before taking it further.",
        "These terms are governed by the laws of India, and the courts in Bengaluru, Karnataka have jurisdiction.",
      ],
    },
    {
      id: "changes-contact",
      heading: "Changes and contact",
      body: [
        "We may update these terms, and the date at the top will change when we do. A project already under way keeps the terms that applied when you accepted the quote. If one part of these terms can’t be enforced, the rest still applies.",
        "Questions? Write to hello@secondalgorithm.space.",
      ],
    },
  ],
};

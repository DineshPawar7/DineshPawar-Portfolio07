export type ResourceSection = {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
};

export type ResourceConfig = {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  keyword: string;
  published: string;
  updated: string;
  readMinutes: number;
  intro: string;
  sections: ResourceSection[];
  faqs: { q: string; a: string }[];
  /** Which tool slug to suggest as a related action */
  relatedToolSlugs?: string[];
  /** Grohubz page to mention as the natural next step */
  grohubzPath?: string;
  grohubzContext: string;
};

export const RESOURCES: ResourceConfig[] = [
  {
    slug: "instagram-dm-automation-guide",
    title: "Instagram DM Automation: A Practical Guide for Creators and Small Businesses (2026)",
    shortTitle: "DM Automation Guide",
    description:
      "Learn what Instagram DM automation is, how it works, when to use it, and how to set it up safely without sounding spammy. A practical guide for creators and small businesses.",
    keyword: "instagram dm automation",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMinutes: 8,
    intro:
      "Instagram DM automation is the practice of sending pre-set or rule-based direct messages automatically when someone takes an action — like commenting a keyword, replying to a Story, or messaging your account. Used well, it saves time and helps you respond fast. Used badly, it feels like spam. This guide explains how it works, where it makes sense, and how to keep it human.",
    sections: [
      {
        heading: "What is Instagram DM automation?",
        paragraphs: [
          "Instagram DM automation uses rules or workflows to send a direct message automatically after a trigger. A trigger can be a comment containing a specific word, a new DM, a Story reply, or a tap on a link. The message can be a simple text reply, a link, a question that collects an email, or a multi-step conversation.",
          "The goal is not to replace real conversations. The goal is to handle repetitive, predictable replies — like \"send me the link\" — so people get an instant answer even when you are offline.",
        ],
      },
      {
        heading: "How does Instagram DM automation work?",
        paragraphs: [
          "Most DM automation tools connect to an Instagram Business or Creator account through Meta's official messaging permissions. You define a trigger (for example, a comment that contains the word \"GUIDE\"), then define what should happen next (send a DM with the guide link).",
          "Because the connection goes through Meta's approved APIs, the setup is different from unsafe \"bot\" tools that ask for your password or simulate fake logins. When evaluating any tool, check that it uses official Meta/Instagram login and permissions.",
        ],
        bullets: [
          "Trigger: a comment, DM keyword, Story reply, or mention.",
          "Condition (optional): only run if the comment contains a word, or only on a specific post.",
          "Action: send a DM, ask a question, collect an email, or deliver a link.",
          "Follow-up (optional): tag the contact or continue the conversation based on their reply.",
        ],
      },
      {
        heading: "When should you use DM automation?",
        paragraphs: [
          "DM automation makes sense when you receive the same request repeatedly and a fast response matters. It is especially useful for creators and small businesses who run campaigns from posts and Stories.",
        ],
        bullets: [
          "Delivering a lead magnet when someone comments a keyword (\"LINK\", \"GUIDE\", \"PRICE\").",
          "Answering common pre-sale questions like pricing, availability, or booking links.",
          "Collecting an email or phone number before sending a resource.",
          "Replying to Story mentions or replies with a consistent next step.",
          "Sending a welcome message when someone DMs you for the first time.",
        ],
      },
      {
        heading: "When should you not automate?",
        paragraphs: [
          "Automation is a bad fit for sensitive support issues, complaints, or any conversation that needs judgment and empathy. It also backfires when the message ignores what the person actually asked.",
          "A good rule: automate the first response or the repeated delivery step, then step in personally when the conversation becomes specific.",
        ],
      },
      {
        heading: "How to keep automated DMs from feeling spammy",
        paragraphs: [
          "People dislike automation when it feels generic, irrelevant, or pushy. They accept it when it gives them exactly what they asked for, quickly.",
        ],
        bullets: [
          "Match the message to the trigger. If they commented \"PRICE\", send pricing info — not a generic greeting.",
          "Keep the first message short and clear. One action per message works best.",
          "Ask before collecting data. If you want an email, explain what they will get in return.",
          "Do not over-message. One helpful reply beats a five-message sequence.",
          "Use plain language that sounds like you, not like a marketing template.",
          "Give an easy way to reach a human for anything the automation cannot answer.",
        ],
      },
      {
        heading: "Is Instagram DM automation safe for your account?",
        paragraphs: [
          "It depends on how the tool connects to Instagram. Tools that use Meta's official Instagram Graph API / messaging permissions are the safer route because they operate within platform rules. Tools that ask for your Instagram password, run browser bots, or scrape data create account risk.",
          "Also respect messaging limits and user intent. Sending unsolicited bulk DMs to people who never contacted you is the fastest way to get ignored — and it can violate platform policies.",
        ],
      },
      {
        heading: "A simple setup checklist",
        paragraphs: [
          "Before turning on any automation, run through this checklist so the workflow actually helps.",
        ],
        bullets: [
          "Confirm you have an Instagram Business or Creator account.",
          "Pick one clear trigger (one keyword or one entry point).",
          "Write the exact message you would send manually.",
          "Test the flow from a second account.",
          "Check the link, spelling, and any collected data.",
          "Monitor replies for the first few days and adjust the message if people seem confused.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is Instagram DM automation?",
        a: "Instagram DM automation is the use of rules or workflows to send direct messages automatically when someone comments, DMs, or replies to a Story. It is commonly used to deliver links, answer common questions, and capture leads.",
      },
      {
        q: "Is Instagram DM automation allowed?",
        a: "Automation is generally acceptable when it uses Meta's official APIs and messaging permissions and respects user intent. Avoid tools that ask for your password or send unsolicited bulk messages.",
      },
      {
        q: "Do I need a Business or Creator account for DM automation?",
        a: "Yes. Most official API-based automation tools require an Instagram Business or Creator account connected through Meta.",
      },
      {
        q: "Can automated DMs feel personal?",
        a: "Yes, if they are triggered by something the person did and deliver exactly what they asked for. Short, specific messages that match the trigger feel helpful rather than spammy.",
      },
      {
        q: "What is the best first DM automation to set up?",
        a: "A comment-to-DM keyword flow is usually the easiest starting point: when someone comments a specific word, they receive a DM with the link or resource they requested.",
      },
    ],
    relatedToolSlugs: ["Instagram-Caption-Character-Counter", "Instagram-Hashtag-Counter"],
    grohubzPath: "/instagram-dm-automation",
    grohubzContext: "setting up comment-to-DM and keyword reply workflows",
  },
  {
    slug: "comment-to-dm-instagram",
    title: "Comment-to-DM on Instagram: How to Send a Link Automatically When Someone Comments",
    shortTitle: "Comment-to-DM Guide",
    description:
      "A step-by-step explanation of comment-to-DM automation on Instagram — how it works, what to use it for, and how to set it up without spamming your audience.",
    keyword: "comment to dm instagram",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMinutes: 7,
    intro:
      "Comment-to-DM is an Instagram automation that sends a direct message to someone after they comment on your post or Reel. It is commonly used to deliver a link, freebie, price, or guide when a person comments a specific keyword. Done right, it gives people an instant response and keeps your public comments clean.",
    sections: [
      {
        heading: "What is comment-to-DM automation?",
        paragraphs: [
          "Comment-to-DM automation detects a comment on a specific post (or any post) and sends the commenter a DM automatically. The trigger can be any comment, or only comments that contain a keyword you choose, such as \"LINK\", \"GUIDE\", or \"PRICE\".",
          "This is useful because Instagram posts cannot include clickable links in captions. Instead of telling people \"link in bio\" and hoping they find it, you can deliver the exact link to their inbox the moment they ask.",
        ],
      },
      {
        heading: "Why creators use comment-to-DM",
        paragraphs: [
          "Comment-to-DM solves two problems at once: it gives the audience a faster path to what they asked for, and it reduces manual reply work for the creator.",
        ],
        bullets: [
          "Faster delivery: the person gets the link immediately, even if you are offline.",
          "Higher conversion: fewer steps between interest and action means fewer drop-offs.",
          "Cleaner workflow: you do not have to manually copy-paste the same reply dozens of times.",
          "Public signal: the comment itself can increase post engagement, while the actual delivery happens privately in DMs.",
          "Lead capture option: you can ask for an email before sending the resource.",
        ],
      },
      {
        heading: "How to set up a comment-to-DM flow",
        paragraphs: [
          "The exact screens vary by tool, but the structure is nearly always the same.",
        ],
        bullets: [
          "Connect your Instagram Business or Creator account through the tool's official Meta login.",
          "Choose the post or Reel to automate (or apply to all posts).",
          "Set the keyword trigger (for example: GUIDE). Tell people the keyword in your caption or on-screen text.",
          "Write the DM. Lead with the thing they asked for, then add one optional next step.",
          "Test by commenting from another account and confirm the DM arrives.",
          "Publish the post and monitor the first batch of replies for confusion or missed triggers.",
        ],
      },
      {
        heading: "What to write in the automated DM",
        paragraphs: [
          "The best comment-to-DM messages are short, specific, and expected. The person just took a public action to get something — deliver it.",
        ],
        bullets: [
          "Good: \"Here's the pricing guide you asked for: [link]. Reply if you want help picking a plan.\"",
          "Good: \"Sending your checklist now — [link]. Want the template version too? Reply YES.\"",
          "Avoid: long introductions, multiple unrelated links, or a sales pitch before delivering what was promised.",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "Most comment-to-DM failures are setup problems, not strategy problems.",
        ],
        bullets: [
          "Not telling people the keyword. If the caption doesn't say \"comment GUIDE\", nobody knows what to do.",
          "Using a keyword that is too common (like \"hi\"), which triggers on irrelevant comments.",
          "Sending a DM that doesn't include the promised item.",
          "Making the flow too long before delivering value.",
          "Forgetting to test from a different account before going live.",
        ],
      },
      {
        heading: "Comment-to-DM and lead generation",
        paragraphs: [
          "Comment-to-DM works well as a lead-capture step when the resource is genuinely useful. A simple pattern is: comment keyword → receive DM → share email → get the link. The key is that each step is clear and the value is obvious.",
          "If you sell a product or service, the same pattern can route people to a booking page, product page, or a short qualifying question before you reply personally.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does comment-to-DM mean on Instagram?",
        a: "Comment-to-DM means a person receives an automatic direct message after they comment on your Instagram post or Reel. It is often triggered by a specific keyword in the comment.",
      },
      {
        q: "Do I need a special account for comment-to-DM automation?",
        a: "You typically need an Instagram Business or Creator account connected through an official Meta-approved tool.",
      },
      {
        q: "Can I send a link automatically when someone comments?",
        a: "Yes. That is one of the most common comment-to-DM use cases: a user comments a keyword and receives a DM containing the link you promised.",
      },
      {
        q: "Does comment-to-DM work on Reels?",
        a: "Yes. Most automation tools support comment triggers on both feed posts and Reels, as long as the account and post are eligible.",
      },
      {
        q: "Will comment-to-DM annoy my followers?",
        a: "It usually does not when the DM is expected and relevant. Tell people what to comment, then deliver exactly what you promised in a short message.",
      },
    ],
    relatedToolSlugs: ["Instagram-Caption-Character-Counter", "Instagram-Hashtag-Counter", "Instagram-Engagement-Rate-Calculator"],
    grohubzPath: "/comment-to-dm",
    grohubzContext: "running comment-to-DM workflows on posts and Reels",
  },
  {
    slug: "instagram-auto-reply-messages",
    title: "Instagram Auto Reply Messages: Examples, Setup, and Best Practices",
    shortTitle: "Auto Reply Messages",
    description:
      "How to use Instagram auto reply messages for DMs and comments. Includes practical examples, setup steps, and best practices to keep replies helpful instead of spammy.",
    keyword: "instagram auto reply messages",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMinutes: 6,
    intro:
      "Instagram auto reply messages are pre-written responses sent automatically when someone messages you, comments, or replies to a Story. They are useful for answering common questions fast — especially outside business hours — but they only work when they sound clear and relevant.",
    sections: [
      {
        heading: "What is an Instagram auto reply?",
        paragraphs: [
          "An auto reply is a message sent automatically based on a trigger. On Instagram, that trigger might be a new DM, a keyword in a message, a comment on a post, or a Story interaction. The reply can be plain text, a link, or a prompt that asks the person to choose an option.",
          "Auto replies are different from full chatbots. A basic auto reply handles one predictable moment. A more advanced flow can branch based on what the person answers next.",
        ],
      },
      {
        heading: "When auto replies are useful",
        paragraphs: [
          "Auto replies work best when the question is common and the answer is straightforward.",
        ],
        bullets: [
          "Sharing pricing, availability, or a booking link.",
          "Sending a lead magnet or product link after a keyword.",
          "Confirming you received a DM and telling the person when to expect a human reply.",
          "Handling after-hours enquiries with a useful next step instead of silence.",
          "Routing people to the right option (support, pricing, collaboration).",
        ],
      },
      {
        heading: "Auto reply message examples",
        paragraphs: [
          "Use these as patterns, not scripts to copy word-for-word. Adjust the tone to match your brand.",
        ],
        bullets: [
          "Link request: \"Hey — here's the link you asked for: [link]. Reply if you need anything else.\"",
          "Pricing enquiry: \"Thanks for reaching out. Our pricing starts at [X]. You can see the full details here: [link].\"",
          "After-hours: \"Got your message. I reply personally between [hours]. If you need the quick link, here it is: [link].\"",
          "Lead capture: \"Happy to send it over. Drop your email and I'll share the guide right here.\"",
          "Collaboration: \"Thanks for the message. Please share your brand name, budget range, and timeline, and I'll get back to you.\"",
        ],
      },
      {
        heading: "Best practices for auto replies",
        paragraphs: [
          "A good auto reply feels like a helpful first response, not a dead end.",
        ],
        bullets: [
          "Answer the likely question first. Put the useful information in the first message.",
          "Be honest. If it's automated or delayed, say so in plain language.",
          "Keep it short. Long auto replies get skimmed or ignored.",
          "Offer one clear next step: click a link, reply with a keyword, or wait for a personal follow-up.",
          "Review performance. If people keep asking the same follow-up question, update the reply.",
        ],
      },
      {
        heading: "Mistakes that make auto replies feel robotic",
        paragraphs: [
          "Most bad auto replies fail for predictable reasons.",
        ],
        bullets: [
          "Pretending to be a real-time personal reply when it is not.",
          "Sending a generic welcome that does not answer the question.",
          "Adding too many links or calls to action.",
          "Using aggressive sales language on the first message.",
          "Never following up manually when the person needs real help.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Instagram send automatic replies to DMs?",
        a: "Yes. You can set up automatic DM replies using Instagram's built-in tools for basic cases or a Meta-approved automation tool for keyword-based and workflow-based replies.",
      },
      {
        q: "What is a good Instagram auto reply message?",
        a: "A good auto reply is short, answers the expected question, and gives one clear next step. For example, send the requested link immediately and tell the person how to reach you for more help.",
      },
      {
        q: "Should auto replies sound like a bot?",
        a: "No. They should sound like a clear, helpful message from you. Avoid overly formal or sales-heavy language.",
      },
      {
        q: "Can I auto reply only to specific keywords?",
        a: "Yes. Keyword-based automation sends a specific reply when a message or comment contains a word you define, which makes the response more relevant.",
      },
    ],
    relatedToolSlugs: ["Instagram-Bio-Character-Counter", "Instagram-Invisible-Character-Generator", "Instagram-Line-Break-Generator"],
    grohubzPath: "/instagram-auto-dm",
    grohubzContext: "setting up keyword-based auto replies in Instagram DMs",
  },
  {
    slug: "instagram-lead-generation-for-creators",
    title: "Instagram Lead Generation for Creators: Turn Comments and DMs Into Leads",
    shortTitle: "Lead Generation Guide",
    description:
      "A practical guide to Instagram lead generation for creators and small businesses. Learn how to capture emails and enquiries from comments, DMs, and Stories without hurting trust.",
    keyword: "instagram lead generation for creators",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMinutes: 7,
    intro:
      "Instagram lead generation is the process of turning interest on Instagram — comments, DMs, Story replies, profile visits — into a contact you can follow up with, such as an email address, booking, or qualified enquiry. For creators and small businesses, the most effective approach is simple: offer something useful, respond fast, and make the next step easy.",
    sections: [
      {
        heading: "What counts as a lead on Instagram?",
        paragraphs: [
          "A lead is not just a like or a follower. A lead is someone who has shown clear interest and shared a way to continue the conversation. That could be an email address, a phone number, a booked call, a DM conversation with buying intent, or a click to a signup page.",
          "The right lead definition depends on your offer. A creator selling a digital product may count email signups. A service business may count booked consultations.",
        ],
      },
      {
        heading: "Common Instagram lead generation methods",
        paragraphs: [
          "You do not need a complicated funnel. Most creator lead generation uses a small number of reliable methods.",
        ],
        bullets: [
          "Comment keyword + DM delivery: offer a resource and deliver it by DM after a keyword comment.",
          "Story reply trigger: invite people to reply to a Story to get a link or offer.",
          "DM keyword: tell people to DM a word like \"START\" to receive details.",
          "Bio link to a focused landing page: use one clear offer instead of a cluttered link page.",
          "Lead capture in DM: ask for an email inside the chat before sending the promised resource.",
        ],
      },
      {
        heading: "A simple lead flow that works",
        paragraphs: [
          "The best Instagram lead flows are short and transparent. People should always know what they are getting.",
        ],
        bullets: [
          "Post content that solves one specific problem for a specific audience.",
          "Add a clear call to action: \"Comment GUIDE and I'll send it to you.\"",
          "Deliver the resource quickly (manually or with automation).",
          "Ask for one piece of information if needed, such as an email address.",
          "Follow up with value, not pressure.",
        ],
      },
      {
        heading: "How to capture leads without hurting trust",
        paragraphs: [
          "Trust drops when people feel tricked into giving contact details. Trust grows when the exchange is fair and clear.",
        ],
        bullets: [
          "Only ask for information you actually need.",
          "Explain what the person will receive and what happens next.",
          "Deliver the promised resource immediately.",
          "Do not add people to unrelated email sequences without consent.",
          "Keep the tone human and direct.",
        ],
      },
      {
        heading: "Metrics to track",
        paragraphs: [
          "Track a small set of numbers so you know whether your lead flow is working.",
        ],
        bullets: [
          "Reach or views on the post/Story that carried the offer.",
          "Number of keyword comments or DM triggers.",
          "Number of DMs delivered successfully.",
          "Number of emails/leads collected.",
          "Conversion rate from lead to sale, booking, or reply.",
        ],
      },
      {
        heading: "Where automation helps",
        paragraphs: [
          "Automation is most useful at the handoff point — the moment someone shows intent and expects a fast response. If you post a Reel asking people to comment \"GUIDE\", manually sending 200 DMs is not realistic. Automating that first delivery protects response time and keeps the experience consistent.",
          "The personal part still matters after the lead comes in: answer real questions, qualify serious enquiries, and close the loop like a human.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do creators generate leads on Instagram?",
        a: "Creators commonly generate leads by offering a useful resource, asking people to comment or DM a keyword, then delivering the resource and collecting contact details such as an email address.",
      },
      {
        q: "What is the easiest way to collect emails from Instagram?",
        a: "A simple method is to offer a free resource and ask for an email in DMs before sending it. Comment-to-DM automation can make this faster when many people respond.",
      },
      {
        q: "Do I need a website to generate leads from Instagram?",
        a: "Not always. You can collect leads through DMs, forms, or booking links. A website helps, but the key is a clear offer and a fast response path.",
      },
      {
        q: "Is buying followers a good lead generation strategy?",
        a: "No. Bought followers do not represent real interest and usually hurt engagement quality. Lead generation works better when it starts from relevant content and real intent.",
      },
    ],
    relatedToolSlugs: ["Instagram-Engagement-Rate-Calculator", "Instagram-Follower-Growth-Calculator", "Instagram-Sponsored-Post-Calculator"],
    grohubzPath: "/collect-emails",
    grohubzContext: "capturing emails and enquiries from Instagram DMs and comments",
  },
];

export function getResourceBySlug(slug: string): ResourceConfig | undefined {
  return RESOURCES.find((r) => r.slug === slug);
}

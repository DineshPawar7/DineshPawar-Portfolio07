export const CONTACT = {
  phoneDisplay: '+91 8446862383',
  phoneHref: 'tel:+918446862383',
  whatsappHref: 'https://wa.me/918446862383',
  email: 'dineshpawarr07@gmail.com',
  emailHref: 'mailto:dineshpawarr07@gmail.com',
} as const;

export const STACK = [
  'React',
  'Next.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'TypeScript',
  'Tailwind CSS',
  'AWS',
  'Shopify app development',
] as const;

export const PROCESS_STEPS = [
  {
    title: 'You share the requirement',
    detail:
      'Tell me what the business needs, who the customers are, and any deadline or budget you already have. You do not need to know the technical details.',
  },
  {
    title: 'You get a written quote and timeline',
    detail:
      'You receive a clear scope, price and delivery date before work starts. Any change after that is agreed in writing.',
  },
  {
    title: 'I build and you review',
    detail:
      'You see progress in a working link as pages are built, so nothing appears at the end without your approval.',
  },
  {
    title: 'Launch, handover and support',
    detail:
      'The site is launched, the domain and hosting are set up in your name, and I hand over the details and how to use the site.',
  },
] as const;

export const FREELANCER_VS_AGENCY = [
  {
    point: 'Communication',
    freelance: 'Direct with the person writing the code',
    agency: 'A project manager or account team sits between you and the work',
  },
  {
    point: 'Project size',
    freelance: 'One clear website, app or store with a defined scope',
    agency: 'Large programmes with several teams and vendors',
  },
  {
    point: 'Cost',
    freelance: 'One quote for the whole scope',
    agency: 'More management and coordination layers can add cost',
  },
  {
    point: 'Best fit',
    freelance: 'Local businesses and small teams that need one person',
    agency: 'Large organisations with formal procurement and timelines',
  },
] as const;

export const CTA_BUTTONS = {
  primary: {
    href: '/contact',
    label: 'Send a project enquiry',
    styles:
      'px-6 py-3 bg-primary text-black font-bold rounded-full hover:bg-white transition-colors',
  },
  secondary: {
    href: CONTACT.whatsappHref,
    label: `WhatsApp ${CONTACT.phoneDisplay}`,
    styles:
      'px-6 py-3 border border-white/20 text-white rounded-full hover:border-primary/40 hover:text-primary transition-all',
    external: true,
  },
} as const;

export type LocalPageData = {
  h1: string;
  eyebrow: string;
  intro: string;
  useCasesIntro: string;
  useCases: { title: string; detail: string }[];
  costHeading: string;
  costBody: string;
  freelanceAgencyHeading: string;
  freelanceAgencyBody: string;
  faqs: { question: string; answer: string }[];
  ctaTitle: string;
  ctaText: string;
};

const mobileAnswer =
  'Yes. Local customers often search on a phone, so every site is built to be usable on small screens, including readable text and easy tap-to-call buttons.';

export const LOCAL_PAGES: Record<string, LocalPageData> = {
  'website-developer-vaijapur': {
    h1: 'Website Developer in Vaijapur, Maharashtra',
    eyebrow: 'Website developer in Vaijapur',
    intro:
      'Dinesh Pawar is a freelance full stack (MERN) developer who builds business websites, web apps and Shopify apps for local businesses in Vaijapur and the surrounding area. You speak directly with the developer who writes the code, from first quote to launch and handover. Call or WhatsApp +91 8446862383 or email dineshpawarr07@gmail.com.',
    useCasesIntro:
      'The right website depends on the business. Here is what Dinesh usually builds for each kind of local business in Vaijapur.',
    useCases: [
      {
        title: 'Shop and storefronts',
        detail:
          'A shop in Vaijapur needs a page that says what it sells, the hours, the address and how to order or visit. A simple site with WhatsApp contact often works better than a large one.',
      },
      {
        title: 'Schools and coaching classes',
        detail:
          'Parents look for class timings, fees, teachers and contact details. A clear one-page site can answer most of those questions before a phone call.',
      },
      {
        title: 'Clinics and wellness practices',
        detail:
          'Patients look for services, location, timings and a way to book or ask a question. The site should make the phone number and location easy to find.',
      },
      {
        title: 'Local services and workshops',
        detail:
          'Electricians, repair workshops, gyms and event planners need a site that shows the work, the service area and a quick contact route.',
      },
    ],
    costHeading: 'How much does a website cost in Vaijapur?',
    costBody:
      'There is no single price, because a one-page site, a multi-page shop site and a web app with online payments are different jobs. The quote after a short requirement discussion states a fixed price and what it covers. What changes the price: number of pages, custom features, product or booking integrations, content writing and how quickly you need it live.',
    freelanceAgencyHeading: 'Freelancer or agency: which suits you in Vaijapur?',
    freelanceAgencyBody:
      'For a local business that needs one clear website, a freelancer is usually the better fit: one person, direct contact and a written quote. An agency makes more sense for very large projects with several teams or vendors. Compare both on price, timeline, who owns the domain and what support you get after launch.',
    faqs: [
      {
        question: 'Who builds websites in Vaijapur?',
        answer:
          'Dinesh Pawar is a freelance full stack developer who builds websites and web apps for businesses in Vaijapur, Maharashtra. He works with React, Next.js, Node.js and MongoDB. You can call or WhatsApp +91 8446862383 to discuss your requirement.',
      },
      {
        question: 'How much does a website cost in Vaijapur?',
        answer:
          'The cost depends on the number of pages, features and whether online payments or a booking system are needed. Dinesh gives a written quote after understanding the requirement, so there are no surprise charges later.',
      },
      {
        question: 'How long does a website take in Vaijapur?',
        answer:
          'A simple business website usually takes a few weeks once the content is ready. A site with online payments or a custom web app takes longer, and the timeline is confirmed in the written quote.',
      },
      {
        question: 'How do I choose a website developer in Vaijapur?',
        answer:
          'Ask to see live websites, confirm that the domain and hosting will be in your name, get a written quote with timeline, and ask what support you get after launch. Compare at least two or three developers on these points.',
      },
      {
        question: 'Does the website work on mobile phones?',
        answer: mobileAnswer,
      },
    ],
    ctaTitle: 'Get a quote for your Vaijapur website',
    ctaText:
      'Tell Dinesh what your business does and what the site needs. A short message is enough to start, and you will get a clear scope, price and timeline before any work begins.',
  },
  'website-developer-chhatrapati-sambhajinagar': {
    h1: 'Website Developer in Chhatrapati Sambhajinagar (Aurangabad)',
    eyebrow: 'Website developer in Chhatrapati Sambhajinagar',
    intro:
      'Dinesh Pawar is a freelance MERN and Next.js developer who builds business websites, online stores and web apps for companies and startups in Chhatrapati Sambhajinagar, also known as Aurangabad. You work directly with the developer, see progress in a live link and get a written quote and timeline before work starts. Call or WhatsApp +91 8446862383 or email dineshpawarr07@gmail.com.',
    useCasesIntro:
      'Sambhajinagar has a mix of new businesses, retail groups and service teams. These are the common website and web app needs Dinesh takes on there.',
    useCases: [
      {
        title: 'Startups and new businesses',
        detail:
          'A launch site, a product landing page or a small internal tool can help a new business look credible while it finds its first customers. Keep the first version small and add features that are actually used.',
      },
      {
        title: 'Retail and multi-location businesses',
        detail:
          'A site that lists branches, products or services and lets customers check stock or hours saves phone calls. If you sell online, a store with checkout and order tracking is the bigger job.',
      },
      {
        title: 'Service and consulting businesses',
        detail:
          'Professionals need a site that explains the offer, the process and how to get in touch. A booking or enquiry form connected to a real inbox is often the most useful feature.',
      },
      {
        title: 'Teams that need a web app',
        detail:
          'If a spreadsheet or paper process is no longer enough, a custom web app can handle records, approvals or scheduling. The app is built around one clear workflow first.',
      },
    ],
    costHeading:
      'How much does a website cost in Chhatrapati Sambhajinagar?',
    costBody:
      'Price depends on the job, not the city. A simple information site, a shop with payments and a custom web app with logins and records are different scopes. Dinesh quotes a fixed price after the requirement discussion, and the quote lists what is included so there are no mid-project surprises.',
    freelanceAgencyHeading:
      'Freelancer or agency: which suits you in Sambhajinagar?',
    freelanceAgencyBody:
      'A local freelancer is a good fit when you want one person who understands the whole project and can answer quickly. An agency suits larger programmes with several teams, formal reporting or a long procurement process. Compare the written scope, timeline, ownership of the domain and the support after launch before you decide.',
    faqs: [
      {
        question: 'Who builds websites in Chhatrapati Sambhajinagar?',
        answer:
          'Dinesh Pawar is a freelance full stack (MERN) and Next.js developer who builds business websites and web apps for companies in Chhatrapati Sambhajinagar, also known as Aurangabad. He can be reached on +91 8446862383 or dineshpawarr07@gmail.com.',
      },
      {
        question: 'Is a freelancer or an agency better for a Sambhajinagar business?',
        answer:
          'For a website or a focused app with one clear goal, a freelancer is usually faster and cheaper because there is no management layer. Choose an agency when a large project needs several specialists and a formal procurement process.',
      },
      {
        question: 'How long does a website or web app take?',
        answer:
          'A basic business website is often a few weeks, while an online store or custom web app takes longer depending on features and integrations. Dinesh confirms a realistic timeline in the written quote.',
      },
      {
        question: 'Does the site work on mobile and load quickly?',
        answer:
          'Yes. Mobile visitors are the majority for local businesses, so pages are built responsive and optimised, with images served in modern formats and appropriate sizes.',
      },
      {
        question: 'What happens after launch?',
        answer:
          'Support terms are stated in the quote. Typically this includes fixing defects and helping with content or small changes for an agreed period, with ongoing work quoted separately if needed.',
      },
    ],
    ctaTitle: 'Ask about a website or web app in Sambhajinagar',
    ctaText:
      'Send a short note about your business and what you need. You will get a clear scope, price and timeline, and you decide before any work starts.',
  },

 

};
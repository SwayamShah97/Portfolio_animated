/* =========================================================================
   ✏️  EDIT ME — all of the site's content lives here.
   Everything on the homepage AND in the hallway tour is generated from
   this object, so you never need to touch the markup to update content.
   ========================================================================= */
window.PORTFOLIO = {
  name: "Swayam Shah",
  firstName: "Swayam",
  role: "Software Engineer · Applied AI & Full-stack",
  location: "Sunnyvale, California",
  email: "swayamshah97@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/SwayamShah97" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/swayam-sshah/" },
  ],
  skills: [
    "LLM applications", "RAG", "LangChain", "Model Context Protocol", "Prompt engineering", "Python",
    "Node.js", "React", "TypeScript", "GraphQL", "SSE streaming", "Product analytics", "Swift",
  ],
  stats: [
    { value: 5, suffix: "", label: "GenAI tools built at Walmart" },
    { value: 20, suffix: "K+", label: "Sellers served by my AI content pipeline" },
    { value: 5, suffix: "K+", label: "Sellers on the GenAI assistant I rebuilt" },
  ],
  about:
    "I build AI products end to end — from the LLM pipeline and retrieval layer to the streaming UI people actually use. At Walmart I've shipped generative AI tools for sellers, product teams and new hires, working directly with the people who use them and measuring every launch. I ramp fast on unfamiliar stacks, and I care most about the moment a prototype becomes something a business relies on.",

  /* ---------- "How I work" — what an AI / forward deployed team looks for ---------- */
  approach: [
    {
      title: "Prototype to production",
      body: "Single-handedly rebuilt Walmart's seller GenAI assistant in 15 days, then scaled it from 1,180 to 5,165 sellers at 2× the adoption target.",
    },
    {
      title: "Built with the people who use it",
      body: "Shipped AI tools for sellers, product teams, support agents and new hires, iterating daily with product and design across locations.",
    },
    {
      title: "Any layer, any stack",
      body: "Python LLM pipelines, Node orchestration services, React front ends and Swift on iOS. I go wherever the problem is.",
    },
    {
      title: "Measured, not guessed",
      body: "Led end-to-end Mixpanel analytics with reusable tracking hooks and built dashboards with product, so every launch has a number.",
    },
  ],

  /* ---------- Door 01 — Education ---------- */
  education: [
    {
      name: "Stevens Institute of Technology",
      degree: "Master of Science, Computer Science",
      years: "Jan 2021 — May 2022",
    },
    {
      name: "Visvesvaraya Technological University",
      degree: "Bachelor of Engineering, Information Science",
      years: "Aug 2015 — Jun 2019",
    },
  ],
  educationBlurb: "Two degrees, two continents — and the point where building software went from hobby to career.",

  /* ---------- Door 02 — Work (all at Walmart) ---------- */
  company: "Walmart Inc.",
  roles: [
    { title: "Software Engineer 3", period: "Mar 2025 — Present" },
    { title: "Software Engineer 2", period: "Aug 2022 — Mar 2025" },
  ],
  work: [
    {
      company: "AI Meta Title & Description Tags",
      kind: "Applied AI",
      role: "LLM content pipeline · Software Engineer 3",
      period: "2025 — Now",
      desc: "An automated pipeline that generates SEO-compliant meta titles and descriptions for 20K+ sellers, using Walmart's LLM Gateway with LangChain for prompt orchestration, parallel processing and quota management.",
      impact: ["−85% manual tagging time", "+14% click-through rate"],
      tags: ["Python", "Node.js", "LangChain", "LLM Gateway"],
      color: "#2f4bff",
    },
    {
      company: "Prompt Tester",
      kind: "Applied AI",
      role: "LLM eval tooling with MCP · Software Engineer 3",
      period: "2025 — Now",
      desc: "A prompt-testing platform where product teams experiment with AI responses grounded in live MCP server data (SEM, SEO, search analytics), with SSE-streamed progress and secure dynamic rendering of results.",
      impact: ["−60% prompt testing time", "3.2× internal usage in a quarter"],
      tags: ["MCP", "React", "Node.js", "SSE"],
      color: "#ff5b37",
    },
    {
      company: "Walmart Creator",
      kind: "Applied AI",
      role: "Generative outreach for sellers · Software Engineer 3",
      period: "2025 — Now",
      desc: "Led an AI-powered message generator that writes personalized partnership pitches for marketplace sellers, pulling in seasonal context, product details and brand story.",
      impact: ["+22% seller response rate", "+18% partnership conversions"],
      tags: ["LLM Gateway", "React", "Node.js"],
      color: "#2fcf8f",
    },
    {
      company: "Confluence QA Bot",
      kind: "Applied AI",
      role: "RAG assistant · Software Engineer 3",
      period: "2025 — Now",
      desc: "A retrieval-augmented bot that summarizes Confluence docs and answers onboarding questions for engineering teams.",
      impact: ["−47% onboarding tickets", "2× self-service efficiency"],
      tags: ["RAG", "LangChain", "Python", "React"],
      color: "#b9a7ff",
    },
    {
      company: "GenAI Accessibility Extension",
      kind: "Applied AI",
      role: "AI developer tooling · Software Engineer 2",
      period: "2022 — 2025",
      desc: "An internal GenAI-powered extension that auto-generates aria-label attributes for React components, replacing manual accessibility work and speeding up a11y adoption across Seller Center.",
      impact: ["Replaced manual aria-labelling", "Faster a11y adoption across Seller Center"],
      tags: ["LLMs", "Developer tools", "React", "a11y"],
      color: "#2fcf8f",
    },
    {
      company: "SupportHub Chatbot",
      kind: "Conversational AI",
      role: "Seller support assistant · Software Engineer 2",
      period: "2022 — 2025",
      desc: "Built the SupportHub chatbot from the ground up with a cross-functional team: authenticated and unauthenticated flows, plus APIs for case creation, case history and issue prediction. Led end-to-end Mixpanel analytics with reusable hooks and dashboards built with product.",
      impact: ["−75% clicks to create a case", "89% model accuracy (from 85%)", "Miscategorized cases 30% → 20%", "Seller NPS 3.0 → 3.75", "Part of 32% sales growth, Q2 2024"],
      tags: ["React", "Node.js", "GraphQL", "Mixpanel"],
      color: "#ffc53d",
    },
    {
      company: "Ask Our Assistant",
      kind: "Conversational AI",
      role: "GenAI seller assistant · Software Engineer 2",
      period: "2022 — 2025",
      desc: "Single-handedly rebuilt the assistant's UI in 15 days with daily design iterations: SSE token streaming for GenAI answers, personalized insight components (pricing, Pro Seller badge, listing quality), reference articles and inline feedback.",
      impact: ["1,180 → 5,165 sellers", "30% adoption (vs 15% target)", "66% repeat usage (vs 20%)", "40% of answers personalized", "+34% MAU"],
      tags: ["SSE streaming", "React", "GraphQL", "Mixpanel"],
      color: "#ff5b37",
    },
    {
      company: "Seller Center iOS App",
      kind: "Platform",
      role: "Mobile architecture · Software Engineer 2",
      period: "2022 — 2025",
      desc: "Built the orders and item pages in UIKit and SwiftUI, and worked with Walmart's iOS platform team on the app's foundation: a Coordinator + MVVM architecture, from my proof of concept, adopted as its core navigation. Also shipped UI fixes in the walmart.com iOS app.",
      impact: ["Coordinator pattern adopted app-wide"],
      tags: ["Swift", "SwiftUI", "UIKit", "MVVM"],
      color: "#2f4bff",
    },
    {
      company: "Search & Orchestration Services",
      kind: "Platform",
      role: "Backend services · Software Engineer 2",
      period: "2022 — 2025",
      desc: "Contributed to Walmart's search orchestration layer and content layout services, changing how marketplace data flows to downstream services, and shipped the location middleware behind the Marketplace Pickup flow.",
      impact: ["4 services across search & content layout"],
      tags: ["Node.js", "Orchestration", "APIs"],
      color: "#2fcf8f",
    },
  ],

  /* ---------- Door 03 — Personal projects ----------
     Add your side projects here. While this list is empty, door 03
     shows a friendly "check my GitHub" panel instead.
     Example:
     { name: "Project", desc: "One line.", tags: ["React"], live: "https://…", code: "https://github.com/…", color: "#ffc53d" },
  */
  personal: [
    {
      name: "Hallway Tour Portfolio",
      desc: "This very site. A hand-built SVG guide walks a parallax hallway and opens doors to each chapter, with zero animation libraries.",
      tags: ["SVG", "Vanilla JS", "CSS animation"],
      code: "https://github.com/SwayamShah97/Portfolio_animated",
      color: "#ff5b37",
    },
    {
      name: "Crypto Stats",
      desc: "Stats for the top 100 cryptocurrencies, with a 24-hour price chart for every coin.",
      tags: ["JavaScript", "Chart.js", "REST APIs"],
      live: "https://laughing-curran-65bc06.netlify.app/",
      color: "#ffc53d",
    },
    {
      name: "Asian Market",
      desc: "Full-stack e-commerce store for Asian groceries, built as a team: Apollo GraphQL over MongoDB, a separate Express server for Stripe payments, Firebase auth and a Redux cart.",
      tags: ["GraphQL", "Apollo", "MongoDB", "Stripe", "Firebase", "Redux"],
      code: "https://github.com/SwayamShah97/Asian_Market",
      color: "#2fcf8f",
    },
  ],

  /* ---------- What the guide says at each stop ----------
     With the 🔊 button on, the guide reads each line in the most natural
     male voice the visitor's device has. For a real human voice on every
     device, record each line (yourself, or with an AI voice tool), drop the
     files in an /audio folder, and write the line as an object instead:
       { text: "Door two — the serious business.", audio: "audio/work-1.mp3" }
  */
  tour: {
    intro: [
      "Oh hey, you found the tour! 👋",
      "I'm Swayam's guide. He builds AI products end to end — three doors, three chapters. Let's walk.",
    ],
    college: [
      "Door number one. This is where it all started.",
      "A Bachelor's in Information Science, then a Master's in CS at Stevens.",
    ],
    work: [
      "Door two — the serious business.",
      "Three-plus years at Walmart: GenAI tools for thousands of sellers and the teams behind them, plus the platform work underneath.",
    ],
    personal: [
      "And door three… the after-hours lab.",
      "This is where the side projects live. Built purely for the joy of it.",
    ],
    outro: [
      "That's the whole hallway!",
      "If you liked the tour, imagine what we could build together. Say hi! ✌️",
    ],
  },
};

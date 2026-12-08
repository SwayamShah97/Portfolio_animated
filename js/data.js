/* =========================================================================
   ✏️  EDIT ME — all of the site's content lives here.
   Everything on the homepage AND in the hallway tour is generated from
   this object, so you never need to touch the markup to update content.
   ========================================================================= */
window.PORTFOLIO = {
  name: "Swayam Shah",
  firstName: "Swayam",
  role: "Software Engineer · Frontend & AI",
  location: "Sunnyvale, California",
  email: "swayamshah97@gmail.com",
  socials: [
    { label: "GitHub", url: "https://github.com/SwayamShah97" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/swayam-sshah/" },
  ],
  skills: [
    "React", "TypeScript", "GraphQL", "Node.js", "Python", "LLMs & RAG",
    "LangChain", "Prompt engineering", "Tailwind CSS", "Accessibility", "Server-Sent Events", "Swift",
  ],
  stats: [
    { value: 3, suffix: "+", label: "Years building at Walmart" },
    { value: 20, suffix: "K+", label: "Sellers reached by my AI tooling" },
    { value: 7, suffix: "", label: "Products shipped, from chatbots to AI pipelines" },
  ],
  about:
    "I'm a software engineer at Walmart building scalable React applications for Seller Center and its chatbot platforms. I care about accessibility, analytics and AI-powered support flows — and about the performance, reusability and small details that make an interface feel effortless.",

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
  educationBlurb: "Two degrees, two continents — and the point where building for the web went from hobby to career.",

  /* ---------- Door 02 — Work (all at Walmart) ---------- */
  company: "Walmart Inc.",
  roles: [
    { title: "Software Engineer 3", period: "Mar 2025 — Present" },
    { title: "Software Engineer 2", period: "Aug 2022 — Mar 2025" },
  ],
  work: [
    {
      company: "AI Meta Title & Description Tags",
      role: "Software Engineer 3",
      period: "2025 — Now",
      desc: "An automated pipeline that generates SEO-compliant meta titles and descriptions for 20K+ sellers, using Walmart's LLM Gateway with LangChain for prompt orchestration, parallel processing and quota management.",
      impact: ["−85% manual tagging time", "+14% click-through rate"],
      tags: ["Node.js", "Python", "LangChain", "LLM Gateway"],
      color: "#2f4bff",
    },
    {
      company: "Prompt Tester",
      role: "Software Engineer 3",
      period: "2025 — Now",
      desc: "A prompt-testing platform where product teams experiment with AI responses using live MCP server data (SEM, SEO, search analytics) as context, with SSE-streamed progress and secure dynamic rendering of results.",
      impact: ["−60% prompt testing time", "3.2× internal usage in a quarter"],
      tags: ["React", "Node.js", "SSE", "MCP"],
      color: "#ff5b37",
    },
    {
      company: "Walmart Creator",
      role: "Software Engineer 3",
      period: "2025 — Now",
      desc: "Led an AI-powered message generator that writes personalized partnership pitches for marketplace sellers, pulling in seasonal context, product details and brand story.",
      impact: ["+22% seller response rate", "+18% partnership conversions"],
      tags: ["React", "Node.js", "LLM Gateway"],
      color: "#2fcf8f",
    },
    {
      company: "Confluence QA Bot",
      role: "Software Engineer 3",
      period: "2025 — Now",
      desc: "A RAG-based bot that summarizes Confluence docs and answers onboarding questions.",
      impact: ["−47% onboarding tickets", "2× self-service efficiency"],
      tags: ["React", "Python", "LangChain", "RAG"],
      color: "#b9a7ff",
    },
    {
      company: "SupportHub Chatbot",
      role: "Software Engineer 2",
      period: "2022 — 2025",
      desc: "Built the SupportHub chatbot from the ground up with a cross-functional team, covering authenticated and unauthenticated flows.",
      impact: ["−75% clicks to create a case", "89% model accuracy (from 85%)", "Seller NPS 3.0 → 3.75", "Part of 32% sales growth, Q2 2024"],
      tags: ["React", "GraphQL", "Mixpanel", "Tailwind"],
      color: "#ffc53d",
    },
    {
      company: "Ask Our Assistant",
      role: "Software Engineer 2",
      period: "2022 — 2025",
      desc: "Revamped the chatbot UI in 15 days, adding real-time GenAI streaming and personalized seller insights.",
      impact: ["30% adoption (vs 15% target)", "66% repeat usage", "+34% monthly active users"],
      tags: ["React", "Redux", "GraphQL", "Mixpanel"],
      color: "#ff5b37",
    },
    {
      company: "Walmart.com iOS",
      role: "Software Engineer 2",
      period: "2022 — 2025",
      desc: "Middleware to pass location to upstream APIs in the Marketplace Pickup flow, UI fixes for seller badges and layouts, and a Coordinator Pattern proof of concept later adopted as the Seller Center mobile app's core navigation.",
      impact: ["Coordinator Pattern adopted app-wide"],
      tags: ["Swift", "UIKit"],
      color: "#2f4bff",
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
      "I'm Swayam's guide. Three doors, three chapters — let's walk.",
    ],
    college: [
      "Door number one. This is where it all started.",
      "A Bachelor's in Information Science, then a Master's in CS at Stevens.",
    ],
    work: [
      "Door two — the serious business.",
      "Three-plus years at Walmart: chatbots, Seller Center, and a lot of AI. Have a look!",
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

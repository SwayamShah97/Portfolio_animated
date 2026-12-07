/* =========================================================================
   ✏️  EDIT ME — all of the site's content lives here.
   Everything on the homepage AND in the hallway tour is generated from
   this object, so you never need to touch the markup to update content.
   ========================================================================= */
window.PORTFOLIO = {
  name: "Swayam Shah",
  firstName: "Swayam",
  role: "Frontend Developer",
  location: "Remote · Worldwide",
  email: "hello@yourdomain.com",
  socials: [
    { label: "GitHub", url: "https://github.com/" },
    { label: "LinkedIn", url: "https://linkedin.com/" },
    { label: "X / Twitter", url: "https://x.com/" },
    { label: "Read.cv", url: "https://read.cv/" },
  ],
  skills: [
    "React", "TypeScript", "Next.js", "Motion design", "GSAP", "Three.js",
    "Design systems", "Accessibility", "CSS wizardry", "Performance", "Node",
  ],
  stats: [
    { value: 5, suffix: "+", label: "Years shipping UI" },
    { value: 30, suffix: "+", label: "Products launched" },
    { value: 99, suffix: "", label: "Lighthouse, on a good day" },
  ],
  about:
    "I'm a frontend developer who sweats the details nobody asked about — the easing curve on a modal, the 4px that makes a layout breathe, the loading state that makes waiting feel like a feature. I turn designs into fast, accessible, slightly-too-delightful interfaces.",

  /* ---------- Door 01 — College ---------- */
  college: {
    name: "Your University",
    degree: "B.Tech in Computer Engineering",
    years: "2015 — 2019",
    blurb:
      "Where I found out that making things look good on a screen is a real job. Spent more time in the design club than the library.",
    highlights: [
      "Built the college fest website (40k visits)",
      "Lead, Web Dev Club",
      "Hackathon winner × 3",
      "Final project: real-time collaborative whiteboard",
    ],
    courses: ["Data Structures", "HCI", "Computer Graphics", "Web Engineering"],
  },

  /* ---------- Door 02 — Work ---------- */
  work: [
    {
      company: "Acme Studio",
      role: "Senior Frontend Engineer",
      period: "2022 — Now",
      desc: "Leading the design system and motion language across 4 product teams. Cut bundle size by 38% and shipped a component library used by 60+ engineers.",
      tags: ["React", "TypeScript", "Design System"],
      url: "#",
      color: "#2f4bff",
    },
    {
      company: "Pixel & Co.",
      role: "Frontend Developer",
      period: "2020 — 2022",
      desc: "Built award-shortlisted marketing sites and interactive campaigns for global brands with WebGL, GSAP and a lot of coffee.",
      tags: ["Next.js", "GSAP", "WebGL"],
      url: "#",
      color: "#ff5b37",
    },
    {
      company: "Startup Inc.",
      role: "Junior Developer",
      period: "2019 — 2020",
      desc: "First engineer on the web dashboard. Went from Figma file to 10k daily users in nine months.",
      tags: ["Vue", "Charts", "Dashboards"],
      url: "#",
      color: "#2fcf8f",
    },
  ],

  /* ---------- Door 03 — Personal projects ---------- */
  personal: [
    {
      name: "Wobble UI",
      desc: "A tiny spring-physics animation library for buttery micro-interactions.",
      tags: ["TypeScript", "Open source"],
      live: "#",
      code: "#",
      color: "#ffc53d",
    },
    {
      name: "Lofi Desk",
      desc: "A cozy pomodoro timer with generative ambient music and pixel-art weather.",
      tags: ["Web Audio", "Canvas"],
      live: "#",
      code: "#",
      color: "#b9a7ff",
    },
    {
      name: "Type Playground",
      desc: "Variable-font tester that lets you animate every axis and export CSS.",
      tags: ["Fonts", "CSS"],
      live: "#",
      code: "#",
      color: "#2fcf8f",
    },
    {
      name: "Hallway Tour",
      desc: "Yes — this very guide. Hand-built SVG character, zero animation libraries.",
      tags: ["SVG", "Vanilla JS"],
      live: "#",
      code: "#",
      color: "#ff5b37",
    },
  ],

  /* ---------- What the guide says at each stop ---------- */
  tour: {
    intro: [
      "Oh hey, you found the tour! 👋",
      "I'm the guide. Let me walk you through the story — three doors, three chapters.",
    ],
    college: [
      "Door number one. This is where it all started.",
      "College — where I learned the theory, then skipped class to build websites anyway.",
    ],
    work: [
      "Door two — the serious business.",
      "Here's where I've been shipping real products for real people. Take a peek!",
    ],
    personal: [
      "And door three… my favourite.",
      "Side projects! Built at 2am, purely for the joy of it.",
    ],
    outro: [
      "That's the whole hallway!",
      "If you liked the tour, imagine what we could build together. Say hi! ✌️",
    ],
  },
};

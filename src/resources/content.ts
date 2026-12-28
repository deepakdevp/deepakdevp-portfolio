// All site copy lives here. Facts follow Deepak's public LinkedIn profile.

export type SocialLink = {
  name: string;
  link: string;
};

export type Experience = {
  company: string;
  role: string;
  timeframe: string;
  location?: string;
  achievements: string[];
  stack?: string[];
};

export type SkillGroup = {
  title: string;
  items: string[];
};

const linkedIn = "https://www.linkedin.com/in/deepak-dev-panwar-166187135/";
const github = "https://github.com/deepakdevp";
const calendar = "https://cal.com/deepakdevp";

const person = {
  firstName: "Deepak",
  lastName: "Dev Panwar",
  name: "Deepak Dev Panwar",
  role: "Senior Software Engineer",
  employer: "Rakuten",
  avatar: "/images/my_avatar.png",
  email: "deepakdevp@gmail.com",
  // Shown to visitors.
  location: "Tokyo, Japan",
  // IANA zone, used only for the clock.
  timeZone: "Asia/Tokyo",
  languages: ["English", "Hindi", "Japanese (JLPT N5, in progress)"],
};

const social: SocialLink[] = [
  { name: "GitHub", link: github },
  { name: "LinkedIn", link: linkedIn },
  { name: "X", link: "https://x.com/DeepakDev2012" },
  { name: "Email", link: `mailto:${person.email}` },
];

const contact = {
  display: true,
  title: "Get in touch",
  description:
    "Email is the quickest way to reach me. I'm glad to talk about LLM tooling, agentic workflows, open source, or working as an engineer in Tokyo.",
  options: [
    { name: "Book a call", link: calendar },
    { name: "LinkedIn", link: linkedIn },
  ],
};

const home = {
  path: "/",
  label: "Home",
  title: `${person.name} – ${person.role} in Tokyo`,
  description:
    "Senior Software Engineer at Rakuten in Tokyo. I build agentic AI workflows, RAG systems and LLM-powered tools, and the full-stack products around them.",
  headline: "Building agentic AI workflows and LLM-powered tools.",
  // The part of the headline set in italics.
  headlineEmphasis: "agentic AI workflows",
  subline:
    "I'm a senior software engineer at Rakuten in Tokyo, working on Rakuten Ichiba. Before that I spent four years at Medikabazaar building B2B healthcare marketplaces, fintech services and LLM-powered internal tools.",
};

const currently = {
  display: true,
  items: [
    { label: "Work", value: "Senior Software Engineer at Rakuten, on Rakuten Ichiba" },
    { label: "Exploring", value: "Agentic AI workflows with Claude Code and MCP" },
    { label: "Open source", value: "Contributing to OpenViking, a context database for AI agents" },
    { label: "Learning", value: "Japanese, towards JLPT N5" },
  ],
};

const openSource = {
  display: true,
  project: "OpenViking",
  repo: "volcengine/OpenViking",
  url: "https://github.com/volcengine/OpenViking",
  description:
    "ByteDance's open-source context database for AI agents. I contribute to its embedding infrastructure, session handling and content pipeline.",
  mergedPullRequests: 10,
  pullRequestsUrl:
    "https://github.com/volcengine/OpenViking/pulls?q=is%3Apr+is%3Amerged+author%3Adeepakdevp",
  areas: [
    "Embedding infrastructure",
    "Circuit breakers",
    "Distributed locking",
    "Semantic pipeline",
    "Content parsing",
  ],
  highlights: [
    {
      number: 772,
      title: "Circuit breaker to stop API retry storms in the queue",
      url: "https://github.com/volcengine/OpenViking/pull/772",
    },
    {
      number: 734,
      title: "Chunked vectorization for long memories",
      url: "https://github.com/volcengine/OpenViking/pull/734",
    },
    {
      number: 783,
      title: "Stop concurrent commits from re-committing old messages",
      url: "https://github.com/volcengine/OpenViking/pull/783",
    },
    {
      number: 631,
      title: "Reindex endpoint for re-embedding after manual edits",
      url: "https://github.com/volcengine/OpenViking/pull/631",
    },
  ],
};

const experiences: Experience[] = [
  {
    company: "Rakuten",
    role: "Senior Software Engineer",
    timeframe: "Jun 2026 – Present",
    location: "Tokyo, Japan",
    achievements: [
      "Contributing to the development of Rakuten Ichiba, Japan's online marketplace.",
      "Building and improving software that supports a seamless shopping experience.",
    ],
    stack: ["React", "Python", "Claude Code", "Grafana"],
  },
  {
    company: "Medikabazaar",
    role: "SDE 2, Full Stack",
    timeframe: "Apr 2024 – Jun 2026",
    location: "Gurugram, India",
    achievements: [
      "Led company-wide AI adoption: LLM integration standards for OpenAI, the Claude API and Gemini, RAG patterns, MCP server design, agentic workflow guidelines and prompt playbooks, adopted by 5+ product teams.",
      "Built agentic document validation for vendor onboarding, cutting onboarding time by 90%, from days to under 2 hours.",
      "Built an internal RAG system over product specs, order policies and supplier FAQs, cutting support ticket resolution time by 40%.",
      "Built centralised User Access Management with SSO and OpenID Connect for 8+ platforms, cutting login tickets by 40%.",
      "Built fintech microservices for accounts payable, invoicing and payment workflows, automating 80% of manual invoicing.",
      "Led a squad of 5 engineers.",
    ],
    stack: [
      "React",
      "TypeScript",
      "Django",
      "FastAPI",
      "Node.js",
      "PostgreSQL",
      "Redis",
      "Kafka",
      "AWS",
      "Docker",
      "Jenkins",
      "New Relic",
    ],
  },
  {
    company: "Medikabazaar",
    role: "SDE 1, Full Stack",
    timeframe: "Mar 2022 – Mar 2024",
    location: "Gurugram, India",
    achievements: [
      "Led a team of 4 building the MBARC marketplace: a React and Django web suite plus 2 offline-first Ionic mobile apps, reaching 90% adoption in the field.",
      "Built the seller management platform covering orders, catalogue, inventory and finances.",
      "Built the company-wide React design system, published as an NPM package with Storybook and Chromatic, adopted by 12 teams and cutting frontend cycles by 50%.",
      "Built React and TypeScript single-page frontends for fintech products.",
      "Set up CI/CD on Jenkins and AWS, with New Relic for application monitoring.",
    ],
  },
  {
    company: "Drishte",
    role: "Fullstack AI Engineer",
    timeframe: "Jul 2020 – Feb 2022",
    location: "Hyderabad, India",
    achievements: [
      "Built two dashboards for launching and analysing ad campaigns, plus a real-time monitoring dashboard.",
      "Built Upasthiti, a face-recognition attendance system, from scratch.",
      "Built a real-time browser ad player on Django Channels and WebSockets.",
      "Led the full-stack team and ran the AWS infrastructure with Docker and Linux.",
    ],
    stack: ["React", "Django REST Framework", "PostgreSQL", "Redis", "AWS", "Docker"],
  },
  {
    company: "Drishte",
    role: "Intern",
    timeframe: "Jan 2020 – Jun 2020",
    location: "Hyderabad, India",
    achievements: ["Built ad analytics dashboards with React and Django."],
  },
  {
    company: "Developer Student Clubs, Bennett University",
    role: "Core team member",
    timeframe: "Feb 2019 – Jan 2020",
    achievements: ["Core team of the university chapter of the Google Developers programme."],
  },
  {
    company: "GeeksforGeeks",
    role: "Technical content writer intern",
    timeframe: "May 2019 – Aug 2019",
    achievements: ["Wrote 60 articles on Web APIs, HTML, the DOM and Python."],
  },
  {
    company: "Reliance Jio Infocomm",
    role: "Summer intern",
    timeframe: "May 2018 – Jul 2018",
    location: "Gurugram, India",
    achievements: ["Built a React and Django portal for tracking internal network issues."],
  },
];

const skills: SkillGroup[] = [
  {
    title: "AI",
    items: [
      "LangChain",
      "LangGraph",
      "RAG",
      "Agentic workflows",
      "Prompt engineering",
      "Vector databases",
      "MCP",
      "OpenAI API",
      "Claude Code",
    ],
  },
  {
    title: "Backend",
    items: ["Python", "Django", "FastAPI", "Node.js", "Microservices", "REST", "WebSockets"],
  },
  {
    title: "Frontend",
    items: ["React", "TypeScript", "Next.js", "Micro-frontends", "Storybook"],
  },
  {
    title: "Cloud",
    items: ["AWS", "Docker", "Jenkins", "Kafka", "New Relic", "Grafana"],
  },
  {
    title: "Data",
    items: ["PostgreSQL", "Redis", "MongoDB", "Elasticsearch"],
  },
];

const about = {
  path: "/about",
  label: "About",
  title: `About – ${person.name}`,
  description:
    "Senior Software Engineer at Rakuten in Tokyo with 6+ years of experience: full-stack products, RAG systems, agentic workflows and MCP servers.",
  // The line on this page's share image.
  shareTitle: "Full-stack products, RAG systems, agentic workflows and MCP servers.",
  calendar: {
    display: true,
    link: calendar,
  },
  intro: {
    display: true,
    title: "Introduction",
    paragraphs: [
      "I'm a senior software engineer at Rakuten in Tokyo, where I work on Rakuten Ichiba, Japan's online marketplace. I have 6+ years of experience shipping production software across the stack. Since 2024 much of that work has involved LLMs: RAG systems, agentic workflows, MCP servers, and the standards that help teams use them well.",
      "Before Rakuten I spent four years at Medikabazaar, building B2B marketplaces with 400K+ products for 50K+ hospitals. I led the company's AI adoption, built an agentic document-validation flow that cut vendor onboarding from days to under two hours, and led a five-engineer squad building fintech services.",
      "Outside work I contribute to open source, with 10 merged pull requests to ByteDance's OpenViking, and I'm studying Japanese for the JLPT N5.",
    ],
  },
  work: {
    display: true,
    title: "Experience",
    experiences,
  },
  studies: {
    display: true,
    title: "Education",
    institutions: [
      {
        name: "Bennett University",
        description: "B.Tech in Computer Science (AI/ML specialisation), 2016–2020",
        detail:
          "Coursework: high-performance computing, database systems, cloud computing, big data analytics, NLP, machine learning and AI.",
      },
    ],
  },
  certifications: {
    display: true,
    title: "Certifications",
    items: [
      { name: "AI Agents Fundamentals", issuer: "Hugging Face", date: "Aug 2024" },
      {
        name: "Google Cloud Platform Fundamentals: Core Infrastructure",
        issuer: "Coursera",
        date: "Mar 2019",
      },
    ],
  },
  technical: {
    display: true,
    title: "Skills",
    skills,
  },
};

const blog = {
  path: "/blog",
  label: "Writing",
  title: `Writing – ${person.name}`,
  heading: "Writing",
  description:
    "Notes on RAG, agentic workflows and LLM tooling, plus a study log from learning Japanese.",
  shareTitle: "Notes on RAG, agentic workflows and LLM tooling.",
};

const work = {
  path: "/work",
  label: "Work",
  title: `Work – ${person.name}`,
  heading: "Work",
  description:
    "Selected projects: B2B healthcare platforms built at Medikabazaar, and side projects in RAG and agentic tooling.",
  shareTitle: "B2B healthcare platforms, and side projects in RAG and agentic tooling.",
};

// The résumé page is built from the same facts as the About page, so the two cannot drift.
const resume = {
  path: "/resume",
  label: "Résumé",
  title: `Résumé – ${person.name}`,
  description:
    "Résumé of Deepak Dev Panwar, Senior Software Engineer at Rakuten in Tokyo: experience, open source, education, certifications and skills.",
  shareTitle: "Experience, open source, education and skills.",
  summary:
    "Senior software engineer with 6+ years of experience shipping production software across the stack. Since 2024 much of that work has involved LLMs: RAG systems, agentic workflows, MCP servers, and the standards that help teams use them well. Now at Rakuten in Tokyo, working on Rakuten Ichiba.",
};

export { person, social, contact, home, currently, openSource, about, blog, work, resume };

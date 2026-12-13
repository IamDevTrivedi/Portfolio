import { About, BackToTop, Blog, Gallery, Home, Newsletter, Person, Social, Work, Search, Footer } from "@/types";
import { Line, Row, Text } from "@once-ui-system/core";

const person: Person = {
  firstName: "Dev",
  lastName: "Trivedi",
  name: `Dev Trivedi`,
  role: "Backend Software Engineer",
  avatar: "/images/avatar.jpg",
  email: "devtrivedi.work@gmail.com",
  location: "Asia/Kolkata", // Expecting the IANA time zone identifier, e.g., 'Europe/Vienna'
  languages: [], // optional: Leave the array empty if you don't want to display languages
  locale: "en", // BCP 47 language tag for the HTML lang attribute, e.g., 'en', 'ja', 'zh-TW'
};

const newsletter: Newsletter = {
  display: false,
  title: <>Subscribe to {person.firstName}'s Newsletter</>,
  description: <>My newsletter</>,
};

// The floating button that scrolls back up (features.backToTop in once-ui.config.ts)
const backToTop: BackToTop = {
  label: "Back to top",
};

// Labels of the ⌘K command palette (features.search in once-ui.config.ts). Pages, posts and
// projects use their own labels and titles.
const search: Search = {
  label: "Search",
  sections: {
    pages: "Pages",
    actions: "Actions",
    links: "Links",
  },
  actions: {
    theme: "Switch light or dark theme",
    copyEmail: "Copy email address",
    emailCopied: "Email address copied.",
    rss: "RSS feed",
  },
};

const social: Social = [
  // Links are automatically displayed.
  // Import new icons in /once-ui/icons.ts
  // Set essentials: true for links you want to show on the about page
  {
    name: "GitHub",
    icon: "github",
    link: "https://github.com/IamDevTrivedi",
    essential: true,
  },
  {
    name: "LinkedIn",
    icon: "linkedin",
    link: "https://linkedin.com/in/contact-devtrivedi",
    essential: true,
  },
  {
    name: "Email",
    icon: "email",
    link: `mailto:${person.email}`,
    essential: true,
  },
];

const footer: Footer = {
  variant: "minimal", // minimal | columns
  // The columns footer lists your enabled pages and social links. These apply to it only:
  localTime: true,
  pages: { display: true, title: "Pages" },
  connect: { display: true, title: "Connect" },
  columns: [],
};

const home: Home = {
  path: "/",
  image: "/images/og/home-og-01.png",
  label: "Home",
  title: `${person.name}'s Portfolio`,
  description: `${person.name} - ${person.role} and SDE Trainee at Zanskar Securities (Nubra), formerly at Goldman Sachs, building reliable APIs, pipelines, and LLM systems.`,
  headline: <>Reliable APIs, Pipelines & LLM Systems</>,
  featured: {
    display: true,
    title: (
      <Row gap="12" vertical="center">
        <strong className="ml-4">Trimium</strong>{" "}
        <Line background="brand-alpha-strong" vert height="20" />
        <Text marginRight="4" onBackground="brand-medium">
          Featured project
        </Text>
      </Row>
    ),
    href: "/work/trimium",
  },
  subline: (
    <>
      I'm {person.firstName}, an SDE Trainee at{" "}
      <Text as="span" className="font-xl" weight="strong">
        Zanskar Securities (Nubra)
      </Text>{" "}
      and a former Engineer Analyst Intern at{" "}
      <Text as="span" className="font-xl" weight="strong">
        Goldman Sachs
      </Text>
      , currently finishing my B.Tech in ICT at{" "}
      <Text as="span" className="font-xl" weight="strong">
        Dhirubhai Ambani University
      </Text>
      . After hours, I build my own projects.
    </>
  ),
  availability: "Open to new opportunities",
  ticker: [
    "Backend engineering",
    "API design",
    "Background jobs",
    "LLM systems",
    "Deployment pipelines",
    "Data modeling",
  ],
  contact: {
    title: "Looking for a backend engineer?",
    description: "I'm open to backend software engineer roles. Reach out and I'll get back to you.",
    links: ["Email", "LinkedIn", "GitHub"],
  },
  // Headings of the gallery and featured posts sections
  galleryMarquee: {
    title: "Gallery",
    linkLabel: "All photos",
  },
  featuredPosts: {
    title: "Writing",
    linkLabel: "All posts",
  },
};

const about: About = {
  path: "/about",
  image: "/images/og/about-og-01.png",
  label: "About",
  title: `About - ${person.name}`,
  description: `${person.name} is a ${person.role.toLowerCase()}, SDE Trainee at Zanskar Securities (Nubra), and former Goldman Sachs intern completing his B.Tech ICT at Dhirubhai Ambani University.`,
  tableOfContent: {
    display: true,
    subItems: false,
  },
  avatar: {
    display: true,
  },
  calendar: {
    display: false,
    link: "",
  },
  intro: {
    display: true,
    title: "Introduction",
    description: (
      <>
        <Text as="p">
          I'm a backend software engineer with a passion for turning complex problems into simple,
          reliable systems across REST APIs, background jobs, data models, and deployment
          pipelines. I currently work as a Software Development Engineer (SDE) Trainee at Zanskar
          Securities (Nubra) on fintech backend services and APIs, and spent summer 2026 as an
          Engineer Analyst Intern at Goldman Sachs in Bengaluru building backend Python pipelines
          for LLM-assisted reporting, alongside finishing my final year in B.Tech ICT at
          Dhirubhai Ambani University.
        </Text>
        <Text as="p">
          Both projects on this site, Trimium and Talkasauras Bot, are solo-built and live.
          Outside of projects I compete in programming contests: 1,850+ problems solved on{" "}
          <a href="https://leetcode.com/u/MysteriousMortal" target="_blank" rel="noopener noreferrer">
            LeetCode
          </a>{" "}
          with an 1819 peak contest rating, 314th globally in{" "}
          <a
            href="https://www.codechef.com/users/devtrivedi03"
            target="_blank"
            rel="noopener noreferrer"
          >
            CodeChef
          </a>{" "}
          Starters 169D, 427th in ICPC 2025 Amritapuri Prelims and 1st prize in Winter of Code
          7.0.
        </Text>
      </>
    ),
  },
  work: {
    display: true, // set to false to hide this section
    title: "Experience",
    experiences: [
      {
        company: "Zanskar Securities (Nubra)",
        timeframe: "Jan 2027 - Present",
        role: "Software Development Engineer (SDE) Trainee",
        achievements: [],
        images: [],
      },
      {
        company: "Goldman Sachs",
        timeframe: "May 2026 - Jul 2026",
        role: "Engineer Analyst Intern",
        achievements: [
          <>
            Built backend Python pipelines for LLM-assisted reporting, keeping every number in
            deterministic code and leaving only the prose to the model.
          </>,
          <>
            Added automated validation and evaluation around model outputs, so malformed drafts
            are caught before a reviewer sees them.
          </>,
          <>Replaced polling with real-time status updates for reviewers.</>,
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
    ],
  },
  studies: {
    display: true, // set to false to hide this section
    title: "Education",
    institutions: [
      {
        name: "Dhirubhai Ambani University",
        description: (
          <>
            B.Tech in Information and Communication Technology, Aug. 2023 - Present | CPI:
            8.59/10
          </>
        ),
      },
    ],
  },
  technical: {
    display: true, // set to false to hide this section
    title: "Technical Skills",
    skills: [
      {
        title: "Languages",
        description: <>Go, TypeScript and Python for services and pipelines, SQL for data.</>,
        tags: [
          { name: "Go", icon: "go" },
          { name: "TypeScript", icon: "typescript" },
          { name: "Python", icon: "python" },
          { name: "SQL" },
          { name: "JavaScript", icon: "javascript" },
          { name: "C++", icon: "cplusplus" },
          { name: "C", icon: "c" },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Backend",
        description: (
          <>
            REST APIs in Express and Gin, background jobs in BullMQ and Asynq, real-time features
            over WebSockets.
          </>
        ),
        tags: [
          { name: "Node.js", icon: "nodedotjs" },
          { name: "Express.js", icon: "express" },
          { name: "Gin", icon: "gin" },
          { name: "REST APIs" },
          { name: "BullMQ" },
          { name: "Asynq" },
          { name: "WebSockets" },
          { name: "Bun", icon: "bun" },
        ],
        // optional: leave the array empty if you don't want to display images
        images: [],
      },
      {
        title: "Databases",
        description: (
          <>
            PostgreSQL with Prisma, MongoDB with Mongoose, Redis for rate limiting and queues.
          </>
        ),
        tags: [
          { name: "PostgreSQL", icon: "postgresql" },
          { name: "Redis", icon: "redis" },
          { name: "MongoDB", icon: "mongodb" },
        ],
        images: [],
      },
      {
        title: "Frontend",
        description: <>Next.js and React clients styled with Tailwind CSS and shadcn/ui.</>,
        tags: [
          { name: "React", icon: "react" },
          { name: "Next.js", icon: "nextjs" },
          { name: "Tailwind CSS", icon: "tailwindcss" },
          { name: "shadcn/ui", icon: "shadcnui" },
        ],
        images: [],
      },
      {
        title: "AI and LLM",
        description: (
          <>
            Self-hosted models through Ollama, the Vercel AI SDK and LLM evaluation.
          </>
        ),
        tags: [
          { name: "LLM evaluation" },
          { name: "Vercel AI SDK" },
          { name: "Ollama", icon: "ollama" },
        ],
        images: [],
      },
      {
        title: "Cloud and DevOps",
        description: (
          <>
            Docker images, GitHub Actions pipelines, AWS (EC2, S3), Terraform and Linux servers.
          </>
        ),
        tags: [
          { name: "AWS (EC2, S3)" },
          { name: "Docker", icon: "docker" },
          { name: "Terraform", icon: "terraform" },
          { name: "GitHub Actions", icon: "githubactions" },
          { name: "Linux", icon: "linux" },
          { name: "Vercel", icon: "vercel" },
        ],
        images: [],
      },
    ],
  },
  codingProfiles: {
    display: true, // set to false to hide this section
    title: "Coding Profiles",
    profiles: [
      {
        name: "LeetCode",
        icon: "leetcode",
        handle: "MysteriousMortal",
        link: "https://leetcode.com/u/MysteriousMortal",
      },
      {
        name: "CodeChef",
        icon: "codechef",
        handle: "devtrivedi03",
        link: "https://www.codechef.com/users/devtrivedi03",
      },
      {
        name: "Codeforces",
        icon: "codeforces",
        handle: "Dev_Trivedi_03",
        link: "https://codeforces.com/profile/Dev_Trivedi_03/",
      },
    ],
  },
};

const blog: Blog = {
  path: "/blog",
  label: "Blog",
  title: "Writing about design and tech...",
  description: `Read what ${person.name} has been up to recently`,
  // Create new blog posts by adding a new .mdx file to app/blog/posts
  // All posts will be listed on the /blog route
  // Contents list above posts and projects on phones (features.mobileToc)
  mobileToc: {
    title: "On this page",
  },
  // The offer to jump back into a post or project (features.resumeReading)
  resumeReading: {
    prompt: "Pick up where you left off?",
    action: "Continue",
  },
  // The toolbar for sharing a selected passage of a post or project (features.quoteShare)
  quoteShare: {
    toolbar: "Share quote",
    shareOn: (platform) => `Share quote on ${platform}`,
    copy: "Copy quote",
    copied: "Quote copied to clipboard",
    copyFailed: "Couldn't copy the quote",
    hint: "Quote selected. Press Tab to share it.",
  },
  // Topic chips above the blog listing that filter posts by their tag (features.tagFilter)
  tagFilter: {
    all: "All",
    label: "Filter posts by topic",
    results: (count, tag) => `${count} ${count === 1 ? "post" : "posts"} about ${tag}`,
  },
  // The line under a post's title, next to its date
  postMeta: {
    updated: "Updated",
    readingTime: (minutes) => `${minutes} min read`,
  },
  // Read counts beside the date on blog posts and projects (features.viewCounts)
  viewCounts: {
    reads: (formatted, count) => `${formatted} ${count === 1 ? "read" : "reads"}`,
  },
  // The like button on blog posts and projects (features.likes)
  likes: {
    label: (count, kind) => `Like this ${kind}, ${count} ${count === 1 ? "like" : "likes"}`,
  },
  // Images in posts and projects that open in the photo viewer (features.imageZoom).
  // The viewer's own text is in gallery.viewer.labels
  imageZoom: {
    open: (alt) => (alt ? `View larger: ${alt}` : "View image larger"),
  },
};

const work: Work = {
  path: "/work",
  image: "/images/og/work-og-01.png",
  label: "Projects",
  title: `Projects - ${person.name}`,
  description: `Solo-built backend engineering projects by ${person.name} - featuring Trimium, a URL-shortening platform, and Talkasauras Bot, a Telegram AI companion.`,
  // Create new project pages by adding a new .mdx file to app/blog/posts
  // All projects will be listed on the /home and /work routes
  // Posts a project lists under `related`, and the card back on each post (features.relatedWriting)
  relatedWriting: {
    title: "Related writing",
    fromProject: "From the project",
  },
  // Links to the previous and next project (features.projectNavigation)
  projectNavigation: {
    label: "More projects",
    previous: "Previous project",
    next: "Next project",
  },
};

const gallery: Gallery = {
  path: "/gallery",
  label: "Gallery",
  title: `Photo gallery - ${person.name}`,
  description: `A photo collection by ${person.name}`,
  // Shown by search engines with each photo. year is the photo's year, or the current one
  copyrightNotice: (year) => `© ${year} ${person.name}`,
  // The full-screen viewer a photo opens in. Set display: false to enlarge one photo at a time instead
  viewer: {
    display: true,
    // ?photo=<file name> in the address bar, so a link opens that photo
    deepLink: true,
    // false serves the original files instead of resized copies (saves Vercel image quota)
    optimizeImages: true,
    labels: {
      dialog: "Photo viewer",
      open: (alt) => `View ${alt}`,
      close: "Close photo viewer",
      previous: "Previous photo",
      next: "Next photo",
      counter: (current, total) => `Photo ${current} of ${total}`,
      error: "Couldn't load this photo",
      retry: "Try again",
    },
  },
  // Thumbnails keep each photo's proportions. Add orientation: "horizontal" or "vertical"
  // to crop one to 16 / 9 or 3 / 4 instead
  images: [],
};

export { person, social, newsletter, backToTop, home, about, blog, work, gallery, search, footer };

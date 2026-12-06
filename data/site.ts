// Edit this file to update your portfolio content and settings.

export const settings = {
  siteUrl: "https://elijahjamesportfloio.vercel.app",
  // Contact form: create a free key at web3forms.com (or use a formspree.io URL) and paste it here.
  // While these are empty, the form opens the visitor's email app instead.
  formEndpoint: "https://api.web3forms.com/submit", // Web3Forms (messages arrive in your inbox)
  formAccessKey: "f19295e0-e519-4332-8de0-545016a34468", // Web3Forms access key. Public by design: it only lets people send to your inbox.
  // Each of these shows a button on the site only when filled in.
  cv: "", // e.g. "/Elijah-James-CV.pdf" after saving the file in the public folder
  whatsapp: "254740840018", // number with country code, digits only
  bookingUrl: "", // e.g. your Calendly link
  analyticsId: "", // Google Analytics measurement ID, e.g. "G-XXXXXXXXXX"
  christmas: true, // festive theme: falling snow, string lights, red and green accents. Set to false after the season.
};

export const profile = {
  name: "Elijah James",
  role: "Software Engineer · Digital Marketer",
  rotating: ["Digital Marketer", "Software Engineer"],
  tagline:
    "I build web software and the marketing strategies that get it in front of the right people.",
  about:
    "I'm a software engineer and digital marketer. I write clean, practical code, and I plan campaigns around real goals: traffic, leads and sales. Working in both areas means products I build are made to be found and used.",
  photo: "/images/profile.webp", // your photo lives at public/images/profile.webp
  initials: "EJ",
  since: 2023, // year the career started; the About numbers are worked out from it
};

export const contact = {
  email: "easterjames420@gmail.com",
  phone: "0740 840 018",
  phoneHref: "0740840018",
  linkedin: { label: "linkedin.com/in/elijahjames254", href: "https://www.linkedin.com/in/elijahjames254" },
  github: { label: "github.com/25ELIJAH", href: "https://github.com/25ELIJAH" },
};

export type Project = {
  slug: string;
  title: string;
  category: "Software" | "Marketing";
  role?: string; // your role on the project, shown as a badge
  url: string;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
  details: { about: string; role?: string; features: string[] };
};

export const projects: Project[] = [
  {
    slug: "eagles-wings-community",
    title: "Eagle's Wings Community Group",
    category: "Software",
    role: "Built by me",
    url: "https://www.eagleswingscommunity.org/",
    description:
      "Website for a Kenyan nonprofit that feeds vulnerable families, mentors youth and runs medical outreach camps.",
    tags: ["Nonprofit", "Donations", "Volunteers"],
    links: [{ label: "Live site", href: "https://www.eagleswingscommunity.org/" }],
    details: {
      about:
        "Eagle's Wings Community Group is a Kenya-based nonprofit that supports vulnerable families through feeding programmes, youth mentorship and medical outreach camps.",
      role: "I built this website.",
      features: [
        "Pages for the three programmes: feeding families, youth mentorship and medical camps",
        "Donation and volunteer sections",
        "Impact statistics and success stories",
        "Contact form and WhatsApp for enquiries",
      ],
    },
  },
  {
    slug: "pcea-kitengela-schools",
    title: "PCEA Kitengela Township Schools",
    category: "Software",
    role: "Co-developed",
    url: "https://pceakts.sc.ke/index",
    description:
      "School website offering CBC education from preschool to junior school, with admissions and school life information.",
    tags: ["School website", "Admissions", "Gallery"],
    links: [{ label: "Live site", href: "https://pceakts.sc.ke/index" }],
    details: {
      about:
        "PCEA Kitengela Township Schools is a Christian school on the Namanga–Nairobi Highway offering CBC education for Preschool, Primary and Junior School.",
      role: "I partnered in developing this website.",
      features: [
        "Sections for Early Years, Primary and Junior Secondary",
        "Admissions, academics and co-curricular activities pages",
        "School life photo gallery",
        "Information about the school's mission and approach",
      ],
    },
  },
  {
    slug: "modern-lux-furnitures",
    title: "Modern Lux Furnitures",
    category: "Software",
    role: "Managed by me",
    url: "https://modernluxfurnitures.co.ke/",
    description:
      "E-commerce store for modern residential and commercial furniture, with a full catalogue and WhatsApp ordering.",
    tags: ["E-commerce", "Catalogue", "WhatsApp ordering"],
    links: [{ label: "Live site", href: "https://modernluxfurnitures.co.ke/" }],
    details: {
      about:
        "Modern Lux Furnitures is an online furniture retailer offering a blend of modern design and comfort for homes and offices.",
      role: "I manage this website.",
      features: [
        "Product catalogue by room and category: office, dining, bedroom, living room and outdoor",
        "Shopping cart and customer accounts",
        "WhatsApp and SMS ordering",
        "Mailing list sign-up",
      ],
    },
  },
  {
    slug: "fairprice-furniture",
    title: "Fairprice Furniture Kenya",
    category: "Software",
    role: "Managed by me",
    url: "https://fairpricefurniture.co.ke/",
    description:
      "E-commerce store for locally made furniture in Kenya, with product search and WhatsApp orders.",
    tags: ["E-commerce", "Catalogue", "Product search"],
    links: [{ label: "Live site", href: "https://fairpricefurniture.co.ke/" }],
    details: {
      about:
        "Fairprice Furniture Kenya is an online retailer specialising in locally made furniture, from bedroom sets and dining tables to recliners and office pieces.",
      role: "I manage this website.",
      features: [
        "Catalogue organised by room type: bedroom, kitchen, living room, office and outdoor",
        "Shopping cart, login and registration",
        "Product search",
        "WhatsApp for orders and enquiries",
      ],
    },
  },
  {
    slug: "wajibu",
    title: "WAJIBU",
    category: "Software",
    role: "Built by me",
    url: "https://wajibu.uk/",
    description:
      "Website for an ESG strategy, compliance and sustainability advisory firm based in London.",
    tags: ["Corporate website", "Consulting", "ESG"],
    links: [{ label: "Live site", href: "https://wajibu.uk/" }],
    details: {
      about:
        "WAJIBU is an ESG (Environmental, Social and Governance) strategy, compliance and sustainability advisory firm based in London.",
      role: "I built this website.",
      features: [
        "Home, About, Services, Insights, Impact and Contact pages",
        "A prominent \"Book Consultation\" call to action",
      ],
    },
  },
  {
    slug: "zetesia",
    title: "Zetesia",
    category: "Software",
    role: "Development team member",
    url: "https://zetesia.com/",
    description:
      "Online multivendor marketplace where shoppers buy directly from vetted artisans and makers.",
    tags: ["Marketplace", "Multivendor", "Messaging"],
    links: [{ label: "Live site", href: "https://zetesia.com/" }],
    details: {
      about:
        "Zetesia is a curated multivendor marketplace that connects conscious shoppers with artisans and makers across categories such as fashion and beauty, home and living, electronics, food and beverage, travel and real estate.",
      role: "I was one of the developers on the team that built this marketplace.",
      features: [
        "A scrollable feed of products posted by makers, with photos and videos",
        "Direct messaging between buyers and sellers, including custom order requests",
        "Payments routed straight to the creators",
        "Browsing across many categories and curated selections",
      ],
    },
  },
];

// Tools shown as icons. "icon" is a file in public/icons (without .svg).
export type Tool = { name: string; icon: string };
export const engineering: { label: string; items: Tool[] }[] = [
  {
    label: "Front end",
    items: [
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "JavaScript", icon: "javascript" },
      { name: "React", icon: "react" },
      { name: "Vue", icon: "vuejs" },
    ],
  },
  {
    label: "Back end",
    items: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express", icon: "express" },
      { name: "PHP", icon: "php" },
      { name: "Laravel", icon: "laravel" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
    ],
  },
  {
    label: "Databases",
    items: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "SQL", icon: "sql" },
    ],
  },
  {
    label: "Deployment & tools",
    items: [
      { name: "Vercel", icon: "vercel" },
      { name: "Git", icon: "git" },
      { name: "GitHub", icon: "github" },
    ],
  },
];

export const marketing = [
  {
    title: "Search (SEO)",
    description: "Keyword research, on-page fixes and content plans that bring steady organic traffic.",
  },
  {
    title: "Social media",
    description: "Content calendars and paid campaigns built around the audience you want to reach.",
  },
  {
    title: "Email & funnels",
    description: "Simple sequences that turn visitors into leads and leads into customers.",
  },
  {
    title: "Analytics",
    description: "Tracking and reporting so every decision is based on numbers, not guesses.",
  },
];

export const services = [
  {
    title: "Web Development",
    text: "Websites, web apps and online stores built to be fast, clean and easy to manage, from the interface to the API behind it.",
    icon: "code",
  },
  {
    title: "Digital Marketing",
    text: "Strategy, SEO, social media and content that bring the right visitors to your business and keep them coming back.",
    icon: "growth",
  },
  {
    title: "Ads and Lead Generation",
    text: "Paid campaigns on Google and social media, plus lead follow-up, so enquiries turn into customers.",
    icon: "target",
  },
];

export const marketingSteps = [
  { title: "Research", text: "Understand the audience, the market and the competition." },
  { title: "Strategy", text: "Set clear goals and pick the channels that fit them." },
  { title: "Execute", text: "Build the site, launch the campaigns, publish the content." },
  { title: "Measure", text: "Track results, learn from the data and improve." },
];

// Work experience, grouped by start year, most recent first. Keep each role to 5 key points.
export type Role = {
  company: string;
  title: string;
  period: string;
  year: string; // group heading
  logo?: string; // file in public/logos; initials badge is shown when missing
  current?: boolean;
  duties: string[];
};

export const experience: Role[] = [
  // ---------- 2026 ----------
  {
    company: "Brimax Solar Tech",
    title: "Head of Marketing (Consultation)",
    period: "September 2026 – Present",
    year: "2026",
    current: true,
    duties: [
      "Led the marketing strategy for the company's solar products and services.",
      "Ran paid ad campaigns to bring in leads for solar installations.",
      "Managed the brand, content and social media pages.",
      "Followed up leads and worked with sales to turn enquiries into customers.",
      "Tracked results and reported to management.",
    ],
  },
  {
    company: "Cemmax Building Supplies",
    logo: "/logos/cemmax.png",
    title: "Head of Marketing",
    period: "August 2026 – December 2026",
    year: "2026",
    duties: [
      "Plan, run and optimise paid ads on Google and social media, and manage the ad budget.",
      "Manage the brand's social media pages and content calendar.",
      "Generate and follow up leads from ads, WhatsApp and online enquiries.",
      "Improve SEO and online listings, including the website and Google Business Profile.",
      "Track analytics and report campaign results to management.",
    ],
  },
  {
    company: "Seven SS Stars Solar",
    logo: "/logos/seven-ss-stars.png",
    title: "Head of Marketing",
    period: "August 2026 – December 2026",
    year: "2026",
    duties: [
      "Plan and run paid ad campaigns to promote solar water heaters.",
      "Manage social media pages and create content that explains the benefits of solar water heating.",
      "Generate and follow up leads from ads, calls and WhatsApp.",
      "Manage the company's online presence and customer messages.",
      "Track campaign performance and report results to management.",
    ],
  },
  {
    company: "Slims Arts and Design",
    logo: "/logos/slims-arts-and-design.png",
    title: "Head of Marketing",
    period: "April 2026 – July 2026",
    year: "2026",
    duties: [
      "Led marketing and brand positioning for the design business.",
      "Ran paid ads and campaigns to attract new clients.",
      "Managed social media pages and promoted the design portfolio.",
      "Handled client enquiries and lead follow-up.",
      "Tracked results and reported to management.",
    ],
  },

  // ---------- 2024 – 2025 ----------
  {
    company: "Kenty Furniture",
    logo: "/logos/kenty-furniture.png",
    title: "Head of Marketing",
    period: "2024 – 2025",
    year: "2024",
    duties: [
      "Built and led the marketing plan, aligned with the company's sales goals.",
      "Ran paid ad campaigns and managed the marketing budget.",
      "Managed social media pages, content and product photography.",
      "Generated leads and followed up customer enquiries until they became sales.",
      "Tracked campaign results and reported to management.",
    ],
  },
  {
    company: "ModernLux Furniture",
    logo: "/logos/modern-lux.png",
    title: "Head of Marketing and Sales Representative",
    period: "2024 – 2025",
    year: "2024",
    duties: [
      "Marketing: ran paid ads and campaigns, and managed the brand's social media pages.",
      "Marketing: directed content, product photography and branding.",
      "Sales: handled customer enquiries, presented products and prepared quotations.",
      "Sales: followed up leads, closed sales and kept customer records.",
      "Turned campaign enquiries into orders and reported results to management.",
    ],
  },
  {
    company: "Spiro",
    logo: "/logos/spiro.png",
    title: "Junior Campaign Strategist",
    period: "2024",
    year: "2024",
    duties: [
      "Supported the planning and rollout of marketing campaigns.",
      "Researched the audience, market and competitors.",
      "Helped develop campaign ideas and content plans.",
      "Coordinated with the team to deliver campaigns on schedule.",
      "Tracked campaign performance and shared results.",
    ],
  },

  // ---------- 2023 ----------
  {
    company: "Bebabeba Fleet",
    logo: "/logos/bebabeba-fleet.png",
    title: "Marketing Associate (Campaign Strategy)",
    period: "2023",
    year: "2023",
    duties: [
      "Worked as part of the marketing team on the company's campaigns.",
      "Helped plan campaign strategies to grow awareness and customers.",
      "Researched the target audience and competitors.",
      "Supported content and ad creation across the campaigns.",
      "Helped track results and suggest improvements.",
    ],
  },
  {
    company: "Liveal Africa",
    logo: "/logos/liveal-africa.png",
    title: "Junior Web Developer",
    period: "2023",
    year: "2023",
    duties: [
      "Built and maintained web pages and website features.",
      "Made layouts responsive across phones, tablets and computers.",
      "Fixed bugs and tested changes before release.",
      "Used Git and GitHub for version control.",
      "Worked with senior developers and followed their guidance.",
    ],
  },
];

// Testimonials only appear on the site when you add real ones here.
export type Testimonial = { quote: string; name: string; role: string };
export const testimonials: Testimonial[] = [
  // { quote: "Elijah grew our traffic in three months.", name: "Client Name", role: "Company" },
];

// The Insights (blog) section only appears when you add a post here.
export type Post = { slug: string; title: string; date: string; summary: string; body: string[] };
export const posts: Post[] = [
  // {
  //   slug: "seo-basics",
  //   title: "SEO basics for a new website",
  //   date: "2026-10-10",
  //   summary: "Five things to fix before you publish.",
  //   body: ["First paragraph...", "Second paragraph..."],
  // },
];

// Options in the contact form's "Service wanted" dropdown.
export const contactServices = [
  "Website development",
  "Web application / system",
  "E-commerce website",
  "Website management and maintenance",
  "Digital marketing strategy",
  "Social media management",
  "Paid advertising (ads)",
  "SEO (search optimisation)",
  "Other",
];

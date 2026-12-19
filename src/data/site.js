// ---------------------------------------------------------------------------
//  Single source of truth for everything shown on the site.
//  Edit text, links and lists here; the components pick the changes up.
// ---------------------------------------------------------------------------

export const profile = {
  name: "Abdullah Fahim",
  firstName: "Abdullah",
  lastName: "Fahim",
  photo: "/Abdullah2.png",
  location: "Kandy, Sri Lanka",
  timeZone: "Asia/Colombo",
  roles: [
    "BSc Hons (Computer Science)",
    "Software Developer",
    "Graphic Designer"
  ],
  intro:
    "Having completed my BSc (Hons) in Computer Science, I bring expertise in full-stack software engineering and graphic design. I build scalable web and mobile applications, craft impactful visuals for brand visibility, and hold a research interest in Network & Cyber Security.",
};

export const contact = {
  phoneDisplay: "076-946-2932",
  whatsapp: "https://wa.me/94769462932",
  email: "fahimabdullah528@gmail.com",
  linkedinDisplay: "www.linkedin.com/in/mr-abdullah",
  linkedin: "https://www.linkedin.com/in/mr-abdullah",
  github: "https://github.com/Mr-AbdullahFahim",
  location: "Kandy, Sri Lanka",
};

export const cv = {
  // NOTE: the old desktop nav used Abdullah_CV.pdf and the old mobile menu used
  // Abdullah-FullstackDevelopmentIntership.pdf. They are unified here.
  href: "/Abdullah_CV.pdf",
  downloadName: "AbdullahFahim_CV.pdf",
};

export const navLinks = [
  { label: "About", target: "About" },
  { label: "Portfolio of work", target: "Portfolio" },
  { label: "Experience", target: "Experience" },
  { label: "Blogs", href: "/blog" },
  { label: "Contact", target: "Contactus" },
];

// Original page copy (kept) -------------------------------------------------
export const about = {
  paragraphs: [
    "Hi, I'm Abdullah Fahim from Kandy, Sri Lanka. I've just wrapped up my Computer Science studies and exams at the University of Jaffna, and while waiting for graduation, I spend my days building software and designing visuals that help brands stand out.",
    "For me, engineering and design have always gone hand in hand. Over the past few years, I've built full-stack web and mobile apps, learned a lot through industry internships, helped students in university IoT labs, and led design and public visibility work for communities like IEEE and the Gavel Club. I recently completed Software Developer Internship at OCTICK (PVT) LTD, and I'm continuing to build my own freelance projects at uicorner. Beyond coding and brand design, I also have a strong research interest in Network and Cyber Security, especially in how we can detect unusual threats and keep modern networks safe. At the end of the day, I just love learning, solving real problems, and teaming up with people to build things that genuinely work well and look good doing it.",
  ],
  facts: [
    { label: "Based in", value: "Kandy, Sri Lanka", live: "time" },
    { label: "Research interest", value: "Network & Cyber Security" },
    { label: "Languages", value: "English (professional), Tamil (native), Sinhala (conversational)" },
    { label: "Collaborating", value: "Open to projects, design work and a friendly chat" },
  ],
};

export const portfolioPanels = [
  {
    title: "Projects & Course work",
    blurb: "Full-stack platforms, mobile apps, infrastructure and research.",
    path: "/webportfolio",
    cta: "Open projects",
    cursor: "Open",
    // rows are filled with live category counts in the component
    rows: "projects",
  },
  {
    title: "Graphic Design Works",
    blurb: "Visual identity, layout and creative branding.",
    path: "/designportfolio",
    cta: "Open gallery",
    cursor: "Open",
    rows: ["Visual identity", "Layout structure", "Creative branding"],
  },
];

// Set `logo: "/exp/<file>.jpg"` on any entry to replace the 1:1 monogram fallback.
export const experience = [
  {
    role: "Freelancer - Indie Hacker",
    org: "uicorner . Self-employed",
    logo: "/exp/uicorner.jpg",
    badge: "ui",
    link: { text: "uicorner.com", href: "https://www.uicorner.com" },
    period: "Oct 2024 - Present",
    start: "2024-10",
    end: null,
    icon: "rocket",
  },
  {
    role: "Software Developer Intern",
    org: "OCTICK (PVT) LTD",
    logo: "/exp/octick.jpg",
    badge: "OC",
    period: "Jul 2026 - Dec 2026",
    start: "2026-07",
    end: "2026-12",
    icon: "code",
  },
  {
    role: "Software Developer Intern",
    org: "Woocurs",
    logo: "/exp/woocurs.jpg",
    badge: "WC",
    period: "Jan 2025 - Jul 2025",
    start: "2025-01",
    end: "2025-07",
    icon: "code",
  },
  {
    role: "Practical Assistant - IoT",
    org: "University of Jaffna",
    logo: "/exp/uoj.jpg",
    badge: "UJ",
    period: "Feb 2025 - Apr 2025",
    start: "2025-02",
    end: "2025-04",
    icon: "microchip",
  },
  {
    role: "Media Coordinator",
    org: "IEEE Sri Lanka Section SIGHT - NENASA",
    logo: "/exp/IEEESight.jpg",
    badge: "IE",
    period: "Apr 2024 - Mar 2025",
    start: "2024-04",
    end: "2025-03",
    icon: "camera",
  },
  {
    role: "Public Visibility Team Lead",
    org: "IEEE Student Branch University of Jaffna",
    logo: "/exp/IEEEuoj.jpg",
    badge: "IE",
    period: "Feb 2024 - Feb 2025",
    start: "2024-02",
    end: "2025-02",
    icon: "bullhorn",
  },
  {
    role: "Public Visibility Team Member",
    org: "IEEE Student Branch University of Jaffna",
    logo: "/exp/IEEEuoj.jpg",
    badge: "IE",
    period: "Feb 2023 - Feb 2024",
    start: "2023-02",
    end: "2024-02",
    icon: "users",
  },
  {
    role: "Graphic Designer",
    org: "Gavel Club University of Jaffna",
    logo: "/exp/gavel.jpg",
    badge: "GC",
    period: "Feb 2023 - Feb 2024",
    start: "2023-02",
    end: "2024-02",
    icon: "penNib",
  },
];

export const education = {
  degrees: [
    {
      title: "BSc Hons (Computer Science)",
      place: "University of Jaffna",
      period: "Aug 2022 - Dec 2026",
      details: ["OGPA: 3.15 for 102 credits (awaiting other results)", "Expected graduation: May 2027"],
    },
    {
      title: "Advanced Level",
      place: "K/Denu Al-Manar National School, Handessa",
      period: "Apr 2018 - Oct 2020",
      details: ["Stream: Physical Science", "Results: 2B C"],
    },
  ],
  certifications: [
    // {
    //   title: "Software Developer Internship",
    //   place: "OCTICK (PVT) LTD",
    //   period: "Jul 2026 - Dec 2026",
    //   note: "Completed Software Developer Internship (contract ended Dec 2026).",
    // },
    // {
    //   title: "Full-stack Development Internship",
    //   place: "Woocurs",
    //   period: "Jan 2025 - Jul 2025",
    //   note: "Web and mobile apps with MERN, Laravel, Flutter and Firebase.",
    // },
  ],
};

// Projects (descriptions are the original text, unchanged) ------------------
export const projects = [
  {
    id: "zero-day-sdn",
    title: "Zero Day Attack Detection in SDNs",
    description:
      "Research project on detecting previously unknown attacks in software-defined networks. A multi-scale ensemble of anomaly detectors, paired with a supervised classifier, finds 96% of attack families it was never trained on.",
    link: null,
    category: "Research",
    tech: ["SDN / OpenFlow", "Anomaly detection", "Python", "TensorFlow", "Scikit-learn"],
    icon: "shieldHalved",
  },
  {
    id: "auctixlab",
    title: "Auction & League Management System - AuctixLab",
    description:
      "Led a team to build a highly scalable sports league auction platform using ASP.NET Core & Angular. Features a real-time points-based bidding system, randomized category auctions, and SignalR integration to broadcast live bids.",
    //link: "https://www.auctixlab.cloud",
    image: "/auctixlab.jpg",
    category: "Web",
    tech: ["ASP.NET Core", "Angular", "SignalR"],
    icon: "gavel",
  },
  {
    id: "majlisgo",
    title: "Food Delivery Platform - majlisGo",
    description:
      "Developed dual mobile applications (admin and client) using React Native to facilitate university student food deliveries. Built a secure backend using Supabase Edge Functions, PostgreSQL, and JWT.",
    link: "https://www.mmuoj.org",
    image: "/majlisgo.jpg",
    category: "Mobile",
    tech: ["React Native", "Supabase", "PostgreSQL", "JWT Auth", "Edge Functions", "Google Directions API"],
    icon: "bagShopping",
  },
  {
    id: "dcstimes",
    title: "Academic Timetable Viewer - DCS Times",
    description:
      "Built a lightweight, open-source mobile app optimized strictly for fast and reliable viewing of the academic timetable using Ionic React. Automated data extraction from official department spreadsheets.",
    link: "https://github.com/Mr-AbdullahFahim/DCS-Times",
    image: "/dcstimes.jpg",
    category: "Mobile",
    tech: ["Ionic React"],
    icon: "calendarDays",
  },
  {
    id: "caching-proxy",
    title: "Package Caching Proxy Server",
    description:
      "Implemented Dockerized caching proxies on an Ubuntu server using Verdaccio, apt-cacher, and pypi-devpi to locally cache development dependencies. Developed automated shell scripts for deployment.",
    link: "https://fetchlink.vercel.app",
    category: "Infrastructure",
    tech: ["Docker", "Ubuntu Server", "Verdaccio", "apt-cacher-ng", "devpi", "Shell scripting"],
    icon: "server",
  },
  {
    id: "alumni",
    title: "Alumni Networking & Research Platform",
    description:
      "A platform created using Laravel to connect alumni, students, and lecturers. Features secure authentication, a research article module, a job posting module, and real-time messaging powered by Chatify and Pusher.",
    link: "https://github.com/Mr-AbdullahFahim",
    category: "Web",
    tech: ["Laravel", "Pusher"],
    icon: "networkWired",
  },
  {
    id: "library",
    title: "Library Management System",
    description:
      "A web-based application developed using Laravel to streamline library operations. Offers features for adding/updating book stock, registering members, and handling checkouts/returns with real-time inventory updates.",
    link: "https://github.com/Mr-AbdullahFahim/LibraryManagementSystem.git",
    category: "Web",
    tech: ["Laravel"],
    icon: "book",
  },
  {
    id: "todo",
    title: "ToDo Mobile Application",
    description:
      "A cross-platform iOS and Android app featuring custom UI components and AI-powered task suggestions via OpenAI APIs. Developed a custom calendar component and implemented Async Storage.",
    link: "https://github.com/Mr-AbdullahFahim/todoApp.git",
    category: "Mobile",
    tech: ["OpenAI API", "Async Storage"],
    icon: "listCheck",
  },
];

export const projectCategories = ["All", "Web", "Mobile", "Infrastructure", "Research"];

// Skills are drawn from the projects, roles and blog posts above. ------------
export const skillGroups = [
  {
    name: "Languages",
    note: "What I write most",
    items: ["Java", "Python", "C#", "C++", "JavaScript", "TypeScript", "PHP"],
  },
  {
    name: "Frontend",
    note: "Interfaces people actually enjoy using",
    items: ["React.js", "Next.js", "Angular", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    name: "Backend and APIs",
    note: "RESTful APIs and real-time features",
    items: [
      "ASP.NET Core",
      "Node.js",
      "Express.js",
      "Laravel",
      "SignalR",
      "Supabase",
      "Edge Functions",
      "JWT Auth",
      "Pusher",
      "Google Directions API",
      "OpenAI API",
    ],
  },
  {
    name: "Mobile",
    note: "Cross-platform apps for iOS and Android",
    items: ["React Native", "Flutter", "Ionic React", "Async Storage"],
  },
  {
    name: "Databases",
    note: "Relational and document stores",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase"],
  },
  {
    name: "Tools and infrastructure",
    note: "Containers, servers and automation",
    items: ["Git", "Docker", "Postman", "Swagger", "Ubuntu Server", "Verdaccio", "apt-cacher-ng", "devpi", "Shell scripting"],
  },
  {
    name: "Network security",
    note: "Securing networks and systems",
    items: ["SDN / OpenFlow", "Traffic analysis", "Anomaly detection", "Honeypots", "Machine learning"],
  },
  {
    name: "Design",
    note: "Identity, layout and interface design",
    items: ["Figma", "UI/UX design", "Visual identity", "Branding", "Typography", "Color theory"],
  },
  {
    name: "Working style",
    note: "How I work with teams",
    items: ["Team leadership", "Problem solving", "Analytical thinking", "Adaptability"],
  },
];

export const socials = [
  { label: "GitHub", href: contact.github, icon: "github" },
  { label: "LinkedIn", href: contact.linkedin, icon: "linkedin" },
  { label: "WhatsApp", href: contact.whatsapp, icon: "whatsapp" },
  { label: "Email", href: `mailto:${contact.email}`, icon: "envelope" },
];

// Page copy for the sub pages (original wording) ---------------------------
export const pageCopy = {
  projects: {
    title: "Technical Projects",
    body: "A comprehensive collection of my software engineering work, spanning full-stack web platforms, mobile applications, network infrastructure, and cybersecurity research.",
  },
  design: {
    title: "Design Gallery",
    body: "A showcase of my graphic design work, focusing on visual identity, layout structure, and creative branding.",
  },
  blog: {
    title: "My Blog",
    body: "Thoughts, tutorials, and research reflections on full-stack development, network security, and digital design.",
  },
};

// Helpers ---------------------------------------------------------------------
export function monthsBetween(start, end) {
  const [sy, sm] = start.split("-").map(Number);
  const now = new Date();
  const [ey, em] = end ? end.split("-").map(Number) : [now.getFullYear(), now.getMonth() + 1];
  return (ey - sy) * 12 + (em - sm) + 1;
}

export function formatDuration(months) {
  if (months < 12) return `${months} mo`;
  const y = Math.floor(months / 12);
  const m = months % 12;
  return m ? `${y} yr ${m} mo` : `${y} yr`;
}

export function projectsUsing(skill) {
  return projects.filter((p) => p.tech.includes(skill)).map((p) => p.title.split(" - ").pop());
}

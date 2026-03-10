// app/blog/data.js

export const blogPosts = [
    {
        id: "zero-day-sdn",
        title: "Unmasking the Invisible: Approaching Zero-Day Threats in SDNs",
        excerpt: "Software-Defined Networks (SDNs) offer incredible flexibility, but centralization brings unique vulnerabilities. Here is a look at identifying unknown threats.",
        date: "March 2, 2026",
        readTime: 1,
        category: "Cybersecurity Research",
        content: [
            { type: "p", text: "Software-Defined Networking (SDN) has revolutionized network architecture by decoupling the control plane from the data plane. While this centralization offers unprecedented agility and programmability, it introduces a critical single point of failure: the SDN controller." },
            { type: "p", text: "In my current research, I am tackling one of the most pressing challenges in this space—detecting Zero-Day attacks. Traditional signature-based Intrusion Detection Systems (IDS) are virtually useless against threats that have never been seen before. Because SDN controllers dictate flow rules to switches dynamically, a successful zero-day exploit can hijack the entire network infrastructure in milliseconds." },
            { type: "h3", text: "Traffic Analysis & Anomaly Detection" },
            { type: "p", text: "To counter this, we must shift from looking for known bad signatures to understanding what 'normal' looks like. By leveraging traffic analysis, we can establish a baseline of standard network behavior. Using statistical models and machine learning algorithms, we continuously analyze flow statistics (like packet counts, byte counts, and flow duration) polled from the OpenFlow switches." },
            { type: "p", text: "When traffic deviates significantly from this baseline—perhaps through sudden, massive flow setup requests indicative of a DDoS attack on the controller—our detection mechanisms flag the anomaly in real-time." },
            { type: "h3", text: "The Role of Honeypots" },
            { type: "p", text: "Furthermore, we are integrating honeypots into the SDN environment. By dynamically routing suspicious traffic to isolated, highly monitored network segments, we can observe the attacker's behavior safely. This not only prevents the controller from being overwhelmed but allows us to extract the characteristics of the zero-day exploit to build future defenses." }
        ]
    },
    {
        id: "supabase-react-native",
        title: "Rapid Mobile Backends: Why Supabase is a Game Changer for React Native",
        excerpt: "Building a complex food delivery platform requires a rock-solid backend. Here is a look at how integrating Supabase Edge Functions streamlined development.",
        date: "February 18, 2026",
        readTime: 1,
        category: "Full-Stack Development",
        content: [
            { type: "p", text: "When tasked with building majlisGo, a dual-app food delivery platform for university students during Ramadan, time was of the essence. We needed separate applications for administrators and clients, dynamic routing, and a highly secure backend. Setting up a traditional Node.js/Express server from scratch would have consumed weeks. Enter Supabase." },
            { type: "h3", text: "PostgreSQL & Row Level Security (RLS)" },
            { type: "p", text: "Supabase isn't just a database; it is a full PostgreSQL powerhouse. By leveraging built-in JWT authentication and PostgreSQL's Row Level Security (RLS), I was able to define strict access policies directly at the database level. This ensured that a user could only view their own active orders, while delivery admins had elevated privileges to view and assign all pending deliveries." },
            { type: "h3", text: "Edge Functions for Dynamic Routing" },
            { type: "p", text: "One of the most complex features of majlisGo was the delivery routing. Using Supabase Edge Functions—which run globally and execute with zero cold starts—I integrated the Google Directions API." },
            { type: "p", text: "Instead of bloating the React Native client with heavy API logic, the Edge Function calculated optimal routes and handled location caching. Furthermore, if a delivery partner deviated more than 150 meters from the path, the backend automatically triggered a route recalculation, sending the updated path back to the client instantly. Supabase transformed a complex infrastructure problem into a manageable, highly scalable solution." }
        ]
    },
    {
        id: "docker-caching-proxy",
        title: "The Power of Local Caching: Speeding Up University Labs",
        excerpt: "External bandwidth bottlenecks can bring development environments to a crawl. I break down my approach to implementing a Dockerized caching proxy server.",
        date: "January 14, 2026",
        readTime: 1,
        category: "Network Infrastructure",
        content: [
            { type: "p", text: "During university lab sessions, a common bottleneck emerges: bandwidth. When forty students simultaneously run an 'npm install', 'apt-get update', or 'pip install', external bandwidth is saturated, and productivity grinds to a halt. Recognizing this inefficiency, I set out to build a centralized caching proxy server." },
            { type: "h3", text: "Dockerizing the Solution" },
            { type: "p", text: "To ensure the solution was scalable and easily reproducible, I utilized Docker on an Ubuntu server. I deployed three distinct services: Verdaccio (a lightweight private npm proxy registry), apt-cacher-ng (for Debian/Ubuntu software packages), and pypi-devpi (a Python package index and caching server)." },
            { type: "p", text: "By containerizing these services, the entire caching infrastructure could be spun up or torn down with a single docker-compose command." },
            { type: "h3", text: "Automated Client Configuration" },
            { type: "p", text: "Setting up the server was only half the battle; configuring client machines to actually use the proxies was the next hurdle. I developed automated shell scripts that modified the respective package manager configuration files on client machines." },
            { type: "p", text: "The result? The first student's request downloads the package from the internet and caches it locally. The next 39 students fetch the package directly from our local lab server at gigabit speeds, completely bypassing the external network." }
        ]
    },
    {
        id: "mastering-color-typography-ui",
        title: "Mastering Visual Hierarchy: The Role of Color and Typography in UI Design",
        excerpt: "Great UI design goes beyond functional grids. In this post, I explore how strategic color choices and typography can drastically improve user experience and interface accessibility.",
        date: "December 28, 2025",
        readTime: 1,
        category: "UI/UX & Graphic Design",
        content: [
            { type: "p", text: "In my experience spanning graphic design for university clubs to full-stack application development, I've found that effective communication is fundamentally visual. The difference between a functional interface and an intuitive one often comes down to two foundational pillars: color theory and typography." },
            { type: "h3", text: "Strategic Color Grading and Contrast" },
            { type: "p", text: "Color in UI design is not just about aesthetics; it is a functional tool used to guide user attention and convey system state. Implementing a deliberate color palette with high contrast ensures that primary calls-to-action (CTAs) stand out naturally. For instance, pairing a clean dark mode interface with stark, high-contrast accent colors helps direct the user's eye logically without cluttering the screen with unnecessary borders or visual noise." },
            { type: "h3", text: "Typography as a Structural Element" },
            { type: "p", text: "Typography is the backbone of digital communication. It is critical to establish a clear typographic hierarchy using varying weights, sizes, and spacing. Treating headers as 'Hero Elements' with bold, well-kerned fonts can anchor a webpage, while highly legible sans-serif typefaces for body copy ensure accessibility across different screen sizes." },
            { type: "p", text: "Whether prototyping in Figma or writing CSS in a React component, approaching color and typography with a systematic mindset bridges the gap between purely functional software and an engaging, accessible user experience." }
        ]
    }
];
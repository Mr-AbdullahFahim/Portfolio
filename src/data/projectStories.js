// Detailed write-ups for the pages at /webportfolio/<project id>.
//
// Each key is a project `id` from site.js. The value is a list of blocks, shown
// in order, so images can sit anywhere in the story:
//
//   { type: "h",       text: "Heading" }
//   { type: "p",       text: "A paragraph." }
//   { type: "list",    items: ["Point one", "Point two"] }
//   { type: "image",   src: "/projects/auctixlab/bidding.png", alt: "Live bidding screen",
//                      caption: "Optional caption", aspect: "16/9", fit: "cover" }
//   { type: "gallery", images: [{ src: "/projects/auctixlab/a.png", alt: "…" },
//                               { src: "/projects/auctixlab/b.png", alt: "…" }], aspect: "4/3" }
//
// Images live in the public folder, for example public/projects/auctixlab/bidding.png,
// and are referenced without "public" in the path.
//   aspect: the box the image is shown in, e.g. "16/9", "4/3", "1/1" (default "16/9")
//   fit:    "cover" crops to fill the box, "contain" shows the whole image (default "cover")
//
// A project without an entry here still gets a page with its summary, tech and link.
//
// Example (remove the comment markers and edit):
//
//   auctixlab: [
//     { type: "p", text: "Why I built it and what the problem was." },
//     { type: "image", src: "/projects/auctixlab/home.png", alt: "Home screen", caption: "The landing page." },
//     { type: "h", text: "What I built" },
//     { type: "list", items: ["Real-time bidding with SignalR", "Role based dashboards"] },
//     { type: "gallery", images: [{ src: "/projects/auctixlab/a.png", alt: "Auction room" }, { src: "/projects/auctixlab/b.png", alt: "Results" }] },
//     { type: "h", text: "What I learned" },
//     { type: "p", text: "…" },
//   ],

export const projectStories = {
  //Auction System
  auctixlab: [
    {
      type: "p",
      text: "AuctixLab started with a real request. A sports club wanted to run its player auction without spreadsheets, shouting across a hall and arguments over who had how many points left. Five of us took it on as our team software project, and it ran for a full year, from the first meeting with the club to a live site that the club could use.",
    },
    { type: "h", text: "Starting with the client" },
    {
      type: "p",
      text: "The first weeks had no code. We gathered requirements from the club, wrote them down, and talked through the scope with our counselor and mentor. Then we drew the use case diagram, which we had to revise once the requirements changed, and a data flow diagram that showed how information moves between the host, team owners and players. We took the data flow diagram back to the client for another round of feedback. Those diagrams later became the base for the screens and the database.",
    },
    { type: "h", text: "Designing before building" },
    {
      type: "p",
      text: "We designed every screen in Figma first. The League Host dashboard came first, with pages for leagues, an overview and registered users. Then came the Category Auction dashboard, with the host page, teams, categories and history. The Bid Auction dashboard followed, with the host page, teams, bid history, sold players and unsold players. We showed the designs to the client and reworked them before writing any frontend code, which saved us from rebuilding screens later.",
    },
    { type: "h", text: "Learning the stack" },
    {
      type: "p",
      text: "Most of the team had not used this stack before, so we spent time learning it. For the frontend we studied Angular, TypeScript and Tailwind CSS. For the backend we studied ASP.NET Core: MVC, REST APIs, Entity Framework Core and authentication. We also learned how to connect an Angular app to the API.",
    },
    { type: "h", text: "Two ways to run an auction" },
    {
      type: "p",
      text: "The club wanted two formats, so the system supports both.",
    },
    {
      type: "list",
      items: [
        "Bid auction: each team owner has a points budget. Bids must follow a minimum increment, and an owner can never bid more than the points they have left. A timer runs for each player. When it ends, the highest valid bid wins and the player is sold. If nobody bids, the player goes to the unsold list and can come back for a second round.",
        "Category auction: players are grouped into categories such as batsman, bowler and all-rounder. The host draws random tokens for the team owners, and for each category the system draws players at random and hands them out in token order, skipping teams that are already full. No bidding is involved.",
      ],
    },
    {
      type: "p",
      text: "Four roles use the system: the host who organises the league, team owners, team leaders who manage a team after the auction, and players. Each role sees different screens and has different permissions.",
    },
    { type: "h", text: "Building the foundations" },
    {
      type: "p",
      text: "We built the Angular frontend page by page from the Figma designs: the league host page, then the category auction pages, then the bid auction pages. We added a shared navbar and routing, and used the router outlet so common parts of the layout do not re-render on every navigation.",
    },
    {
      type: "p",
      text: "On the backend, I worked on authentication using the ASP.NET Identity framework with JWT tokens, and the frontend services and HTTP interceptors that attach tokens to requests. Later we added a refresh token flow so sessions renew themselves without logging users out in the middle of an auction. We also designed the ER diagram, mapped the relations in Entity Framework Core, configured the database and wrote seed data for testing.",
    },
    { type: "h", text: "Making it live" },
    {
      type: "p",
      text: "An auction is only useful if everyone sees the same thing at the same moment. We used SignalR to push bids, sold players and assignments to every connected screen, and built the slide mechanism that moves both auction types from one player to the next. We also wrote auction recovery methods. If the server or the host's browser fails halfway through, the auction can be restored to where it stopped instead of starting over.",
    },
    {
      type: "p",
      text: "Around that core we built the team overview and auction history pages, the categorisation tools, the player buying logic for bid auctions, settings and profile pages, and league pages where players and team owners can view details and register.",
    },
    { type: "h", text: "Testing and the demo" },
    {
      type: "p",
      text: "Once the workflow was complete we tested the whole system and fixed the bugs we found. Then we ran a demo auction for the same client whose requirements we started from. Watching them use something they had described to us months earlier was the best check we had.",
    },
    { type: "h", text: "Going live" },
    {
      type: "p",
      text: "We hosted the application on a Hostinger VPS for both testing and production, and pointed the auctixlab.cloud domain at it. The system follows a three-tier design: an Angular single page app, an ASP.NET Core Web API on .NET 8, and Microsoft SQL Server. We also wrote the project documentation, a security report and testing procedures.",
    },
    { type: "h", text: "What's next" },
    {
      type: "list",
      items: [
        "Payments and subscription packages.",
        "Trades and waiver rules after the auction.",
        "Email, SMS and push notifications for auction events.",
        "Analytics and exportable reports.",
        "A mobile app or PWA, and auctions beyond sports, such as charity or used-product auctions.",
      ],
    },
    {
      type: "p",
      text: "Working in a team of five over a year taught me as much about planning, communication and agreeing on interfaces as it did about code.",
    },
  ],
  //Majlisgo Application
  majlisgo: [
    {
      type: "p",
      text: "majlisGo came out of a practical problem: getting prepared food to many people on time during Ramadan. I designed and built it as two mobile apps on one backend, so that the people running the operation and the people doing the deliveries each get an app made for their job.",
    },
    { type: "h", text: "The problem" },
    {
      type: "p",
      text: "During Ramadan, meals have to reach people at a fixed time, and a late delivery means a missed iftar. Orders, registrations and delivery routes were being handled by hand. The organisers needed one place to see everything and a simple way to send each delivery person where to go.",
    },
    { type: "h", text: "Two apps, one system" },
    {
      type: "list",
      items: [
        "The Admin app is for the organisers. They manage user registrations, review and manage food orders, and dispatch deliveries.",
        "The role-based app is for the field team. It has tailored interfaces for boarding representatives and for delivery personnel, so each person only sees the screens that matter for their work.",
      ],
    },
    {
      type: "p",
      text: "Both apps are built with React Native, so I could share logic and design between them. The backend runs on Supabase, which provides PostgreSQL for data, authentication with JWT, and Edge Functions for server-side logic.",
    },
    { type: "h", text: "Role-based access" },
    {
      type: "p",
      text: "A delivery person has no reason to see registrations, and a boarding representative has no reason to dispatch orders. Roles decide which screens appear in the app, and the backend enforces the same rules, so hiding a button is never the only protection.",
    },
    { type: "h", text: "The routing cost problem" },
    {
      type: "p",
      text: "Dispatch depends on routes. Every route shown on a map comes from the Google Directions API, which charges per request. The same pickup and drop-off pairs came up again and again, and every request cost money.",
    },
    {
      type: "p",
      text: "I built a custom caching mechanism for route mapping. When a route is requested, the system first checks whether it has already been fetched. If it has, the saved route is returned. If not, one call goes to the Directions API and the result is stored for next time. The call is made from a server-side Edge Function so the API key stays off the device.",
    },
    {
      type: "p",
      text: "The result was an 83.33% reduction in Directions API calls, with a matching drop in cost. For a service that runs on a tight budget during a short season, that mattered a lot.",
    },
    { type: "h", text: "What I took from it" },
    {
      type: "p",
      text: "majlisGo taught me to build for the people who actually use the app, and to look at cost as a design problem and not only a billing one. It also gave me the chance to take a project from the idea to a working system that a real organisation depended on.",
    },
  ],
  //Timetable Appliation
  dcstimes: [
    {
      type: "p",
      text: "DCS Times is a small app that grew from a daily annoyance. In the Department of Computer Science at the University of Jaffna, the lecture timetable lives in a Google Sheet. It is accurate, but on a phone it means pinching, zooming and scrolling across a wide grid just to learn where the next lecture is.",
    },
    { type: "h", text: "The idea" },
    {
      type: "p",
      text: "Students did not need a new source of truth. They needed a better way to read the existing one. So I built a native mobile app that reads the official Google Sheets and shows them in a layout made for a phone, with no extra data entry for the department.",
    },
    { type: "h", text: "What it does" },
    {
      type: "list",
      items: [
        "Syncs with the sheet, so changes to the timetable show up in the app.",
        "Filters by level (1 to 4) and by day, so you see only your own lectures.",
        "Has a separate tab for auditorium and lab bookings.",
        "Caches the data so you can still check your schedule without a connection.",
        "Updates itself: it detects new releases on GitHub and offers to install them.",
      ],
    },
    { type: "h", text: "How I built it" },
    {
      type: "p",
      text: "I built the app with Ionic React and TypeScript, and used Capacitor to package it as an Android app. The timetable is read as CSV and parsed with PapaParse, then turned into clean lists grouped by level and day.",
    },
    {
      type: "p",
      text: "Because the app is distributed outside an app store, I added a self-updater. It checks the latest GitHub release, and when there is a newer version it asks the user to install it. That let me ship fixes to students quickly.",
    },
    { type: "h", text: "Sharing it" },
    {
      type: "p",
      text: "Students download the latest APK from the GitHub releases page. The code is open source under GPL v3, with contribution guidelines and a security policy, so other students can improve it.",
    },
    {
      type: "p",
      text: "It is a small project, but it solves a problem I and my batchmates had every day, which is a good reason to build something.",
    },
  ],
  //Caching System
  "caching-proxy": [
    {
      type: "p",
      text: "In a university lab, thirty students may install the same Python package within minutes of each other. Each machine downloads it separately from the internet, on a connection that is already shared. This project, the Unified Package Caching System, is our answer: download once, serve many times.",
    },
    { type: "h", text: "The problem" },
    {
      type: "p",
      text: "In shared labs, development teams and classrooms, the same packages are downloaded again and again. That wastes bandwidth, slows down installs and makes setting up a new machine take longer than it should. Labs with limited internet feel it most.",
    },
    { type: "h", text: "The idea" },
    {
      type: "p",
      text: "A central cache server sits on the local network. Clients ask it for packages. If it already has a package, it serves it at local network speed. If not, it fetches it once from the internet and keeps a copy. We cover three ecosystems with three services:",
    },
    {
      type: "list",
      items: [
        "apt-cacher-ng for Debian and Ubuntu packages.",
        "Verdaccio for npm packages.",
        "devpi for Python packages.",
      ],
    },
    { type: "h", text: "One script to set up the server" },
    {
      type: "p",
      text: "The goal was that a lab administrator should not need to know the details of each tool. I wrote the main automation script, pkg-cache.sh. One command, ./pkg-cache.sh server install, checks for Docker and Docker Compose, generates the configuration and compose file, and starts all three services in containers. It then prints the addresses that clients should use.",
    },
    { type: "h", text: "Configuring clients automatically" },
    {
      type: "p",
      text: "A cache is useless if every machine has to be pointed at it by hand. The same script configures Linux clients: it sets the APT proxy and redirects npm and pip to the local services. For Windows, a PowerShell script does the same for npm and pip, and can also check its status or reset the settings. Every install has a matching reset, so a machine can always go back to normal.",
    },
    { type: "h", text: "The team" },
    {
      type: "p",
      text: "We were a team of five. I led the project and wrote the core server-side Bash scripting, the Docker-based deployment and the system integration. Teammates worked on the Windows client scripts and testing, a graphical installer prototype and packaging, a landing page and deployment support, and research, validation and report writing.",
    },
    { type: "h", text: "Checking that it works" },
    {
      type: "p",
      text: "The demo is simple. Install a package on one client, then install it again on another. The second install is served from the local cache. The service logs for apt-cacher-ng, Verdaccio and devpi show whether requests reach the cache and whether they were served from it or fetched from upstream.",
    },
    { type: "h", text: "Where it stands" },
    {
      type: "p",
      text: "The server script and automatic client configuration are the working core. The graphical installer, built with Tkinter, is still an early prototype. The project is open source under the MIT license.",
    },
  ],
  //Research Project
  "zero-day-sdn": [
    {
      type: "p",
      text: "This was my research project for my Computer Science degree at the University of Jaffna, supervised by Dr. K. Thabotharan. The question was simple to ask and hard to answer: how can a network spot an attack that nobody has seen before?",
    },
    { type: "h", text: "The problem" },
    {
      type: "p",
      text: "A zero-day attack uses a weakness that defenders do not know about yet. There is no signature to match, so a traditional intrusion detection system lets it through until someone writes a rule, which can take days or weeks.",
    },
    {
      type: "p",
      text: "Machine learning helps, but a classifier trained on known attacks has a blind spot of its own. A new attack that looks unlike anything in its training data tends to fall on the \"normal\" side of what it learned. In my tests, a supervised Random Forest on its own found only 13% of the attack families it had never seen.",
    },
    {
      type: "p",
      text: "Software-defined networking (SDN) gives a way in. The controller sees a summary of every connection, called a flow: how long it lasted, how many packets and bytes went each way, how the packets were spaced, and which TCP flags were set. Those statistics stay visible even when the traffic is encrypted.",
    },
    { type: "h", text: "What I set out to do" },
    {
      type: "list",
      items: [
        "Find unseen attacks by learning only what normal traffic looks like, with no attack signatures and no labelled zero-day samples.",
        "Keep false alarms down by separating features that behave differently and by modelling each kind of normal service on its own.",
        "Catch slow, low-rate campaigns that look harmless one connection at a time.",
      ],
    },
    {
      type: "image",
      src: "/projects/zero-day-sdn/architecture.png",
      alt: "Diagram of the detection pipeline: flows are split into three subspaces, conditioned, scored by Model A and Model B, then combined by an OR cascade.",
      caption: "The pipeline. Flows come in from the SDN controller, Model A and Model B look at them in parallel, and either one can raise the alert.",
      aspect: "16/9",
      fit: "contain",
    },
    { type: "h", text: "Three views of the same traffic" },
    {
      type: "p",
      text: "Attacks leave footprints at two time scales. A malformed packet or a SYN flood looks wrong inside a single connection. A password-guessing run or a web scanner only shows up across hundreds of connections in a row. If both kinds of information are pushed into one big vector, the smooth multi-flow averages drown out the sudden single-flow signals.",
    },
    {
      type: "p",
      text: "So I split 63 engineered features into three subspaces: 41 describing a single flow, 10 describing bursts over the last 50 flows, and 12 describing reconnaissance patterns over windows of 250 and 1,500 flows. The single-flow set includes seven ratios I designed, such as byte and packet asymmetry, SYN and RST density, and how regular the packet timing is.",
    },
    {
      type: "p",
      text: "The numbers needed care too. Network statistics range from microseconds to megabytes, and some columns use -1 to mean \"no value\", which breaks a plain logarithm. I used a log transform anchored at zero that handles those cases, and gave each detector family its own scaler fitted only on its own training data.",
    },
    { type: "h", text: "Model A: six detectors that only know normal" },
    {
      type: "p",
      text: "Model A is trained on 250,000 normal flows and never sees an attack. It combines six signals, each good at a different kind of oddity:",
    },
    {
      type: "list",
      items: [
        "A1: an autoencoder that learns how healthy connections fit together and flags flows that cannot be rebuilt well, scored with a correlation-aware distance.",
        "A2 to A4: normal traffic is first split into 15 service clusters, then each cluster gets its own isolation forest, covariance model and nearest-neighbour detector, so a file download is never judged by the rules for a DNS lookup.",
        "A5: rolling-window detectors for fast bursts and for slow probing.",
        "A6: a campaign tracker that counts weak warnings across tens of thousands of consecutive flows.",
      ],
    },
    { type: "h", text: "Model B and the cascade" },
    {
      type: "p",
      text: "Some known attacks, such as DoS Hulk, send requests that look like ordinary web traffic, and Model A alone finds only half of them. So I added Model B, a class-balanced Random Forest with 200 trees, trained on the known attack families. The final decision is a logical OR: an alert fires if either model flags the flow. Model B also tells A6 which stretches of traffic are already explained by known attacks, so a flood does not cause false alarms in the campaign tracker.",
    },
    { type: "h", text: "Testing it without cheating" },
    {
      type: "p",
      text: "I used the CSE-CIC-IDS2018 dataset, 6.66 million flows covering normal traffic and 14 attack families. Half of the attack families were treated as zero-days: they were kept out of scaling, clustering, training and threshold calibration, and only appeared in the final blind test.",
    },
    {
      type: "image",
      src: "/projects/zero-day-sdn/test-protocol.png",
      alt: "Seven known and seven withheld attack families, and the four way split of 600,000 normal flows.",
      caption: "Seven attack families were withheld completely. Normal traffic was split into four disjoint sets so no threshold was tuned on the test data.",
      aspect: "2/1",
      fit: "contain",
    },
    {
      type: "p",
      text: "Every threshold was fixed on a separate set of normal traffic before the test set was touched. I repeated the whole experiment 20 times with different random seeds, which meant 4.15 million flows were tested in total.",
    },
    { type: "h", text: "What I found" },
    {
      type: "list",
      items: [
        "96.33% average recall across the seven unseen attack families (96.62% across the six that are long enough to measure fairly).",
        "99.25% of all attacks detected, known and unknown together, with very little variation between runs.",
        "92.66% overall accuracy and an 88.27% attack F1-score.",
        "A false positive rate of 9.87% on normal traffic. The point detectors alone stay under 1%, and most of the rest comes from the campaign tracker.",
      ],
    },
    {
      type: "image",
      src: "/projects/zero-day-sdn/zero-day-recall.png",
      alt: "Bar chart of recall for each unseen attack family, comparing the full cascade with Model B alone.",
      caption: "Recall on each unseen family. The supervised model alone detects almost none of them.",
      aspect: "16/9",
      fit: "contain",
    },
    {
      type: "p",
      text: "No single detector was enough. The autoencoder found every UDP flood but almost no SQL injection. The covariance detector caught most SQL injection traffic where the isolation forest caught almost none. The rolling-window signals found the web attacks, and the campaign tracker found everything the others could not.",
    },
    {
      type: "image",
      src: "/projects/zero-day-sdn/signal-heatmap.png",
      alt: "Heatmap of detection rates for each signal, Model A, Model B and the cascade across the seven unseen attack families.",
      caption: "Each signal specialises. Reading across a row shows who caught that attack.",
      aspect: "16/10",
      fit: "contain",
    },
    { type: "h", text: "The hardest attack: infiltration" },
    {
      type: "p",
      text: "Infiltration was the hardest family. Each connection is paced to look like an ordinary user session, so signals A1 to A5 each found only about 2 to 3% of it. What gives it away is persistence: over thousands of flows there are slightly more borderline anomalies than normal traffic would produce.",
    },
    {
      type: "p",
      text: "Signal A6 collects weak warnings from two independent detectors, counts them inside nested windows of 32,000 and 68,000 flows, compares the counts with what normal traffic produces, and only raises an alert when both detectors agree. That took infiltration detection from under 4% to about 94%.",
    },
    {
      type: "image",
      src: "/projects/zero-day-sdn/infiltration-signals.png",
      alt: "Bar chart showing signals A1 to A5 each catching 1.5 to 3.3 percent of infiltration flows, and signal A6 catching 94 percent.",
      caption: "Infiltration is invisible one flow at a time. Tracking it across a sequence makes it obvious.",
      aspect: "2/1",
      fit: "contain",
    },
    { type: "h", text: "Using the alerts in a real network" },
    {
      type: "p",
      text: "Every alert records which detector raised it, so a controller does not have to treat them all alike. I proposed three tiers:",
    },
    {
      type: "list",
      items: [
        "Model B alerts, with a 0.01% false positive rate, can be blocked straight away with an OpenFlow drop rule.",
        "Point and rolling-window alerts, about 2.5% combined, can be rate-limited or mirrored to a deeper inspection sensor.",
        "Campaign alerts can be redirected to a honeypot for safe observation, so a legitimate user is not cut off while the doubt is checked.",
      ],
    },
    { type: "h", text: "Limits and what comes next" },
    {
      type: "p",
      text: "The dataset removes host addresses from several capture files, so the campaign tracker follows the whole capture stream instead of one host at a time. That is where most of the false alarms come from. I also tested on stored captures rather than a live OpenFlow stream, and I fixed thresholds before testing, so a production system would need periodic recalibration on fresh normal traffic.",
    },
    {
      type: "list",
      items: [
        "Run the campaign tracker per host or per subnet, which should cut false alarms and point at the exact machine that is compromised.",
        "Deploy the pipeline as a microservice next to an SDN controller such as ONOS or Ryu and score live OpenFlow statistics.",
        "Send suspected zero-days to a honeypot for confirmation, then feed the confirmed ones back into Model B's training.",
      ],
    },
    {
      type: "p",
      text: "The main thing I took from this project is that detection gets better when the problem is split up: separate the time scales, separate the kinds of normal traffic, and let several simple detectors cover for each other, instead of asking one large model to do everything.",
    },
  ],
};

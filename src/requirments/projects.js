export const projects = [
  {
    title: "YouCab Tranvia",
    subtitle: "Real-time Taxi Booking Application",
    stack: [
      "React Native",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    role: "Led 3 developers",
    bullets: [
      "Built separate React Native applications for users and drivers with a React.js Admin panel.",
      "Developed REST APIs for authentication, ride booking, driver operations, ratings, notifications, payments and transactions.",
      "Implemented RBAC, driver verification, real-time location tracking, route mapping, ride lifecycle management and in-app chat.",
      "Addressed MongoDB performance bottlenecks and API slowdowns in YouCab Tranvia caused by frequent driver-location updates, especially when multiple drivers were online. Implemented Redis to manage live driver locations and active-ride location history, and used WebSockets to broadcast real-time location updates directly to users. During active rides, stored location updates in Redis every 60 seconds and saved the complete trip location history as an array in MongoDB after ride completion or cancellation for user safety and trip verification. Reduced active-ride MongoDB write operations from 30 to 1 per 30-minute ride (96.67% reduction) and reduced database workload during live driver tracking.",
      "Participated in client requirements and supported production deployment with DevOps.",
    ],
    metrics: [
      ["API latency", "~1 sec → ~650 ms", "35% reduction"],
      ["React bundle", "~2 MB → ~1.5 MB", "~25% reduction"],
      ["Page load", "~3 sec → ~2 sec", "~33% reduction"],
    ],
    link: "https://play.google.com/store/apps/details?id=com.youcabtranvia&pcampaignid=web_share",
  },
   {
    title: "Food Delivery Web Application",
    subtitle: "Full-stack multi-role delivery platform",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    role: "Led 5 developers",
    bullets: [
     "Developed User, Seller, Delivery, and Admin panels using React.js, React Hooks, and Redux, implementing role-based access and workflows.",

"Developed REST APIs using Node.js and Express.js for user, seller, delivery, product, and order management, integrating cash and online payment methods.",

"Improved frontend performance using reusable React components, React Hooks, lazy loading, and code splitting, reducing bundle size and application load time by 25–30%.",

"Migrated the backend from a monolithic architecture to 5 independent Node.js microservices (Buyer, Product, Order, Seller, and Delivery), each with a dedicated MongoDB database, improving fault isolation, service independence, and scalability.",

"Analysed client requirements, participated in client calls and project demonstrations, translated business requirements into technical tasks, and supported deployment and cloud setup.",
    ],
    metrics: [["Application load", "Improved", "25–30% reduction"]],
  },
 
 
  {
    title: "Decentralized Wallet",
    subtitle: "Blockchain wallet application · 5+ client implementations",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Web3 Integration"],
    role: "Worked with 3 developers",
    bullets: [
      "Enhanced an existing wallet application and customized it for 5+ client implementations.",
      "Developed wallet creation, blockchain wallet integration, NFT management, staking, in-app chat and cryptocurrency send/receive functionality.",
      "Developed secure REST APIs with encrypted payloads and MongoDB integration, and integrated existing smart contracts through React.js.",
      "Participated in client calls and demos, addressed client queries and implemented requested changes.",
    ],
  },
   {
    title: "NFT Marketplace",
    subtitle: "Reusable platform · 10+ client implementations",
    stack: ["React.js", "Node.js", "Express.js", "MongoDB", "Web3", "Jest"],
    role: "Led 8+ developers",
    bullets: [
		"Customized and extended a reusable NFT Marketplace platform across 10+ client implementations, adapting features and workflows to individual client requirements.",

"Developed NFT features including minting, buying, selling, renting, favorites, and in-app chat, along with Admin functionalities for user, NFT, ownership, transaction, and rental management.",

"Integrated deployed smart contracts using React.js and Web3.js, handling blockchain contract interactions and responses through the application layer.",

"Implemented Redux for state management, React Hooks, and custom Hooks to manage application state, reuse business logic, and improve component maintainability.",

"Optimized frontend performance using reusable components, lazy loading, and code splitting, reducing application bundle size and improving page load performance. Participated in client calls, requirement analysis, project demonstrations, development coordination, and DevOps-supported production deployments.",
          ],
    metrics: [
      ["React bundle", "15 MB → 10 MB", "~33% reduction"],
      ["Code size", "Reduced", "30% reduction"],
      ["Page load", "4 sec → 2 sec", "50% reduction"],
    ],
  },
];


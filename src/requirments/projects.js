export const projects = [
  {
    title: "YouCab Tranvia",
    subtitle: "Real-time Taxi Booking Application",
    stack: [
      "React Native",
      "React.js", "Redux",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis", "WebSockets"
    ],
    role: "Led 3 developers",
    bullets: [
      "Developed separate React Native applications for passengers and drivers, along with a React.js-based Admin panel.",

      "Built REST APIs for authentication, ride booking, driver operations, ratings, notifications, payments, and transactions.",

      "Implemented role-based access control (RBAC), driver verification, route mapping, real-time tracking, ride lifecycle management, and in-app chat.",

      "Optimized real-time driver tracking using Redis and WebSockets, replacing frequent MongoDB location updates with Redis-based live tracking. Stored active-ride location history in Redis and saved the complete trip history to MongoDB after ride completion or cancellation for safety and trip verification.",

      "Reduced active-ride MongoDB write operations from 30 to 1 per 30-minute ride (96.67% reduction).",

      "Collaborated with clients on requirements and supported production deployment with the DevOps team.",],
    metrics: [
      ["API latency", "~1 sec → ~650 ms", "35% reduction"],
      ["React bundle", "~2 MB → ~1.5 MB", "~25% reduction"],
      ["Active-ride MongoDB write operations", "30 → 1 per 30-minute ride", "96.67% reduction"],
    ],
    link: "https://play.google.com/store/apps/details?id=com.youcabtranvia&pcampaignid=web_share",
  },
  {
    title: "Food Delivery Web Application",
    subtitle: "Full-stack multi-role delivery platform",
    stack: ["React.js", "Redux", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    role: "Led 5 developers",
    bullets: [
      "Developed User, Seller, Delivery, and Admin panels using React.js, React Hooks, and Redux, implementing role-based workflows.",
      "Built REST APIs for user, seller, delivery, product, and order management, integrating cash and online payment methods.",
      "Improved frontend performance using reusable React components, lazy loading, and code splitting, reducing bundle size and application load time by 25–30%.",
      "Migrated the monolithic backend to a microservices architecture, separating Buyer, Product, Order, Seller, and Delivery modules into 5 independent Node.js services with 5 dedicated MongoDB databases.",
      "Improved fault isolation and service independence, allowing individual services to be maintained and scaled independently.",
      "Participated in client discussions, requirement analysis, project demonstrations, technical task planning, and deployment activities.",
    ],

    metrics: [["Application load", "Improved", "25–30% reduction"],
    ["Backend architecture", "Improved", " Monolith → 5 independent microservices"],
    ["Database architecture", "Improved", " Dedicated MongoDB database for each service"]
    ],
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

      "Optimized frontend performance using reusable components, lazy loading, and code splitting, reducing application bundle size and improving page load performance.",
      "Participated in client calls, requirement analysis, project demonstrations, development coordination, and DevOps-supported production deployments.",
    ],
    metrics: [
      ["React bundle", "15 MB → 10 MB", "~33% reduction"],
      ["Code size", "Reduced", "30% reduction"],
      ["Page load", "4 sec → 2 sec", "50% reduction"],
    ],
  },
];


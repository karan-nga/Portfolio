import { SkillCategory, Experience, Project, Testimonial, BlogPost, Achievement } from "@/types";

export const personalInfo = {
  name: "Karan Nagra",
  title: "Senior Software Engineer",
  email: "karan.nagra@zolve.com",
  location: "Bengaluru, India",
  bio: "I build scalable, production-grade software that powers millions of users. Specializing in Android development and backend engineering with Kotlin & Spring Boot, I architect distributed systems that are reliable, performant, and maintainable.",
  shortBio: "Senior Software Engineer specializing in Android & Backend Engineering.",
  profileImage: "/images/profile.jpg",
  resume: "/resume.pdf",
  social: {
    github: "https://github.com/karannagra",
    linkedin: "https://linkedin.com/in/karannagra",
    twitter: "https://twitter.com/karannagra",
    email: "mailto:karan.nagra@zolve.com",
  },
  stats: {
    experience: "5+",
    projects: "30+",
    companies: "3+",
    commits: "2000+",
  },
};

export const typewriterWords = [
  "Android Developer",
  "Backend Engineer",
  "Kotlin Expert",
  "Spring Boot Developer",
  "System Design Enthusiast",
  "Cloud Native Developer",
];

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    icon: "Code2",
    color: "from-slate-500 to-slate-700",
    skills: [
      { name: "Kotlin", level: 95 },
      { name: "Java", level: 88 },
      { name: "Dart", level: 75 },
      { name: "JavaScript", level: 80 },
      { name: "TypeScript", level: 78 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    title: "Mobile",
    icon: "Smartphone",
    color: "from-teal-500 to-cyan-700",
    skills: [
      { name: "Android", level: 95 },
      { name: "Jetpack Compose", level: 90 },
      { name: "XML Layouts", level: 92 },
      { name: "MVVM", level: 93 },
      { name: "Clean Architecture", level: 90 },
      { name: "Coroutines", level: 92 },
      { name: "Flow", level: 90 },
      { name: "LiveData", level: 88 },
      { name: "ExoPlayer", level: 80 },
      { name: "Firebase", level: 85 },
    ],
  },
  {
    title: "Backend",
    icon: "Server",
    color: "from-emerald-500 to-green-700",
    skills: [
      { name: "Spring Boot", level: 90 },
      { name: "Spring Security", level: 85 },
      { name: "REST APIs", level: 93 },
      { name: "Microservices", level: 88 },
      { name: "Hibernate / JPA", level: 85 },
      { name: "JWT / OAuth2", level: 87 },
      { name: "Redis", level: 82 },
      { name: "Kafka", level: 80 },
    ],
  },
  {
    title: "Database",
    icon: "Database",
    color: "from-amber-500 to-orange-600",
    skills: [
      { name: "PostgreSQL", level: 87 },
      { name: "MySQL", level: 85 },
      { name: "MongoDB", level: 78 },
      { name: "Room", level: 90 },
    ],
  },
  {
    title: "Cloud & DevOps",
    icon: "Cloud",
    color: "from-slate-500 to-slate-700",
    skills: [
      { name: "Docker", level: 85 },
      { name: "Kubernetes", level: 78 },
      { name: "AWS", level: 80 },
      { name: "CI/CD", level: 85 },
      { name: "GitHub Actions", level: 87 },
      { name: "Nginx", level: 80 },
    ],
  },
  {
    title: "Architecture",
    icon: "Layers",
    color: "from-rose-500 to-pink-700",
    skills: [
      { name: "SOLID Principles", level: 92 },
      { name: "Design Patterns", level: 90 },
      { name: "System Design", level: 88 },
      { name: "Distributed Systems", level: 85 },
      { name: "Event-Driven", level: 83 },
    ],
  },
];

export const experiences: Experience[] = [
  {
    id: "zolve",
    company: "Zolve",
    role: "Senior Software Engineer",
    type: "Full-time",
    duration: "2023 – Present",
    startDate: "2023-01",
    endDate: "Present",
    location: "Bengaluru, India",
    description:
      "Leading Android development for a cross-border neobank serving immigrants in the US.",
    responsibilities: [
      "Architecting and building the core Android application using Jetpack Compose and MVVM Clean Architecture",
      "Designing scalable backend microservices with Spring Boot and Kotlin",
      "Implementing real-time features with Kafka and WebSockets",
      "Leading code reviews and establishing engineering best practices",
      "Collaborating with product and design teams to deliver pixel-perfect features",
    ],
    technologies: ["Kotlin", "Jetpack Compose", "Spring Boot", "Kafka", "Redis", "PostgreSQL", "AWS", "Docker"],
    achievements: [
      "Reduced app crash rate by 40% through rigorous testing and error handling",
      "Improved app startup time by 35% with lazy initialization and coroutines optimization",
      "Architected microservices handling 100k+ daily transactions",
      "Built real-time notification system serving 200k+ users",
    ],
  },
  {
    id: "prev-company",
    company: "TechCorp India",
    role: "Software Engineer",
    type: "Full-time",
    duration: "2021 – 2023",
    startDate: "2021-06",
    endDate: "2022-12",
    location: "Bengaluru, India",
    description:
      "Full-stack development across Android and Spring Boot backend services.",
    responsibilities: [
      "Built and maintained multiple Android applications with 1M+ downloads",
      "Developed RESTful APIs and microservices with Spring Boot",
      "Implemented OAuth2 authentication and JWT-based security",
      "Optimized database queries reducing response times by 50%",
    ],
    technologies: ["Kotlin", "Android", "Java", "Spring Boot", "MySQL", "Redis", "Docker"],
    achievements: [
      "Delivered 5 features that increased user retention by 25%",
      "Reduced API response times by 50% through query optimization",
      "Achieved 99.9% uptime for critical payment services",
    ],
  },
  {
    id: "startup",
    company: "StartupXYZ",
    role: "Android Developer",
    type: "Full-time",
    duration: "2020 – 2021",
    startDate: "2020-07",
    endDate: "2021-05",
    location: "Remote",
    description:
      "Early-stage startup building consumer Android applications.",
    responsibilities: [
      "Built Android app from scratch using MVVM architecture",
      "Integrated Firebase for real-time data synchronization",
      "Implemented ExoPlayer for video streaming features",
      "Collaborated directly with founders on product direction",
    ],
    technologies: ["Kotlin", "Android", "Firebase", "ExoPlayer", "Room", "Coroutines"],
    achievements: [
      "Launched MVP in 3 months with 10k+ downloads in first week",
      "Maintained 4.7-star rating on Play Store",
      "Built video streaming feature with 2M+ views",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "zolve-app",
    title: "Zolve Banking App",
    description: "Cross-border neobank for US immigrants",
    longDescription:
      "A full-featured banking application built with Jetpack Compose, handling international transactions, credit cards, and financial services for immigrants moving to the US.",
    image: "/images/projects/banking-app.jpg",
    tech: ["Kotlin", "Jetpack Compose", "MVVM", "Coroutines", "Retrofit", "Room"],
    challenges: [
      "Complex financial data synchronization across devices",
      "Handling real-time transaction updates with WebSockets",
      "Ensuring PCI-DSS compliance for payment data",
    ],
    achievements: [
      "Serves 200k+ active users",
      "4.8 star rating on Play Store",
      "40% reduction in crash rate",
    ],
    category: "Mobile",
    featured: true,
    github: "https://github.com",
    demo: "https://zolve.com",
  },
  {
    id: "microservices-platform",
    title: "Microservices Platform",
    description: "Event-driven microservices architecture with Kafka",
    longDescription:
      "A distributed microservices platform built with Spring Boot, featuring event-driven communication via Apache Kafka, service discovery, API gateway, and centralized logging.",
    image: "/images/projects/microservices.jpg",
    tech: ["Spring Boot", "Kafka", "Docker", "Kubernetes", "Redis", "PostgreSQL", "Nginx"],
    challenges: [
      "Distributed transaction management across services",
      "Service discovery and load balancing at scale",
      "Consistent data across eventual consistency model",
    ],
    achievements: [
      "Handles 100k+ events per day",
      "99.99% uptime SLA",
      "Sub-100ms P95 latency",
    ],
    category: "Backend",
    featured: true,
    github: "https://github.com",
  },
  {
    id: "streaming-app",
    title: "Video Streaming App",
    description: "Android video platform with ExoPlayer",
    longDescription:
      "A feature-rich video streaming Android application built with ExoPlayer, supporting adaptive bitrate streaming, offline downloads, and picture-in-picture mode.",
    image: "/images/projects/streaming.jpg",
    tech: ["Kotlin", "ExoPlayer", "Android", "Firebase", "Coroutines", "Flow"],
    challenges: [
      "Adaptive bitrate streaming implementation",
      "Background playback with media session",
      "Offline download with DRM support",
    ],
    achievements: [
      "2M+ video views",
      "Smooth 4K playback on supported devices",
      "50% reduction in buffering time",
    ],
    category: "Mobile",
    featured: true,
    github: "https://github.com",
  },
  {
    id: "system-design",
    title: "URL Shortener at Scale",
    description: "Distributed URL shortener handling millions of requests",
    longDescription:
      "A high-throughput URL shortening service with consistent hashing, Redis caching, and horizontal scaling capable of handling millions of redirects per second.",
    image: "/images/projects/url-shortener.jpg",
    tech: ["Spring Boot", "Redis", "PostgreSQL", "Docker", "Nginx", "Kafka"],
    challenges: [
      "Generating unique short codes at scale",
      "Cache eviction strategies for hot links",
      "Analytics aggregation without impacting latency",
    ],
    achievements: [
      "1M+ redirects per day capacity",
      "P99 latency under 10ms",
      "99.99% availability",
    ],
    category: "System Design",
    featured: false,
    github: "https://github.com",
  },
  {
    id: "open-source",
    title: "Kotlin Coroutines Extensions",
    description: "Open-source utility library for Android developers",
    longDescription:
      "An open-source library providing utility extensions for Kotlin Coroutines and Flow, simplifying common async patterns in Android development.",
    image: "/images/projects/opensource.jpg",
    tech: ["Kotlin", "Coroutines", "Flow", "Android", "GitHub Actions"],
    challenges: [
      "API design for ergonomic developer experience",
      "Backwards compatibility across Kotlin versions",
      "Comprehensive documentation and testing",
    ],
    achievements: [
      "500+ GitHub stars",
      "Used by 50+ projects",
      "Published on Maven Central",
    ],
    category: "Open Source",
    featured: false,
    github: "https://github.com",
  },
];

export const testimonials: Testimonial[] = [
  {
    id: "t1",
    name: "Priya Sharma",
    role: "Engineering Manager",
    company: "Zolve",
    avatar: "/images/avatars/avatar1.jpg",
    content:
      "Karan's technical depth is exceptional. They consistently deliver production-quality code and bring innovative solutions to complex architecture challenges. A true force multiplier on any team.",
    rating: 5,
  },
  {
    id: "t2",
    name: "Rahul Mehta",
    role: "Senior Product Manager",
    company: "TechCorp",
    avatar: "/images/avatars/avatar2.jpg",
    content:
      "Working with Karan is a delight. They translate complex technical concepts into clear product decisions, and their attention to performance and reliability is unmatched.",
    rating: 5,
  },
  {
    id: "t3",
    name: "Sarah Johnson",
    role: "CTO",
    company: "StartupXYZ",
    avatar: "/images/avatars/avatar3.jpg",
    content:
      "Karan single-handedly built our Android app from zero to production in 3 months. Their architectural decisions have held up as we scaled, which speaks volumes about their foresight.",
    rating: 5,
  },
];

export const blogPosts: BlogPost[] = [
  {
    id: "b1",
    title: "Building Scalable Android Apps with Clean Architecture",
    excerpt:
      "Deep dive into MVVM Clean Architecture in Android — separating concerns, testing strategies, and scaling your codebase.",
    image: "/images/blog/clean-arch.jpg",
    category: "Android",
    readTime: "8 min read",
    date: "Jan 2025",
    url: "#",
  },
  {
    id: "b2",
    title: "Kotlin Coroutines & Flow: Production Patterns",
    excerpt:
      "Advanced patterns for using Kotlin Coroutines and StateFlow in production Android apps — error handling, cancellation, and testing.",
    image: "/images/blog/kotlin.jpg",
    category: "Kotlin",
    readTime: "12 min read",
    date: "Dec 2024",
    url: "#",
  },
  {
    id: "b3",
    title: "Designing Microservices with Spring Boot & Kafka",
    excerpt:
      "How to design event-driven microservices with Spring Boot, Apache Kafka, and Redis for high throughput and reliability.",
    image: "/images/blog/microservices.jpg",
    category: "System Design",
    readTime: "15 min read",
    date: "Nov 2024",
    url: "#",
  },
  {
    id: "b4",
    title: "System Design: URL Shortener at Scale",
    excerpt:
      "Designing a URL shortener that handles millions of requests — consistent hashing, caching strategies, and database sharding.",
    image: "/images/blog/system-design.jpg",
    category: "System Design",
    readTime: "10 min read",
    date: "Oct 2024",
    url: "#",
  },
];

export const achievements: Achievement[] = [
  {
    id: "a1",
    title: "Google Associate Android Developer",
    description: "Certified by Google for Android development expertise",
    icon: "Award",
    category: "Certification",
    date: "2023",
  },
  {
    id: "a2",
    title: "AWS Certified Developer",
    description: "AWS Associate level certification for cloud development",
    icon: "Cloud",
    category: "Certification",
    date: "2022",
  },
  {
    id: "a3",
    title: "LeetCode Top 10%",
    description: "Solved 500+ problems, ranked in top 10% globally",
    icon: "Code2",
    category: "Coding",
    url: "https://leetcode.com",
  },
  {
    id: "a4",
    title: "GitHub 500+ Stars",
    description: "Open-source contributions with 500+ stars across repositories",
    icon: "Star",
    category: "Open Source",
    url: "https://github.com",
  },
  {
    id: "a5",
    title: "Hackathon Winner",
    description: "1st place at HackIndia 2022 — FinTech track",
    icon: "Trophy",
    category: "Award",
    date: "2022",
  },
  {
    id: "a6",
    title: "Technical Speaker",
    description: "Speaker at Droidcon India 2023 on Jetpack Compose",
    icon: "Mic",
    category: "Talk",
    date: "2023",
  },
];

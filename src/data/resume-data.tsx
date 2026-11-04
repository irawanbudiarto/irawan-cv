import { Ieraone } from "@/images/logos";
import PortfolioCover from "@/images/portfolio/01-cover.jpg";
import PortfolioIkj from "@/images/portfolio/02-ikj.jpg";
import PortfolioIkjLembaga from "@/images/portfolio/03-ikj-lembaga-prodi.jpg";
import PortfolioApps1 from "@/images/portfolio/04-aplikasi.jpg";
import PortfolioApps2 from "@/images/portfolio/05-aplikasi.jpg";
import { GitHubIcon, LinkedInIcon, XIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Irawan Budiarto",
  initials: "IB",
  location: "Jakarta, Indonesia",
  locationLink: "https://maps.app.goo.gl/YiRLdwRNRQtiiEvR8",
  about: "Hybrid Mobile App (React Native) & Frontend Web Developer",
  summary:
    "Software developer with over 6 years of experience building hybrid mobile apps with React Native, from development through App Store and Play Store release. Since 2024 I have also built frontend web applications with React and Next.js. I am interested in joining a team of talented developers to build high-quality mobile and web products.",
  avatarUrl: "https://avatars.githubusercontent.com/u/34003625?v=4",
  personalWebsiteUrl: "#",
  contact: {
    email: "irawanbudiarto96@gmail.com",
    tel: "+6287886791512",
    social: [
      {
        name: "GitHub",
        url: "https://github.com/irawanbudiarto",
        icon: GitHubIcon,
      },
      {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/irawan-budiarto-95463a132/",
        icon: LinkedInIcon,
      },
    ],
  },
  education: [
    {
      school: "Mercu Buana University",
      degree:
        "Bachelor's Degree in Computer Science, specializing in Information Systems",
      start: "2015",
      end: "2019",
    },
  ],
  work: [
    {
      company: "Rektorat Institut Kesenian Jakarta (IKJ)",
      link: "https://ikj.ac.id/",
      badges: ["Freelance"],
      title: "Frontend Web Developer",
      logo: Ieraone,
      start: "June 2026",
      end: null,
      description:
        "Develop the official website of the Rektorat of Institut Kesenian Jakarta (ikj.ac.id) as a freelance frontend developer. Tech: React, Next.js, TypeScript.",
    },
    {
      company: "PT. Bintang Data Prima Inovasi (HITZTAR)",
      link: "https://www.hitztar.com/",
      badges: ["Jakarta, Indonesia"],
      title: "Senior Mobile App Developer",
      logo: Ieraone,
      start: "July 2023",
      end: "June 2026",
      description:
        "Led end-to-end React Native development of Hitztar, a social networking platform connecting talents and entertainers, with real-time messaging, video streaming, and social features, released to the App Store and Play Store. From June 2025 to June 2026, built PoliceTube (policetube.com): the React Native mobile app, released to the App Store and Play Store, and the Next.js website. Tech: React Native, Next.js, TypeScript, Redux Toolkit, Firebase.",
    },
    {
      company: "PT. Kreasinet Indo Mandiri (KBL)",
      link: "#",
      badges: ["Jakarta, Indonesia"],
      title: "React Native Developer",
      logo: Ieraone,
      start: "January 2022",
      end: "June 2023",
      description:
        "Led development of KBL Performing Arts, an e-learning platform for performing arts. Built dual apps for students and instructors with live classes, scheduling, and progress tracking. Integrated payments and notifications. Tech: React Native, TypeScript, Redux, Video SDK.",
    },
    {
      company: "CUBE SOCIAL MEDIA",
      link: "#",
      badges: ["Jakarta, Indonesia"],
      title: "Freelance React Native Developer",
      logo: Ieraone,
      start: "January 2022",
      end: "January 2023",
      description:
        "Developed a social media platform featuring real-time feeds, user interactions, and multimedia sharing. Built reusable component library and Firebase integration for chat and notifications.",
    },
    {
      company: "PT. Rekayasa Aplikasi Digital",
      link: "#",
      badges: ["Jakarta, Indonesia"],
      title: "Mobile App Developer",
      logo: Ieraone,
      start: "April 2021",
      end: "December 2021",
      description:
        "Developed client-facing mobile apps including e-commerce and delivery platforms. Implemented order tracking, payment gateways, and driver management systems. Tech: React Native, Redux, RESTful API.",
    },
    {
      company: "PT. Digital Integrasi Asia",
      link: "https://www.moxa.id/",
      badges: ["Jakarta, Indonesia"],
      title: "Mobile App Developer",
      logo: Ieraone,
      start: "April 2020",
      end: "March 2021",
      description:
        "Built core fintech app features including secure authentication. Ensured compliance with banking security standards. Tech: React Native, Secure Storage, Biometric Auth.",
    },
  ],
  skills: [
    "React Native",
    "Hybrid Mobile App Development (iOS & Android)",
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript (ES6+)",
    "HTML5 & CSS3",
    "Redux & Redux Toolkit",
    "React Navigation",
    "RESTful API Integration",
    "GraphQL",
    "Firebase (Auth, Database, Storage, Analytics)",
    "State Management (Redux, Context API, Zustand)",
    "Native Modules & Bridges",
    "Push Notifications (FCM, APNs)",
    "Real-time Features (WebSocket, Socket.io)",
    "Third-party SDK Integration",
    "Payment Gateway Integration",
    "App Performance Optimization",
    "Debugging & Profiling Tools",
    "Unit Testing (Jest, React Native Testing Library)",
    "CI/CD (GitHub Actions, Bitrise)",
    "Git & Version Control (GitHub, GitLab, Bitbucket)",
    "App Store Deployment (iOS App Store, Google Play, Huawei AppGallery)",
    "UI/UX Implementation",
    "Responsive Design",
    "Agile/Scrum Methodologies",
    "Code Review & Mentoring",
  ],
  projects: [
    {
      title: "Hitztar",
      techStack: [
        "React Native",
        "TypeScript",
        "Redux Toolkit",
        "Video Streaming",
        "Real-time Chat",
      ],
      description:
        "Social networking platform connecting talents and entertainers with video streaming, real-time messaging, and social interactions.",
      logo: Ieraone,
      link: {
        label: "hitztar.com",
        href: "https://hitztar.com/",
      },
    },
    {
      title: "PoliceTube",
      techStack: ["React Native", "Next.js", "TypeScript", "Video Streaming"],
      description:
        "Video platform with a React Native mobile app released to the App Store and Play Store, plus a Next.js website (2025–2026).",
      logo: Ieraone,
      link: {
        label: "Google Play",
        href: "https://play.google.com/store/apps/details?id=com.policetube",
      },
    },
    {
      title: "IKJ Rektorat Website",
      techStack: ["React", "Next.js", "TypeScript"],
      description:
        "Official website of the Rektorat of Institut Kesenian Jakarta, built as a freelance frontend project.",
      logo: Ieraone,
      link: {
        label: "ikj.ac.id",
        href: "https://ikj.ac.id/",
      },
    },
    {
      title: "KBL Performing Arts",
      techStack: [
        "React Native",
        "TypeScript",
        "Video SDK",
        "Payment Integration",
      ],
      description:
        "E-learning platform for performing arts with video courses, live classes, scheduling, and progress tracking for students.",
      logo: Ieraone,
    },
    {
      title: "KBL Instructor",
      techStack: ["React Native", "TypeScript", "Video Streaming", "Analytics"],
      description:
        "Instructor app for managing courses, scheduling sessions, tracking student progress, and analyzing performance metrics.",
      logo: Ieraone,
    },
    {
      title: "CUBE Social Media App",
      techStack: [
        "React Native",
        "Firebase",
        "Real-time Database",
        "Push Notifications",
      ],
      description:
        "Social media platform with real-time feeds, messaging, and multimedia sharing using Firebase.",
      logo: Ieraone,
    },
    {
      title: "Sekolahdigi",
      techStack: [
        "React Native",
        "Video Player",
        "Quiz System",
        "Progress Tracking",
      ],
      description:
        "Digital education platform with video lessons, interactive quizzes, and progress tracking.",
      logo: Ieraone,
    },
    {
      title: "BantuBeli Marketplace",
      techStack: ["React Native", "Redux", "Payment Gateway", "Order Tracking"],
      description:
        "E-commerce marketplace with product catalog, shopping cart, order management, and real-time tracking.",
      logo: Ieraone,
    },
    {
      title: "BantuBeli Kasir",
      techStack: [
        "React Native",
        "Offline Storage",
        "Bluetooth Printer",
        "Sales Analytics",
      ],
      description:
        "Mobile cashier app for merchants with inventory management, transaction processing, Bluetooth receipt printing, and sales reports.",
      logo: Ieraone,
    },
    {
      title: "BantuBeli Driver",
      techStack: [
        "React Native",
        "Google Maps",
        "Real-time Tracking",
        "Background Location",
      ],
      description:
        "Delivery driver app with order management, GPS navigation, route optimization, and real-time tracking.",
      logo: Ieraone,
    },
    {
      title: "Food Dev",
      techStack: [
        "React Native",
        "Cart Management",
        "Order Tracking",
        "Payment Integration",
      ],
      description:
        "Food delivery app with menu browsing, cart management, order tracking, and payment options.",
      logo: Ieraone,
    },
    {
      title: "Moxa by Astra Financial",
      techStack: [
        "React Native",
        "Secure Storage",
        "Biometric Auth",
        "Encryption",
      ],
      description:
        "Fintech app providing digital loans, investments, and payments with bank-grade security and biometric authentication.",
      logo: Ieraone,
      link: {
        label: "moxa.id",
        href: "https://www.moxa.id/",
      },
    },
  ],
  portfolio: [
    {
      title: "Portfolio Overview",
      caption: "Websites, mobile apps, and custom software",
      image: PortfolioCover,
    },
    {
      title: "Institut Kesenian Jakarta",
      caption: "Campus website, Admin Panel / CMS, LPM IKJ",
      image: PortfolioIkj,
    },
    {
      title: "IKJ Institutions & Study Programs",
      caption: "LPI IKJ, S1 Film & Television, D3 Film & TV Production",
      image: PortfolioIkjLembaga,
    },
    {
      title: "Apps & Platforms",
      caption: "Hitztar, Moxa, Foodev",
      image: PortfolioApps1,
    },
    {
      title: "Apps & Platforms",
      caption: "GooHalal, KBL Performing Arts, Cube",
      image: PortfolioApps2,
    },
  ],
} as const;

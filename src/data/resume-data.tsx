import { Ieraone } from "@/images/logos";
import PortfolioCover from "@/images/portfolio/01-cover.jpg";
import PortfolioIkj from "@/images/portfolio/02-ikj.jpg";
import PortfolioIkjLembaga from "@/images/portfolio/03-ikj-lembaga-prodi.jpg";
import PortfolioApps1 from "@/images/portfolio/04-aplikasi.jpg";
import PortfolioApps2 from "@/images/portfolio/05-aplikasi.jpg";
import { GitHubIcon, LinkedInIcon } from "@/components/icons";

export const RESUME_DATA = {
  name: "Irawan Budiarto",
  initials: "IB",
  location: "Jakarta, Indonesia",
  locationLink: "https://maps.app.goo.gl/YiRLdwRNRQtiiEvR8",
  about: "Senior React Native Developer",
  headline: "Senior React Native Developer | React & Next.js Frontend",
  relocation: "Open to relocation",
  summary:
    "Senior React Native Developer with 6+ years of experience building, maintaining and releasing production React Native apps for iOS and Android since 2020, keeping up with the platform through the New Architecture. Strong in TypeScript, JavaScript, React hooks and component design, Redux Toolkit and Context API, React Navigation and deep linking, REST API and third-party SDK integration, runtime permissions, native modules, performance optimization, testing and App Store / Google Play releases. Also builds web frontends with React and Next.js. Experienced in agile, cross-functional teams working with product owners, designers, backend engineers and QA.",
  avatarUrl: "https://avatars.githubusercontent.com/u/34003625?v=4",
  personalWebsiteUrl: "https://irawan-cv.vercel.app",
  contact: {
    email: "irawanbudiarto96@gmail.com",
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
      school: "Mercu Buana University, Jakarta",
      degree: "Bachelor of Computer Science (Information Systems)",
      start: "2015",
      end: "2019",
    },
  ],
  languages: [
    { name: "Indonesian", level: "Native" },
    {
      name: "English",
      level: "Working proficiency, used daily for technical work",
    },
  ],
  work: [
    {
      company: "Rektorat, Institut Kesenian Jakarta (IKJ)",
      link: "https://ikj.ac.id/",
      badges: [],
      title: "Freelance Frontend Web Developer",
      logo: Ieraone,
      start: "Jun 2026",
      end: null,
      description:
        "Build the official Rektorat website (ikj.ac.id) with React, Next.js and TypeScript.",
      highlights: [
        "Build the official Rektorat website (ikj.ac.id) with React, Next.js and TypeScript, turning designs into responsive, accessible pages and reusable components.",
      ],
    },
    {
      company: "PT. Bintang Data Prima Inovasi (HITZTAR)",
      link: "https://www.hitztar.com/",
      badges: ["Jakarta"],
      title: "Senior Mobile App Developer",
      logo: Ieraone,
      start: "Jul 2023",
      end: "Jun 2026",
      description:
        "Led React Native development of Hitztar and built PoliceTube (React Native app and Next.js website).",
      highlights: [
        "Led React Native development of Hitztar, a social and talent platform with messaging, video streaming and social features, released on Google Play and the App Store.",
        "Built PoliceTube end to end (Jun 2025 - Jun 2026): a React Native app and a companion Next.js website.",
        "Integrated video and streaming SDKs, push notifications and real-time messaging over WebSocket.",
        "Profiled and fixed performance issues across many Android devices and OS versions.",
        "Supported builds and store releases; reviewed code and mentored developers on the mobile team.",
      ],
    },
    {
      company: "PT. Kreasinet Indo Mandiri (KBL)",
      link: "",
      badges: ["Jakarta"],
      title: "React Native Developer",
      logo: Ieraone,
      start: "Jan 2022",
      end: "Jun 2023",
      description:
        "Led development of KBL Performing Arts, an e-learning platform with student and instructor apps.",
      highlights: [
        "Led development of KBL Performing Arts, an e-learning platform with separate student and instructor apps.",
        "Shipped live classes (Video SDK), scheduling, in-app payments and notifications with React Native, TypeScript and Redux.",
      ],
    },
    {
      company: "CUBE Social Media",
      link: "",
      badges: [],
      title: "Freelance React Native Developer",
      logo: Ieraone,
      start: "Jan 2022",
      end: "Jan 2023",
      description:
        "Built a social feed app with Firebase chat and push notifications.",
      highlights: [
        "Built a social feed app with Firebase chat and push notifications.",
      ],
    },
    {
      company: "PT. Rekayasa Aplikasi Digital",
      link: "",
      badges: ["Jakarta"],
      title: "Mobile App Developer",
      logo: Ieraone,
      start: "Apr 2021",
      end: "Dec 2021",
      description:
        "Built e-commerce and delivery apps (BantuBeli marketplace, cashier and driver apps).",
      highlights: [
        "Built e-commerce and delivery apps (BantuBeli marketplace, cashier and driver apps) with order tracking, driver management, location and payment gateway integration, using React Native, Redux and REST APIs.",
      ],
    },
    {
      company: "PT. Digital Integrasi Asia",
      link: "https://www.moxa.id/",
      badges: ["Jakarta"],
      title: "Mobile App Developer",
      logo: Ieraone,
      start: "Apr 2020",
      end: "Mar 2021",
      description:
        "Built Moxa, a fintech app for Astra Financial, with secure authentication and biometric login.",
      highlights: [
        "Built Moxa, a fintech app for Astra Financial, with secure authentication, biometric login and secure storage to meet banking security requirements.",
      ],
    },
  ],
  skillGroups: [
    {
      category: "Mobile",
      items: [
        "React Native (iOS, Android)",
        "React Native New Architecture (Fabric, TurboModules)",
        "TypeScript",
        "JavaScript (ES6+)",
        "React hooks",
        "Context API",
        "React Navigation (nested navigators, deep linking)",
        "iOS and Android platform differences and runtime permissions (camera, location, notifications)",
        "Native modules and bridges",
        "Expo (prior projects)",
        "Android Studio",
        "Xcode",
      ],
    },
    {
      category: "State management and data",
      items: [
        "Redux",
        "Redux Toolkit",
        "Zustand",
        "Context API",
        "REST APIs",
        "GraphQL",
        "WebSocket / Socket.io",
        "async/await",
        "Firebase",
      ],
    },
    {
      category: "Integrations",
      items: [
        "Authentication",
        "Biometric login",
        "Secure storage",
        "Push notifications (FCM, APNs)",
        "Camera and video",
        "Video streaming SDKs",
        "Payment gateway SDKs",
        "Location tracking",
        "Firebase Analytics",
      ],
    },
    {
      category: "Quality and performance",
      items: [
        "Jest",
        "React Native Testing Library",
        "Debugging and crash investigation",
        "Performance profiling (rendering, memory, startup)",
      ],
    },
    {
      category: "Build and release",
      items: [
        "Gradle",
        "CocoaPods",
        "Native project configuration",
        "GitHub Actions",
        "Bitrise",
        "App signing",
        "Google Play",
        "App Store",
        "Huawei AppGallery",
      ],
    },
    {
      category: "Web",
      items: [
        "React",
        "Next.js",
        "HTML5",
        "CSS3",
        "Responsive UI from Figma designs",
      ],
    },
    {
      category: "Tools and process",
      items: [
        "Git (GitHub, GitLab, Bitbucket)",
        "Agile / Scrum",
        "Estimation",
        "Code review",
        "Mentoring",
      ],
    },
  ],
  highlights: [
    { value: "6+ years", label: "Building production React Native apps" },
    { value: "10+ apps", label: "Fintech, e-commerce, e-learning, media" },
    { value: "iOS, Android, Web", label: "App Store, Google Play, Next.js" },
  ],
  projects: [
    {
      title: "Hitztar",
      category: "Social and talent platform",
      role: "Lead React Native Developer",
      company: "HITZTAR",
      period: "2023 - 2026",
      platforms: ["iOS", "Android"],
      featured: true,
      description:
        "Social platform that connects talents and entertainers, with messaging, video streaming and social features.",
      highlights: [
        "Led React Native development from app structure to store release.",
        "Integrated video streaming SDKs, push notifications and real-time chat over WebSocket.",
        "Profiled and fixed performance issues across many Android devices and OS versions.",
      ],
      techStack: ["React Native", "TypeScript", "Redux Toolkit", "WebSocket", "Firebase"],
      links: [{ label: "hitztar.com", href: "https://hitztar.com/" }],
    },
    {
      title: "PoliceTube",
      category: "Video platform, mobile app and website",
      role: "React Native and Next.js Developer",
      company: "HITZTAR",
      period: "2025 - 2026",
      platforms: ["iOS", "Android", "Web"],
      featured: true,
      description:
        "Video platform with a mobile app released on the App Store and Google Play and a companion website.",
      highlights: [
        "Built the React Native app and the Next.js website end to end.",
        "Released the mobile app on the App Store and Google Play.",
      ],
      techStack: ["React Native", "Next.js", "TypeScript", "Video Streaming"],
      links: [
        { label: "policetube.com", href: "https://policetube.com/" },
        {
          label: "Google Play",
          href: "https://play.google.com/store/apps/details?id=com.policetube",
        },
      ],
    },
    {
      title: "Institut Kesenian Jakarta",
      category: "University website",
      role: "Freelance Frontend Web Developer",
      company: "Rektorat IKJ",
      period: "2026 - Present",
      platforms: ["Web"],
      featured: true,
      description:
        "Official website of the Rektorat of Institut Kesenian Jakarta, plus sites for its institutions and study programs.",
      highlights: [
        "Turn designs into responsive, accessible pages and reusable components.",
        "Work covers the campus website, admin panel / CMS, and sites for LPM, LPI and the Film and Television programs.",
      ],
      techStack: ["Next.js", "React", "TypeScript"],
      links: [{ label: "ikj.ac.id", href: "https://ikj.ac.id/" }],
    },
    {
      title: "KBL Performing Arts",
      category: "E-learning",
      role: "Lead React Native Developer",
      company: "KBL",
      period: "2022 - 2023",
      platforms: ["iOS", "Android"],
      featured: false,
      description:
        "Student and instructor apps for performing arts classes, with live classes, scheduling, payments and progress tracking.",
      highlights: [],
      techStack: ["React Native", "TypeScript", "Redux", "Video SDK"],
      links: [],
    },
    {
      title: "BantuBeli",
      category: "E-commerce and delivery",
      role: "Mobile App Developer",
      company: "Rekayasa Aplikasi Digital",
      period: "2021",
      platforms: ["Android", "iOS"],
      featured: false,
      description:
        "Three apps: marketplace, merchant cashier with Bluetooth receipt printing, and driver app with live order tracking.",
      highlights: [],
      techStack: ["React Native", "Redux", "REST", "Google Maps"],
      links: [],
    },
    {
      title: "Moxa by Astra Financial",
      category: "Fintech",
      role: "Mobile App Developer",
      company: "Digital Integrasi Asia",
      period: "2020 - 2021",
      platforms: ["iOS", "Android"],
      featured: false,
      description:
        "Financial app with secure authentication, biometric login and secure storage built to banking security requirements.",
      highlights: [],
      techStack: ["React Native", "Biometric Auth", "Secure Storage"],
      links: [{ label: "moxa.id", href: "https://www.moxa.id/" }],
    },
  ],
  otherApps: [
    "CUBE social media",
    "KBL Instructor",
    "Sekolahdigi",
    "Food Dev",
    "GooHalal",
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

export const ALL_SKILLS = RESUME_DATA.skillGroups.flatMap((group) => group.items);

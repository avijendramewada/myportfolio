import { FaGithub, FaLinkedinIn, FaWhatsapp } from "react-icons/fa";
import profileImage from "./assets/vijendra1.jpeg";
import profileImage2 from "./assets/vijendra2.jpeg";
import { HiOutlineMail } from "react-icons/hi";
import { Code, Globe, Palette, Smartphone } from "lucide-react";
import girmiti from "./assets/Girmiti.png";
import terrapay from "./assets/terrapay.png";
import roadAlertsystem from "./assets/roadAlertsystem.png";
import organics from "./assets/organics.png";
import Evitar from "./assets/evitar.jpeg";
import Zenfluence from "./assets/zenfluence.jpeg";

const timelineItems = [
  {
    title: "Full Stack Developer (MERN)",
    subtitle: "Girmiti Software pvt ltd Bangalore",
    year: "2023 - present",
  },
  {
    title: "React Native Developer",
    subtitle: "Girmiti Software pvt ltd Bangalore",
    year: "2022 - 2023",
  },
  {
    title: "Training",
    subtitle: "Girmiti Software pvt ltd Bangalore",
    year: "2021 - 5 Months",
  },
];

const educationItems = [
  {
    title: "Bachelor of Science in Information Technology",
    subtitle: "Shree Swaminarayan College of Computer Science",
    year: "2020 - 2023",
  },
  {
    title: "Higher Secondary Education",
    subtitle: "Shree Ekta High School",
    year: "2018 - 2020",
  },
];

const testimonials = [
  {
    name: "Liana Marie",
    role: "Lead Designer Meta",
    image: "/liana.jpg", // replace with actual image
    text: "Financial planners help people gain knowledge about how to invest and save their money. Every plan helps people truly understand financial clarity.",
  },
  {
    name: "Zonathon Doe",
    role: "CEO & Founder X",
    image: "/zonathon.jpg",
    text: "Great to work with Vijendra. He delivered a high-quality mobile app with smooth performance and amazing UI. Definitely recommend him!",
  },
  {
    name: "Zonathon Doe",
    role: "CEO & Founder X",
    image: "/zonathon.jpg",
    text: "Great to work with Vijendra. He delivered a high-quality mobile app with smooth performance and amazing UI. Definitely recommend him!",
  },
  {
    name: "Zonathon Doe",
    role: "CEO & Founder X",
    image: "/zonathon.jpg",
    text: "Great to work with Vijendra. He delivered a high-quality mobile app with smooth performance and amazing UI. Definitely recommend him!",
  },
];

const mockData = {
  personal: {
    name: "Vijendra Mewada",
    title: "Full Stack Developer (MERN) · React Native Developer",
    tagline: "Building robust web and mobile apps",
    description:
      "4+ years of experience building high‑quality web and mobile applications using React.js, Node.js, and React Native. I deliver scalable, performant solutions with clean UI, responsive design, secure auth, API integrations, and solid testing. Experienced across Banking, Payments, and Healthcare domains with a focus on usability and reliability.",
    location: "Bnagalore, India",
    email: "avijendramewada@gmail.com",
    profileImage: profileImage,
    profileImage2: profileImage2,
    availability: "Open to Work",
  },

  skills: [
    { name: "React.js", level: 90, icon: Code },
    { name: "React Native", level: 88, icon: Smartphone },
    { name: "Node.js", level: 85, icon: Globe },
    { name: "HTML/CSS/JS", level: 85, icon: Palette },
  ],

  experience: [
    {
      title: "Full Stack Developer (MERN)",
      company: "Zenfluence.ai",
      period: "",
      description:
        "Built responsive React.js UI, secure auth, REST APIs, and integrated Redis/Cloudflare/OpenAI; improved accessibility to expert advice with AI features.",
    },
    {
      title: "Full Stack Developer (MERN)",
      company: "Evitar.ai",
      period: "",
      description:
        "Developed agent creation UI + APIs, RAG with Redis vector search, safety guardrails, memory services, URL scraping, and large‑dataset chunking/retrieval.",
    },
    {
      title: "Front‑end Developer",
      company: "Girmiti Invitation Portal",
      period: "",
      description:
        "Built internal event/invitation platform with real‑time RSVP tracking, dashboards, JWT auth, notifications, and reusable responsive UI components.",
    },
    {
      title: "Front‑end Developer (React Native)",
      company: "Terrapay Digital Issuance",
      period: "",
      description:
        "Delivered cross‑platform app with EMV QR, NFC, mobile wallet integrations, and loyalty workflows; focused on performance and consistent UX.",
    },
  ],

  projects: [
    {
      id: 1,
      title: "Zenfluence.ai",
      category: "Full Stack (MERN)",
      description:
        "Platform that connects expert‑creators with users; built responsive React UI, secure auth, REST APIs; integrated Redis, Cloudflare, and OpenAI for AI‑assisted experiences.",
      image: Zenfluence,
      tags: ["React.js", "Node.js", "MongoDB", "Redis", "OpenAI"],
      link: "#",
    },
    {
      id: 2,
      title: "Evitar.ai",
      category: "Full Stack (MERN)",
      description:
        "AI agent platform with agent creation UI/APIs, RAG using Redis vector search, safety guardrails, memory, URL scraping, and large‑dataset storage/retrieval.",
      image: Evitar,
      tags: ["React.js", "Node.js", "Redis", "RAG", "Vector Search"],
      link: "#",
    },
    {
      id: 3,
      title: "Girmiti Invitation Portal",
      category: "Frontend",
      description:
        "Corporate event/invitation management with email/SMS sends, real‑time RSVP tracking, dashboards with filters, JWT auth, notifications, and data export.",
      image: girmiti,
      tags: ["React.js", "JWT", "MongoDB"],
      link: "#",
    },
    {
      id: 4,
      title: "Terrapay Digital Issuance",
      category: "React Native",
      description:
        "Cross‑platform payments app supporting EMV QR and NFC, mobile wallet transactions, and loyalty workflows; focused on speed, security, and UX consistency.",
      image: terrapay,
      tags: ["React Native", "EMV QR", "NFC"],
      link: "#",
    },
  ],

  testimonials: [
    {
      name: "Rohan Malhotra",
      role: "Co‑Founder / CTO",
      company: "FitBuddy ‑ Fitness Tracker",
      image:
        "https://images.squarespace-cdn.com/content/v1/5ec689480cc22c2d441e152f/4abb45fb-e456-4079-8076-b40ac0a89dfc/nlalor-photography-2021-06-17-Jason-Cholewa-Headshot-Web-Sized-1.jpg",
      content:
        "Vijendra turned our half‑baked Figma into a polished React‑Native app in just six weeks. \
  He owned the entire pipeline — pixel‑perfect UI, smooth animations, and Firebase integration. \
  App launch day, we hit #4 on Product Hunt and onboarded 5 k+ users with zero crashes.",
      rating: 5,
    },
    {
      name: "Priya Nair",
      role: "Operations Lead",
      company: "SafeRoads Logistics",
      image: "https://i.pravatar.cc/150?img=32",
      content:
        "The RoadAlertSystem app reduced incident‑response calls by 40 %. Drivers love the one‑tap report flow and real‑time map updates; we love the rock‑solid Redux + Firebase backend.",
      rating: 4,
    },
    {
      name: "Vincent de Vries",
      role: "CFO",
      company: "Kontinu Consultancy BV",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZAhd8vymCIJjDMRxule0X2R85l5aXjrd6TA&s",
      content:
        "Ons Gemak transformed invoice processing for our top clients. Upload‑to‑data in seconds, multi‑language UI, zero downtime — easily the smartest financial tool we’ve rolled out.",
      rating: 5,
    },
    {
      name: "Emily Carter",
      role: "Service Manager",
      company: "RapidAuto Garage",
      image:
        "https://images.squarespace-cdn.com/content/v1/5e335c197ce81d501c607a07/93eb3cef-79e1-486c-98d6-fba910e48358/professional-headshot-tips-for-men",
      content:
        "Kwik Booking streamlined our MOT & car‑wash slots. Customers book in two taps, vendors manage queues, and the admin dashboard keeps everything transparent.",
      rating: 3,
    },
  ],
};

const socialLinks = [
  {
    icon: <FaGithub size={24} />,
    href: "https://github.com/avijendramewada",
    label: "GitHub",
    hoverColor: "hover:text-[#6e5494]", // GitHub black
  },
  {
    icon: <FaLinkedinIn size={24} />,
    href: "https://www.linkedin.com/in/vijendra-mewada-2ba601189/",
    label: "LinkedIn",
    hoverColor: "hover:text-[#0A66C2]", // LinkedIn blue
  },
  {
    icon: <HiOutlineMail size={24} />,
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=avijendramewada@gmail.com",
    label: "Email",
    hoverColor: "hover:text-[#EA4335]", // Gmail red
  },
  {
    icon: <FaWhatsapp size={24} />,
    href: "https://wa.me/8517999564",
    label: "WhatsApp",
    hoverColor: "hover:text-[#25D366]", // WhatsApp green
  },
];

const services = [
  {
    icon: Smartphone,
    title: "Mobile Design",
    description:
      "Designing mobile-first experiences that work seamlessly across all devices and platforms.",
    features: [
      "iOS & Android",
      "React Native",
      "App Store Guidelines",
      "Performance Optimization",
    ],
  },
  {
    icon: Code,
    title: "Web Development",
    description:
      "Building responsive, fast, and modern web applications using cutting-edge technologies.",
    features: [
      "React & Next.js",
      "Tailwind CSS",
      "Database Design",
      "API Development",
    ],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Creating intuitive and beautiful user interfaces that provide exceptional user experiences.",
    features: ["User Research", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    icon: Globe,
    title: "Frontend Development",
    description:
      "Transforming designs into interactive, high-performance web applications with a focus on user experience.",
    features: [
      "HTML, CSS, JavaScript",
      "Responsive Design",
      "Cross-Browser Compatibility",
      "Performance Optimization",
    ],
  },
];

export {
  timelineItems,
  educationItems,
  testimonials,
  mockData,
  socialLinks,
  services,
};

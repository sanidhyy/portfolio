import React from "react";
import { FaBriefcase } from "react-icons/fa";
import { SiNextdotjs } from "react-icons/si";

import carhubImg from "@/public/carhub.png";
import companionAiImg from "@/public/companion-ai.png";
import lingoImg from "@/public/lingo.png";

// Navigation links
export const LINKS = [
  {
    name: "Home",
    hash: "#home",
  },
  {
    name: "About",
    hash: "#about",
  },
  {
    name: "Projects",
    hash: "#projects",
  },
  {
    name: "Skills",
    hash: "#skills",
  },
  {
    name: "Experience",
    hash: "#experience",
  },
  {
    name: "Contact",
    hash: "#contact",
  },
] as const;

// External links
export const EXTRA_LINKS = {
  linkedin: "https://www.linkedin.com/in/sanidhyy",
  github: "https://github.com/sanidhyy",
  resume: "/resume.pdf",
  source_code: "https://github.com/sanidhyy/portfolio",
  email: "sanidhyyy@gmail.com",
} as const;

// Data for work experience
export const EXPERIENCES_DATA = [
  {
    title: "JollySano",
    role: "Full-Stack Developer",
    description:
      "Worked on JollySano, an innovative platform designed to improve public awareness of diseases and their impact.",
    icon: React.createElement(FaBriefcase),
    date: "March 2024",
  },
  {
    title: "Jaro Dev Studio",
    role: "Full-Stack Developer",
    description:
      "As a core member of the engineering team at Jaro.dev, I build and scale web applications for a diverse range of clients using Next.js.",
    icon: React.createElement(SiNextdotjs),
    date: "December 2024",
  },
  {
    title: "RewardBase",
    role: "Lead Software Engineer",
    description:
      "Leading the development of RewardBase, a SaaS platform that drives user engagement and retention through customizable reward programs.",
    icon: React.createElement(FaBriefcase),
    date: "February 2026",
  },
] as const;

// Data for projects
export const PROJECTS_DATA = [
  {
    title: "CarHub",
    description:
      "A web app that is built using Next.js and enables users to quickly search and obtain information about cars.",
    tags: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Headless UI"],
    imageUrl: carhubImg,
    projectUrl: "https://carhb.netlify.app",
  },
  {
    title: "Companion AI",
    description:
      "AI-powered companions for authentic, personalized and engaging conversations.",
    tags: [
      "Next.js",
      "TypeScript",
      "OpenAI",
      "LangChain",
      "Pinecone",
      "Prisma",
    ],
    imageUrl: companionAiImg,
    projectUrl: "https://aicompanion.netlify.app",
  },
  {
    title: "Lingo",
    description:
      "An interactive language-learning platform with gamified lessons and progress tracking.",
    tags: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Drizzle ORM",
      "Clerk",
      "Stripe",
    ],
    imageUrl: lingoImg,
    projectUrl: "https://lingo-clone.vercel.app",
  },
] as const;

// Data for skills
export const SKILLS_DATA = [
  "HTML",
  "CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "React Native",
  "Tailwind CSS",
  "Shadcn UI",
  "Framer Motion",
  "Three.js",
  "Node.js",
  "Express.js",
  "Hono",
  "tRPC",
  "TanStack Query",
  "Zustand",
  "Redux",
  "Zod",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Prisma",
  "Drizzle ORM",
  "Convex",
  "Supabase",
  "Clerk",
  "Better Auth",
  "Stripe",
  "OpenAI API",
  "Python",
  "Git",
  "Linux",
] as const;

// Owner name
export const OWNER_NAME = "Sanidhya Kumar Verma";

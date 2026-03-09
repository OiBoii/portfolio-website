import { Lightbulb, Briefcase, Users, Target } from "lucide-react";

export const aboutData = [
  { 
    title: "Proof of Concept", 
    desc: "Building concrete artifacts that turn unclear ideas into working software.", 
    icon: Lightbulb
  },
  { 
    title: "UX & Engineering", 
    desc: "Operating at the intersection of design and code.", 
    icon: Briefcase
  },
  { 
    title: "Customer Enablement", 
    desc: "Working directly with customers to translate requirements into applications.", 
    icon: Users
  },
  { 
    title: "AI & Dashboards", 
    desc: "Designing and building production dashboards and AI workflows.", 
    icon: Target
  }
];

export const experienceData = [
  { 
    company: "Artemis", 
    role: "Product Solutions Engineer", 
    date: "Nov 2023 - Present", 
    desc: "Designed and built a production customer-facing admin dashboard (React). Rapidly prototyped workflows, owned end-to-end UX in Figma, and built AI-assisted workflows using OpenAI API."
  },
  { 
    company: "Artemis", 
    role: "Hardware Engineer", 
    date: "Sep 2023 - Feb 2024", 
    desc: "Prototyped internal research tooling and data collection setups to validate feasibility of sensing-based workflows before committing to ML pipelines."
  },
  { 
    company: "Tactive", 
    role: "Product & Research Lead", 
    date: "Jun 2021 - Sep 2025", 
    desc: "Built and pitched functional POCs securing $100K from Cornell Tech. Designed end-to-end prototypes for athletes."
  },
  { 
    company: "Cornell Tech", 
    role: "Teaching Assistant", 
    date: "Feb 2021 - Jun 2021", 
    desc: "ECE M.Eng Student & Teaching Assistant."
  }
];

export const portfolioData = [
  { 
    title: "Enterprise Dashboard POC", 
    cat: "B2B SaaS", 
    desc: "A functional proof of concept transforming complex compliance paperwork.", 
    locked: true 
  },
  { 
    title: "Athlete Fatigue Analytics", 
    cat: "HealthTech", 
    desc: "End-to-end prototype combining custom hardware, firmware, and mobile app.", 
    locked: true 
  },
  { 
    title: "Interactive Workflows", 
    cat: "UX Engineering", 
    desc: "A collection of interactive micro-interactions and story maps.", 
    locked: false 
  }
];

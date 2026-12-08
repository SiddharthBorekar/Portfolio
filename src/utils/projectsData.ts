export interface Project {
  id: number;
  title: string;
  year: string;
  role: string;
  description: string;
  tech: string[];
  num: string; // e.g. "01"
  accent: string; // HEX accent color
  link?: string;
  github?: string;
  demo?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    num: "01",
    title: "Flomatic",
    year: "2025",
    role: "AI Workflow Platform",
    description:
      "An AI-powered workflow automation platform that allows users to upload customer data, configure prompts, and automate personalized email generation with visual node pipelines.",
    tech: [
      "Next.js",
      "React",
      "Spring Boot",
      "Spring AI",
      "SQL",
      "React Flow",
      "Recharts",
      "Shadcn UI",
    ],
    accent: "#ffd93d",
    github: "https://github.com/SiddharthBorekar/flomatic",
    link: "https://github.com/SiddharthBorekar/flomatic#live-demo",
  },
  {
    id: 2,
    num: "02",
    title: "Library Management",
    year: "2025",
    role: "Full-Stack Enterprise App",
    description:
      "A web-based library management application designed to manage books, patron records, borrowing transactions, and library-related operations with high reliability.",
    tech: ["Java", "Spring Boot", "Next.js", "MySQL", "REST APIs"],
    accent: "#a8e6cf",
    github: "https://github.com/SiddharthBorekar/library-management-system",
    link: "https://github.com/SiddharthBorekar/library-management-system#live-demo",
  },
  {
    id: 3,
    num: "03",
    title: "Course Registration",
    year: "2024",
    role: "Java Web Application",
    description:
      "A Java-based web application for managing student course registration, departmental curricula, enrollment quotas, and related academic records.",
    tech: ["Java", "JSP", "Servlets", "JDBC", "MySQL", "JSTL"],
    accent: "#66dff4",
    github: "https://github.com/SiddharthBorekar/course-registration-system",
    link: "https://github.com/SiddharthBorekar/course-registration-system#live-demo",
  },
];

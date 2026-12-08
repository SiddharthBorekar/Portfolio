import Link from "next/link";
import { DiReact } from "react-icons/di";
import { FaGithub, FaLinkedin, FaJava } from "react-icons/fa";
import { RiNextjsLine, RiTailwindCssFill } from "react-icons/ri";
import { SiLeetcode, SiSpringboot, SiMysql } from "react-icons/si";
import { IoCloudCircleSharp } from "react-icons/io5";
import { MapPin } from "lucide-react";
import AnimatedHeroImage from "./AnimatedHeroImage";

interface SkillList {
  id: string;
  title: string;
  icon: React.ReactNode;
}

const HeroSection = () => {
  const skills: SkillList[] = [
    {
      id: "1",
      title: "Java",
      icon: <FaJava size={20} className="text-[#f89820]" />,
    },
    {
      id: "2",
      title: "Spring Boot",
      icon: <SiSpringboot size={20} className="text-[#6db33f]" />,
    },
    {
      id: "3",
      title: "REST APIs",
      icon: <IoCloudCircleSharp size={20} className="text-[#0284c7]" />,
    },
    {
      id: "4",
      title: "SQL / MySQL",
      icon: <SiMysql size={20} className="text-[#00758f]" />,
    },
    {
      id: "5",
      title: "React.js",
      icon: <DiReact size={22} className="text-[#61dafb]" />,
    },
    {
      id: "6",
      title: "Next.js",
      icon: <RiNextjsLine size={20} />,
    },
    {
      id: "7",
      title: "Tailwind CSS",
      icon: <RiTailwindCssFill size={20} className="text-[#38bdf8]" />,
    },
  ];

  return (
    <section className="w-full px-5 pb-8 pt-4 text-black dark:text-white font-space-grotesk sm:px-8 sm:pt-6 md:px-10 md:pb-10">
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
        <div className="space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2 rounded-lg border-2 border-black dark:border-[#a8e6cf] bg-[#ffd93d] px-3 py-1 text-sm font-black text-black">
              <span>Hi there! 👋</span>
            </div>
            <div className="inline-flex items-center gap-1.5 rounded-lg border-2 border-black dark:border-[#a8e6cf] bg-white dark:bg-stone-800 px-3 py-1 text-xs font-bold text-black dark:text-white">
              <MapPin size={14} className="text-red-500" />
              <span>Pune, Maharashtra, India</span>
            </div>
          </div>

          <div>
            <h1 className="text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl text-black dark:text-white">
              I&apos;m Siddharth Borekar.
            </h1>
            <p className="mt-2 text-lg sm:text-xl font-bold text-[#0284c7] dark:text-[#67d6ea]">
              Java Full Stack Developer
            </p>
          </div>

          <p className="max-w-xl text-base leading-7 text-black/80 dark:text-white/80 sm:text-lg">
            A passionate Java Full Stack Developer with a strong focus on backend
            development and building scalable, enterprise-grade applications.
            Skilled in Java, Spring Boot, REST APIs, SQL, and modern frontend
            frameworks like React.js and Next.js.
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="cta-overlay-shell">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <Link
                href="https://github.com/SiddharthBorekar"
                target="_blank"
                rel="noreferrer"
                className="nav-cta cta-overlay-front flex h-10 w-10 items-center justify-center rounded-md border-3 border-black dark:border-[#a8e6cf] bg-white dark:bg-stone-800 sm:h-11 sm:w-11"
                aria-label="GitHub Profile"
              >
                <FaGithub size={18} />
              </Link>
            </div>
            <div className="cta-overlay-shell">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <Link
                href="https://linkedin.com/in/siddharth-borekar/"
                target="_blank"
                rel="noreferrer"
                className="nav-cta cta-overlay-front flex h-10 w-10 items-center justify-center rounded-md border-3 border-black dark:border-[#a8e6cf] bg-white dark:bg-stone-800 sm:h-11 sm:w-11"
                aria-label="LinkedIn Profile"
              >
                <FaLinkedin size={18} />
              </Link>
            </div>
            <div className="cta-overlay-shell">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <Link
                href="https://leetcode.com/u/Siddharthborekar11/"
                target="_blank"
                rel="noreferrer"
                className="nav-cta cta-overlay-front flex h-10 w-10 items-center justify-center rounded-md border-3 border-black dark:border-[#a8e6cf] bg-white dark:bg-stone-800 sm:h-11 sm:w-11"
                aria-label="LeetCode Profile"
              >
                <SiLeetcode size={18} />
              </Link>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <Link
              target="_blank"
              href="/resume.pdf"
              className="cta-overlay-shell"
            >
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <button className="nav-cta cta-overlay-front cursor-pointer rounded-lg border-3 border-black dark:border-[#a8e6cf] bg-[#67d6ea] px-6 py-3 text-sm font-black text-black sm:px-8 sm:py-4 sm:text-base">
                View Resume
              </button>
            </Link>
          </div>
        </div>

        <AnimatedHeroImage />
      </div>

      <div className="flex w-full items-center justify-center pt-4 sm:pt-6">
        <div className="flex flex-wrap items-center justify-center gap-3 pt-8 sm:gap-4 sm:pt-10 md:gap-6 md:pt-14">
          {skills.map((skill) => (
            <div key={skill.id} className="cta-overlay-shell">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black bg-black dark:bg-[#a8e6cf]" />
              <div className="nav-cta cta-overlay-front flex cursor-pointer gap-2 rounded-lg border-2 border-black dark:border-[#a8e6cf] bg-white dark:bg-stone-800 px-4 py-2.5 text-sm font-semibold hover:bg-[#ffd93d] dark:hover:bg-[#ffd93d] dark:hover:text-black sm:px-6 sm:py-3 sm:text-base">
                {skill.icon} {skill.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

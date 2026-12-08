import { skillsSection } from "@/utils/skillSet";
import {
  FaJava,
  FaGitAlt,
  FaGithub,
  FaHtml5,
  FaCss3Alt,
  FaReact,
  FaServer,
  FaTasks,
  FaLayerGroup,
  FaShieldAlt,
  FaDatabase,
  FaFileCode,
} from "react-icons/fa";
import {
  SiSpringboot,
  SiSpring,
  SiHibernate,
  SiPostman,
  SiIntellijidea,
  SiEclipseide,
  SiMysql,
} from "react-icons/si";
import { RiNextjsFill, RiTailwindCssFill } from "react-icons/ri";
import { IoLogoJavascript } from "react-icons/io";
import { IoCloudCircleSharp } from "react-icons/io5";
import { VscVscode } from "react-icons/vsc";
import { TbBinaryTree, TbCpu } from "react-icons/tb";

const Skills = () => {
  const skillsData: skillsSection[] = [
    {
      id: "1",
      icon: <FaJava size={30} className="text-[#f89820]" />,
      title: "PROGRAMMING LANGUAGES",
      heroColor: "#ffd93d",
      skillProps: [
        {
          skillId: "PL1",
          skillName: "Java",
          skillIcon: <FaJava className="text-[#f89820]" />,
        },
        {
          skillId: "PL2",
          skillName: "JavaScript",
          skillIcon: <IoLogoJavascript className="text-[#f7df1e]" />,
        },
        {
          skillId: "PL3",
          skillName: "SQL",
          skillIcon: <FaDatabase className="text-[#00758f]" />,
        },
      ],
    },
    {
      id: "2",
      icon: <SiSpringboot size={30} className="text-[#6db33f]" />,
      title: "BACKEND DEVELOPMENT",
      heroColor: "#a8e6cf",
      skillProps: [
        {
          skillId: "BE1",
          skillName: "Core Java",
          skillIcon: <FaJava className="text-[#f89820]" />,
        },
        {
          skillId: "BE2",
          skillName: "Advanced Java",
          skillIcon: <FaJava className="text-[#e76f00]" />,
        },
        {
          skillId: "BE3",
          skillName: "Spring Boot",
          skillIcon: <SiSpringboot className="text-[#6db33f]" />,
        },
        {
          skillId: "BE4",
          skillName: "Spring MVC",
          skillIcon: <SiSpring className="text-[#6db33f]" />,
        },
        {
          skillId: "BE5",
          skillName: "Hibernate",
          skillIcon: <SiHibernate className="text-[#bcae79]" />,
        },
        {
          skillId: "BE6",
          skillName: "JDBC",
          skillIcon: <FaDatabase className="text-[#00758f]" />,
        },
        {
          skillId: "BE7",
          skillName: "REST APIs",
          skillIcon: <IoCloudCircleSharp className="text-[#0284c7]" />,
        },
        {
          skillId: "BE8",
          skillName: "Servlets",
          skillIcon: <FaServer className="text-[#ea580c]" />,
        },
        {
          skillId: "BE9",
          skillName: "JSP",
          skillIcon: <FaFileCode className="text-[#d97706]" />,
        },
      ],
    },
    {
      id: "3",
      icon: <FaReact size={30} className="text-[#61dafb]" />,
      title: "FRONTEND DEVELOPMENT",
      heroColor: "#66dff4",
      skillProps: [
        {
          skillId: "FE1",
          skillName: "HTML5",
          skillIcon: <FaHtml5 className="text-[#e34f26]" />,
        },
        {
          skillId: "FE2",
          skillName: "CSS3",
          skillIcon: <FaCss3Alt className="text-[#1572b6]" />,
        },
        {
          skillId: "FE3",
          skillName: "JavaScript",
          skillIcon: <IoLogoJavascript className="text-[#f7df1e]" />,
        },
        {
          skillId: "FE4",
          skillName: "React.js",
          skillIcon: <FaReact className="text-[#61dafb]" />,
        },
        {
          skillId: "FE5",
          skillName: "Next.js",
          skillIcon: <RiNextjsFill />,
        },
        {
          skillId: "FE6",
          skillName: "Tailwind CSS",
          skillIcon: <RiTailwindCssFill className="text-[#38bdf8]" />,
        },
      ],
    },
    {
      id: "4",
      icon: <SiMysql size={30} className="text-[#00758f]" />,
      title: "DATABASE",
      heroColor: "#ff6b9d",
      skillProps: [
        {
          skillId: "DB1",
          skillName: "MySQL",
          skillIcon: <SiMysql className="text-[#00758f]" />,
        },
        {
          skillId: "DB2",
          skillName: "SQL",
          skillIcon: <FaDatabase className="text-[#475569]" />,
        },
      ],
    },
    {
      id: "5",
      icon: <VscVscode size={30} className="text-[#007acc]" />,
      title: "TOOLS & ENVIRONMENT",
      heroColor: "#ffd93d",
      skillProps: [
        {
          skillId: "T1",
          skillName: "Git",
          skillIcon: <FaGitAlt className="text-[#f05032]" />,
        },
        {
          skillId: "T2",
          skillName: "GitHub",
          skillIcon: <FaGithub />,
        },
        {
          skillId: "T3",
          skillName: "Postman",
          skillIcon: <SiPostman className="text-[#ff6c37]" />,
        },
        {
          skillId: "T4",
          skillName: "VS Code",
          skillIcon: <VscVscode className="text-[#007acc]" />,
        },
        {
          skillId: "T5",
          skillName: "Eclipse",
          skillIcon: <SiEclipseide className="text-[#2c2255]" />,
        },
        {
          skillId: "T6",
          skillName: "IntelliJ IDEA",
          skillIcon: <SiIntellijidea className="text-[#fe315d]" />,
        },
      ],
    },
    {
      id: "6",
      icon: <TbBinaryTree size={30} className="text-[#10b981]" />,
      title: "CORE CONCEPTS",
      heroColor: "#a8e6cf",
      skillProps: [
        {
          skillId: "CC1",
          skillName: "Object-Oriented Programming",
          skillIcon: <FaTasks className="text-[#0284c7]" />,
        },
        {
          skillId: "CC2",
          skillName: "Collections Framework",
          skillIcon: <FaLayerGroup className="text-[#f59e0b]" />,
        },
        {
          skillId: "CC3",
          skillName: "Exception Handling",
          skillIcon: <FaShieldAlt className="text-[#ef4444]" />,
        },
        {
          skillId: "CC4",
          skillName: "Multithreading",
          skillIcon: <TbCpu className="text-[#8b5cf6]" />,
        },
        {
          skillId: "CC5",
          skillName: "Data Structures & Algorithms",
          skillIcon: <TbBinaryTree className="text-[#10b981]" />,
        },
        {
          skillId: "CC6",
          skillName: "DBMS",
          skillIcon: <FaDatabase className="text-[#00758f]" />,
        },
      ],
    },
  ];

  return (
    <div className="w-full h-auto flex mb-7 font-space-grotesk text-black dark:text-white">
      <div className="flex w-full flex-col gap-6 px-5 sm:gap-7 sm:px-8 md:gap-8 md:px-12">
        <div className="cta-overlay-shell w-fit">
          <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
          <div className="nav-cta relative inline-flex w-fit rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-[#ffd93d] dark:bg-[#67d6ea] px-4 py-2 text-3xl font-black leading-none text-black sm:px-5 sm:py-2.5 sm:text-4xl md:px-6 md:py-3 md:text-5xl">
            <h1>TECHNICAL SKILLS</h1>
          </div>
        </div>

        <div className="w-full grid grid-cols-1 gap-6 sm:gap-7 md:grid-cols-2 md:gap-8 lg:grid-cols-3">
          {skillsData.map((section) => (
            <div key={section.id} className="cta-overlay-shell relative">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <div className="cta-overlay-front relative min-h-75 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-white dark:bg-stone-800 overflow-hidden sm:min-h-85">
                <div
                  className="w-full h-3 absolute top-0 left-0"
                  style={{ backgroundColor: section.heroColor }}
                />
                <div className="px-5 pt-5 sm:px-6 sm:pt-6">
                  <div className="flex items-center gap-3">
                    <span className="flex items-center">{section.icon}</span>
                    <span className="text-xl font-black text-black dark:text-white sm:text-2xl">
                      {section.title}
                    </span>
                  </div>
                  <div className="mt-4 h-1 w-full bg-black dark:bg-[#a8e6cf]" />
                </div>

                <div className="mt-4 flex flex-wrap gap-2 px-5 pb-5 sm:gap-3 sm:px-6 sm:pb-6">
                  {section.skillProps.map((skill) => (
                    <div
                      key={skill.skillId}
                      className="cta-overlay-shell skill-chip-hover w-fit"
                      style={
                        {
                          ["--skill-hover-color" as string]: section.heroColor,
                        }
                      }
                    >
                      <div className="cta-overlay-back absolute inset-0 rounded-md border-2 border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
                      <div className="cta-overlay-front relative flex cursor-pointer items-center gap-2 rounded-md border-2 border-black dark:border-[#a8e6cf] bg-white dark:bg-stone-900 px-3 py-2 text-sm font-semibold text-black dark:text-white whitespace-nowrap sm:px-4 sm:py-2.5 sm:text-base">
                        <span className="flex items-center justify-center text-lg">
                          {skill.skillIcon}
                        </span>
                        <span className="leading-tight sm:text-base">
                          {skill.skillName}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skills;

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import Link from "next/link";

const SocialMediaComponentGIT = () => {
  const shouldReduceMotion = useReducedMotion();
  const socialCards = [
    {
      id: 1,
      name: "LinkedIn",
      handle: "in/siddharth-borekar",
      icon: <FaLinkedin className="text-3xl sm:text-4xl" />,
      bgColor: "#66d9ef",
      tapeColor: "#ffd93d",
      url: "https://linkedin.com/in/siddharth-borekar/",
      rotation: -3,
    },
    {
      id: 2,
      name: "GitHub",
      handle: "@SiddharthBorekar",
      icon: <FaGithub className="text-3xl sm:text-4xl" />,
      bgColor: "#ffd93d",
      tapeColor: "#66d9ef",
      url: "https://github.com/SiddharthBorekar",
      rotation: 2,
    },
    {
      id: 3,
      name: "LeetCode",
      handle: "u/Siddharthborekar11",
      icon: <SiLeetcode className="text-3xl sm:text-4xl" />,
      bgColor: "#a8e6cf",
      tapeColor: "#ff6b9d",
      url: "https://leetcode.com/u/Siddharthborekar11/",
      rotation: -2,
    },
    {
      id: 4,
      name: "Email (Placeholder)",
      handle: "siddhantboorekar11@gmail.com",
      icon: <FaEnvelope className="text-3xl sm:text-4xl" />,
      bgColor: "#ff6b9d",
      tapeColor: "#a8e6cf",
      url: "mailto:siddhantborekar11@gmail.com",
      rotation: 3,
    },
  ];

  return (
    <div className="w-full flex flex-wrap items-center justify-center gap-6 py-8 sm:gap-8 sm:py-10 md:gap-10 md:py-12">
      {socialCards.map((card) => (
        <Link
          href={card.url}
          target={card.url.startsWith("mailto:") ? "_self" : "_blank"}
          rel="noreferrer"
          key={card.id}
          className="group"
          aria-label={card.name}
        >
          <motion.div
            className="relative"
            initial={{ rotate: shouldReduceMotion ? 0 : card.rotation }}
            whileHover={shouldReduceMotion ? {} : { rotate: 0, scale: 1.05 }}
            transition={{ duration: 0.2, ease: "easeInOut" }}
          >
            {/* Tape effect at the top */}
            <div
              className="absolute -top-3 right-6 h-8 w-20 rotate-12 rounded-sm border-2 border-black dark:border-[#a8e6cf] z-10 sm:-top-4 sm:right-8 sm:h-10 sm:w-24"
              style={{ backgroundColor: card.tapeColor, opacity: 0.8 }}
            />

            {/* Card shadow */}
            <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border-4 border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />

            {/* Card content */}
            <div
              className="relative flex h-44 w-68 sm:w-72 flex-col items-center justify-center gap-3 rounded-lg border-4 border-black dark:border-[#a8e6cf] shadow-lg sm:h-48 md:h-52 md:w-76"
              style={{ backgroundColor: card.bgColor }}
            >
              <div className="text-black">{card.icon}</div>
              <h3 className="font-space-grotesk text-base font-black text-black sm:text-lg">
                {card.name}
              </h3>
              <span className="text-xs font-bold text-black/70">
                {card.handle}
              </span>
            </div>
          </motion.div>
        </Link>
      ))}
    </div>
  );
};

export default SocialMediaComponentGIT;

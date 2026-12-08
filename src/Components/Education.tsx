import { FaLocationDot } from "react-icons/fa6";
import { GraduationCap, Briefcase, Cpu, Wrench, Bot, Sliders } from "lucide-react";

const Education = () => {
  return (
    <div className="w-full h-auto flex justify-center items-center mb-5 font-space-grotesk text-black dark:text-white">
      <div className="w-full grid grid-cols-1 gap-8 px-5 sm:px-8 md:grid-cols-2 md:gap-10 md:px-12">
        {/* EDUCATION COLUMN */}
        <div id="Education" className="w-full flex flex-col gap-6 justify-start items-center">
          <div className="w-full cta-overlay-shell">
            <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
            <div className="w-full relative inline-flex items-center gap-3 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-[#ffd93d] dark:bg-[#67d6ea] px-4 py-2 text-3xl font-black leading-none text-black sm:px-5 sm:py-2.5 sm:text-4xl md:px-6 md:py-3 md:text-5xl">
              <GraduationCap className="text-black" size={36} />
              <h1 className="text-3xl sm:text-4xl md:text-5xl">EDUCATION</h1>
            </div>
          </div>

          <div className="w-full flex flex-col gap-5">
            {/* Degree 1: PGCP-AC */}
            <div className="w-full cta-overlay-shell">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <div className="w-full bg-white dark:bg-stone-800 relative flex flex-col justify-between rounded-lg border-[3px] border-black dark:border-[#a8e6cf] p-5 sm:p-6 text-black dark:text-white">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-2xl font-black sm:text-3xl text-black dark:text-white">
                      PGCP-AC
                    </h2>
                    <span className="border-2 border-black bg-[#a8e6cf] px-3 py-1 text-xs font-black text-black rounded-md">
                      Currently Pursuing
                    </span>
                  </div>
                  <h3 className="text-base font-bold sm:text-xl text-[#0284c7] dark:text-[#67d6ea]">
                    CDAC Pune
                  </h3>
                  <p className="text-xs sm:text-sm text-black/75 dark:text-white/80 leading-relaxed font-medium">
                    Post Graduate Certificate Programme in Advanced Computing,
                    focusing on advanced software engineering, backend architectures,
                    and modern computing frameworks.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t-2 border-black/10 dark:border-white/10 text-xs sm:text-sm font-semibold flex items-center">
                  <FaLocationDot className="inline-block mr-2 text-red-500" />
                  Pune, Maharashtra, India
                </div>
              </div>
            </div>

            {/* Degree 2: B.E. Mechanical Engineering */}
            <div className="w-full cta-overlay-shell">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <div className="w-full bg-white dark:bg-stone-800 relative flex flex-col justify-between rounded-lg border-[3px] border-black dark:border-[#a8e6cf] p-5 sm:p-6 text-black dark:text-white">
                <div className="flex flex-col gap-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-2xl font-black sm:text-3xl text-black dark:text-white">
                      B.E. Mechanical Engineering
                    </h2>
                    <span className="border-2 border-black bg-[#ffd93d] px-3 py-1 text-xs font-black text-black rounded-md">
                      Graduation Year: 2025
                    </span>
                  </div>
                  <h3 className="text-base font-bold sm:text-xl text-[#0284c7] dark:text-[#67d6ea]">
                    Bajaj Institute of Technology
                  </h3>
                  <p className="text-xs sm:text-sm text-black/75 dark:text-white/80 leading-relaxed font-medium">
                    Strong analytical foundation in engineering fundamentals,
                    computational problem-solving, mechanics, and systems automation.
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t-2 border-black/10 dark:border-white/10 text-xs sm:text-sm font-semibold flex items-center">
                  <FaLocationDot className="inline-block mr-2 text-red-500" />
                  Wardha, Maharashtra, India
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* EXPERIENCE COLUMN */}
        <div id="Experience" className="w-full flex flex-col gap-6 justify-start items-center">
          <div className="w-full cta-overlay-shell">
            <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
            <div className="w-full relative inline-flex items-center gap-3 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-[#ffd93d] dark:bg-[#67d6ea] px-4 py-2 text-3xl font-black leading-none text-black sm:px-5 sm:py-2.5 sm:text-4xl md:px-6 md:py-3 md:text-5xl">
              <Briefcase className="text-black" size={36} />
              <h1 className="text-3xl sm:text-4xl md:text-5xl">EXPERIENCE</h1>
            </div>
          </div>

          <div className="w-full flex flex-col gap-5">
            <div className="w-full cta-overlay-shell">
              <div className="cta-overlay-back absolute inset-0 rounded-lg border-[3px] border-black dark:border-[#a8e6cf] bg-black dark:bg-[#a8e6cf]" />
              <div className="w-full bg-white dark:bg-stone-800 relative flex flex-col justify-between rounded-lg border-[3px] border-black dark:border-[#a8e6cf] p-5 sm:p-6 text-black dark:text-white">
                <div className="flex flex-col gap-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="text-2xl font-black sm:text-3xl text-black dark:text-white">
                      Automation Engineer
                    </h2>
                    <span className="border-2 border-black bg-[#66dff4] px-3 py-1 text-xs font-black text-black rounded-md">
                      Professional Experience
                    </span>
                  </div>

                  <p className="text-sm sm:text-base leading-relaxed text-black/85 dark:text-white/85 font-medium">
                    Worked in industrial automation with practical exposure to
                    PLC programming, ladder logic, HMI systems, robotics, and
                    troubleshooting.
                  </p>

                  <div className="pt-2">
                    <p className="text-xs font-black uppercase tracking-wider text-black/60 dark:text-white/60 mb-2">
                      Key Technical Competencies
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      <div className="flex items-center gap-2 rounded border-2 border-black dark:border-[#a8e6cf] bg-stone-50 dark:bg-stone-900 px-3 py-2 text-xs font-bold">
                        <Cpu size={16} className="text-[#0284c7]" />
                        <span>PLC Programming</span>
                      </div>
                      <div className="flex items-center gap-2 rounded border-2 border-black dark:border-[#a8e6cf] bg-stone-50 dark:bg-stone-900 px-3 py-2 text-xs font-bold">
                        <Sliders size={16} className="text-[#10b981]" />
                        <span>Ladder Logic Design</span>
                      </div>
                      <div className="flex items-center gap-2 rounded border-2 border-black dark:border-[#a8e6cf] bg-stone-50 dark:bg-stone-900 px-3 py-2 text-xs font-bold">
                        <Bot size={16} className="text-[#f59e0b]" />
                        <span>HMI & Robotics</span>
                      </div>
                      <div className="flex items-center gap-2 rounded border-2 border-black dark:border-[#a8e6cf] bg-stone-50 dark:bg-stone-900 px-3 py-2 text-xs font-bold">
                        <Wrench size={16} className="text-[#ef4444]" />
                        <span>Industrial Troubleshooting</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t-2 border-black/10 dark:border-white/10 text-xs sm:text-sm font-semibold flex items-center">
                  <FaLocationDot className="inline-block mr-2 text-red-500" />
                  Maharashtra, India
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Education;

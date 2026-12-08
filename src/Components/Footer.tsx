import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full font-space-grotesk text-black dark:text-white">
      <div className="mx-auto w-full max-w-375 px-4 pb-6 pt-8 sm:px-6 sm:pb-8 sm:pt-10 md:px-12">
        <div className="h-2 w-full border-t-4 border-black dark:border-[#a8e6cf]" />
        <div className="flex w-full flex-col items-start justify-between gap-6 pt-6 md:flex-row md:items-center">
          <div className="flex flex-col gap-1">
            <h2 className="text-lg font-black text-black dark:text-white sm:text-2xl">
              Siddharth Borekar
            </h2>
            <p className="text-xs text-black/80 dark:text-white/80 sm:text-sm">
              Java Full Stack Developer • Pune, Maharashtra, India
            </p>
            <p className="text-[11px] text-black/60 dark:text-white/60">
              © {currentYear} Siddharth Sharad Borekar. All rights reserved.
            </p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs font-bold sm:gap-6 sm:text-sm md:text-base">
            <Link
              href="#Home"
              className="text-black dark:text-white transition-opacity hover:opacity-80"
            >
              Home
            </Link>
            <Link
              href="#About"
              className="text-black dark:text-white transition-opacity hover:opacity-80"
            >
              About
            </Link>
            <Link
              href="#Projects"
              className="text-black dark:text-white transition-opacity hover:opacity-80"
            >
              Projects
            </Link>
            <Link
              href="#Skills"
              className="text-black dark:text-white transition-opacity hover:opacity-80"
            >
              Skills
            </Link>
            <Link
              href="#Experience"
              className="text-black dark:text-white transition-opacity hover:opacity-80"
            >
              Experience
            </Link>
            <Link
              href="#Education"
              className="text-black dark:text-white transition-opacity hover:opacity-80"
            >
              Education
            </Link>
            <Link
              href="#GetInTouch"
              className="text-black dark:text-white transition-opacity hover:opacity-80"
            >
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

import React from "react";
import TagCard from "./TagCard";
import Link from "next/link";
import { recents } from "../data/projects";

// Fisher–Yates shuffle helper
function shuffleArray(arr) {
  const array = [...arr];
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

export default function HomePage() {
  const leftTags = [
    "Less, but better",
    "Balance over excess",
    "Space speaks louder",
    "Quiet power",
    "Details matter",
    "Calm in the chaos",
    "Intentional choices",
    "Shadows and light",
    "Elegance in restraint",
    "Minimal, not empty",
    "Silence is design too",
    "Structure creates freedom",
  ];

  const rightTags = [
    "More is more",
    "Clash with purpose",
    "Bold beats safe",
    "Celebrate the loud",
    "Design without apology",
    "Texture tells stories",
    "Color is chaos, and chaos is good",
    "Maximal mood",
    "Layer it up",
    "Break the grid",
    "Drama is a detail",
    "Rules are suggestions",
  ];

  const leftRow = [...leftTags, ...shuffleArray(leftTags)];
  const rightRow = [...rightTags, ...shuffleArray(rightTags)];

  return (
    <div
      className="
        min-h-screen w-full font-sans text-[#f8eedc] relative
        bg-black
        bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929]
        bg-no-repeat bg-fixed
        overflow-x-hidden
        pb-32
      "
    >
      {/* Hero Section */}
      <div className="relative grid grid-cols-1 md:grid-cols-2 items-center px-6 md:px-16">
        {/* Navbar */}
        <nav className="absolute top-0 left-0 w-full flex justify-start md:justify-end items-center px-6 md:px-8 py-6 text-l z-10">
          <a
            href="/about"
            className="font-clash font-normal ml-0 md:ml-6 hover:opacity-80"
          >
            About
          </a>
          <a
            href="/Resume.pdf"
            download="Amna_Riyas_Resume.pdf"
            className="font-clash font-normal ml-6 hover:opacity-80"
          >
            Resume
          </a>
        </nav>

        {/* Tag Card */}
        <div className="flex justify-center mt-10 md:mt-0">
          <TagCard />
        </div>

        {/* Tagline */}
        {/* Tagline + Positioning */}
<div className="flex justify-start px-4 md:px-0 max-w-xl mx-auto text-left pt-16 sm:pt-12 md:pt-0">
  <div className="space-y-6">
    <p className="font-clash text-2xl sm:text-3xl md:text-4xl leading-tight sm:leading-snug md:leading-snug">
      I design clear, intuitive digital -
      <span className="block">
        experiences that actually work.
      </span>
    </p>

    <p className="font-clash text-base sm:text-lg leading-relaxed text-[#F5E8DD]/60 max-w-md">
    Blends UX, UI, and development to reduce confusion and improve how people interact with products. 
    </p>

    <p className="font-clash text-xs sm:text-sm tracking-wide text-[#F5E8DD]/55">
    Currently working as an Interaction Design Engineer. <br />
    Available for selective freelance projects.
    </p>
  </div>
</div>

      </div>

      <br />
      <br />
      <br />
      <br />
      <br />




      {/* Recents */}
      <div className="relative w-full max-w-4xl mx-auto mt-35 mb-20 px-4 sm:px-6 lg:px-8">
        <div className="absolute -top-5 right-4 sm:right-6 z-10 flex items-center justify-center w-[110px] sm:w-[135px] h-[30px] sm:h-[36px]">
          <img
            src="/images/Vector 9.svg"
            alt="Recents tab background"
            className="absolute inset-0 w-full h-full object-contain"
          />
          <span className="font-clash relative text-[#060606] text-base sm:text-lg">
            Recents
          </span>
        </div>

        <div className="border border-[#F5E8DD]/30 rounded-md overflow-hidden">
          {recents.map((item) => (
            <Link
              key={item.title}
              href={item.link}
              className="
                flex items-center
                border-t first:border-t-0 border-[#F5E8DD]/20 
                bg-white/5 hover:bg-white/10 transition-colors
                min-h-[50px] sm:min-h-[59px] 
                px-3 sm:px-4
              "
            >
              <span className="font-clash text-[#F5E8DD]/95 text-sm sm:text-base truncate text-left">
                {item.title}
              </span>
            </Link>
          ))}
        </div>
      </div>

      <br />

      {/* Category Cards */}
      <div className="flex flex-wrap justify-center gap-5 sm:gap-12 mt-20 px-3 mb-20 sm:px-4">
        {["Case Studies", "Experiments", "Posters"].map((label) => (
          <Link
            key={label}
            href={`/${label.toLowerCase().replace(" ", "-")}`}
            className="
              w-[85%] sm:w-[180px] md:w-[200px] lg:w-[220px]
              h-[120px] sm:h-[140px] lg:h-[160px]
              bg-[#292929] rounded-2xl
              flex justify-center items-center
              shadow-[0px_20px_10px_rgba(0,0,0,0.02),0px_12px_8px_rgba(0,0,0,0.05),0px_6px_6px_rgba(0,0,0,0.08)]
              transition-transform duration-300 hover:scale-105
            "
          >
            <span
              className="font-clash font-normal text-[18px] sm:text-[20px] lg:text-[24px]
              leading-snug text-[#F5E8DD] text-center px-3"
            >
              {label}
            </span>
          </Link>
        ))}
      </div>

      {/* Thoughts / Tags Section */}
      <div className="mt-40 mb-28 text-center px-4 relative overflow-hidden font-clash font-normal">
        <div className="space-y-4">
          <div className="flex whitespace-nowrap animate-scroll-left">
            {leftRow.map((tag, idx) => (
              <span
                key={`left-${idx}`}
                className="mx-2 px-4 py-2 bg-[#1c1c1c] rounded-lg text-sm text-[#f8eedc] shadow"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="flex whitespace-nowrap animate-scroll-right">
            {rightRow.map((tag, idx) => (
              <span
                key={`right-${idx}`}
                className="mx-2 px-4 py-2 bg-[#1c1c1c] rounded-lg text-sm text-[#f8eedc] shadow"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Floating Connect Button */}
      <a
        href="mailto:amnariyaskk@gmail.com"
        className="
          font-clash font-normal fixed bottom-6 right-6
          bg-[#1c1c1c] text-[#f8eedc]
          w-20 h-20
          rounded-full shadow-lg
          hover:scale-105 transition
          flex flex-col justify-center items-center text-center
          text-sm leading-tight
          overflow-hidden whitespace-normal
          z-50
        "
      >
        Say <br /> Hello!
      </a>
    </div>
  );
}

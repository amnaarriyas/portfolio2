import React from "react";
import Image from "next/image";

export default function About() {
  return (
    <section
      className="
        min-h-screen w-full font-clash text-[#f8eedc] relative
        bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#1a1a1a]
        px-6 sm:px-12 lg:px-20 py-16
      "
    >
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          About Me
        </h1>
        <p className="text-base text-[#d3c6b0] leading-relaxed">
          A little glimpse into who I am, what I do, and what inspires my work.
        </p>
      </div>

      {/* Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
        {/* Profile Image */}
        <div className="flex justify-center">
          <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-2xl overflow-hidden shadow-xl border border-[#2a2a2a]">
            <Image
              src="/images/profile.png" // 🔑 replace with your real profile image
              alt="Profile picture"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Bio */}
        <div className="space-y-6 text-[#d9d0bf] text-lg leading-relaxed">
          <p>
            I’m <span className="text-[#f2d5b0]">Amna Riyas</span>, a designer
            and creative developer passionate about crafting experiences that
            balance aesthetics with usability. My work bridges{" "}
            <span className="italic text-[#f8eedc]">visual storytelling</span>{" "}
            and <span className="italic text-[#f8eedc]">user-centered design</span>,
            with a focus on clarity, elegance, and meaningful interaction.
          </p>

          <p>
            Over the years, I’ve worked on projects ranging from{" "}
            <span className="text-[#f2d5b0]">branding & visual identity</span> to{" "}
            <span className="text-[#f2d5b0]">motion design</span> and{" "}
            <span className="text-[#f2d5b0]">web experiences</span>. My approach
            blends minimalism with warmth, making digital interfaces not only
            functional but memorable.
          </p>

          <p>
            When I’m not designing, I’m often exploring new creative mediums,
            learning about technology, or simply finding inspiration in the
            chaos of everyday life.
          </p>

          {/* Button */}
          <div>
            <a
              href="mailto:amnariyaskk@gmail.com"
              className="
                inline-block px-6 py-3 rounded-full 
                bg-[#1c1c1c] border border-[#3a3a3a] text-[#f8eedc]
                shadow-md hover:scale-105 transition-transform
                text-sm tracking-wide
              "
            >
              Let’s Connect
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

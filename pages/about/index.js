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
    I like working in the space where things are slightly undefined, where
    structure meets intuition, and ideas need gentle shaping rather than loud
    decisions.
  </p>

  <p>
    I’m drawn to clarity, but not the sterile kind. I care about details that
    make interactions feel considered, interfaces that don’t ask users to think
    too hard, and design that stays with you even after you’ve closed the tab.
  </p>

  <p>
    Outside of work, I’m usually experimenting with visuals, picking up new
    tools just for the joy of learning them, or finding inspiration in everyday
    chaos, the kind that reminds you why design needs empathy as much as logic.
  </p>
</div>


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

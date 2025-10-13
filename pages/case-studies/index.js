import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function CaseStudies() {
  const [searchTerm, setSearchTerm] = useState("");

  const caseStudies = [
    {
      title: "Conversion AB – Brand Identity",
      href: "/case-studies/CAB-Branding",
      thumbnail: "/images/Cab-Br/brand-hero.png",
      tags: ["Branding", "Figma", "Illustrator"],
      description:
        "A fresh, minimal-yet-bold rebrand that humanized CRO while keeping it strategic and professional.",
    },
    {
      title: "TEDx Pondicherry University",
      href: "/case-studies/TEDxPU",
      thumbnail: "/images/tedxpu/hero.png",
      tags: ["Event Branding", "Figma", "Illustrator", "Photoshop"],
      description:
        "Crafted a vibrant identity for the theme ‘Rues’—bridging culture, streets, and storytelling across all event touchpoints.",
    },
    {
      title: "Qissa Motion Identity",
      href: "/case-studies/Qissa",
      thumbnail: "/images/qissa/hero.png",
      tags: ["Motion Design", "Rive", "Illustrator"],
      description:
        "Brought Qissa’s brand to life with expressive motion graphics and dynamic logo animations.",
    },
    {
      title: "Conversion AB – CRO Design",
      href: "/case-studies/Conversion-AB",
      thumbnail: "/images/Cab-Cl/hero.png",
      tags: ["UI/UX", "User Research", "Figma"],
      description:
        "Designed a CRO-focused e-commerce flow—data-driven, conversion-optimized, and user-friendly.",
    },
    {
      title: "Fix My Store",
      href: "/case-studies/FMS",
      thumbnail: "/images/fms/hero.png",
      tags: ["Logo Design", "UI/UX", "Posters"],
      description:
        "Redesigned the brand’s identity with a clean logo, refined UI elements, and a set of posters that tied the visual story together.",
    },
    {
      title: "TEDx Farook College",
      href: "/case-studies/TEDxFC",
      thumbnail: "/images/tedxfc/hero-poster.png",
      tags: ["Event Branding", "After Effects", "Illustrator"],
      description:
        "Designed cohesive event branding for ‘Dhow’ blending Malabar’s cultural narrative with TEDx’s global identity.",
    },
    {
      title: "Kanchivaram Sarees E-Commerce",
      href: "/case-studies/Kanchivaram",
      thumbnail: "/images/kanchi/hero.png",
      tags: ["WordPress", "Woo Commerce", "UX/UI"],
      description:
        "Built a seamless luxury shopping experience online, balancing traditional heritage with modern usability.",
    },
  ];

  // Filter based on search term
  const filteredStudies = caseStudies.filter(
    (study) =>
      study.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      study.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      study.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      )
  );

  return (
    <section
      className="
        min-h-screen w-full font-clash text-[#f8eedc] relative
        bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#1a1a1a]
        px-6 sm:px-12 lg:px-20 py-16
      "
    >
      {/* Heading */}
      <div className="text-center max-w-2xl mx-auto mb-10">
        <h1 className="text-4xl sm:text-5xl font-bold mb-4 tracking-tight">
          Case Studies
        </h1>

        {/* Search Bar */}
        <div className="relative max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search case studies."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="
              w-full px-4 py-2 rounded-full bg-[#1c1c1c] border border-[#2a2a2a]
              text-[#f8eedc] placeholder-[#a99f8c] focus:outline-none
              focus:ring-2 focus:ring-[#f2d5b0]/50 transition-all
            "
          />
          
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {filteredStudies.length > 0 ? (
          filteredStudies.map((study, idx) => (
            <Link key={idx} href={study.href}>
              <div
                className="
                  group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer
                  bg-[#1c1c1c] border border-[#2a2a2a] transition-transform duration-300
                  hover:scale-[1.03] hover:shadow-2xl flex flex-col h-full
                "
              >
                {/* Thumbnail */}
                <div className="relative w-full h-52 sm:h-60 lg:h-72 overflow-hidden">
                  <Image
                    src={study.thumbnail}
                    alt={study.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"></div>

                  {/* Number Badge */}
                  <div
                    className=" absolute top-3 left-3 bg-[#000000aa] text-[#f2d5b0]
                px-3 py-1 rounded-full text-sm font-semibold
                opacity-80 transform -translate-y-1
                group-hover:opacity-100 group-hover:-translate-y-0
                transition-all duration-300"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1">
                  <h2
                    className="text-xl font-clash mb-2 group-hover:text-[#f2d5b0] transition-colors"
                  >
                    {study.title}
                  </h2>
                  <p className="text-sm text-[#c0b29b] mb-4 leading-relaxed flex-1">
                    {study.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {study.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="
                          bg-[#292929] text-[#f8eedc] text-xs px-3 py-1
                          rounded-full border border-[#3a3a3a] shadow-sm
                        "
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Link>
          ))
        ) : (
          <p className="text-center text-[#bfae94] col-span-full">
            No results found.
          </p>
        )}
      </div>
    </section>
  );
}

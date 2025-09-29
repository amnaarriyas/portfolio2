import Link from "next/link";
import Image from "next/image";

export default function CaseStudies() {
  const caseStudies = [
        {
      title: "TEDxPondicherry University",
      href: "/case-studies/TEDxPU",
      thumbnail: "/images/placeholder.jpg",
      tags: ["Motion", "After Effects", "Animation"],
      description:
        "Translate the theme into a consistent, culturally rooted identity across print, digital, and stage design while aligning with TEDx guidelines.",
    },
    {
      title: "Qissa",
      href: "/case-studies/Qissa",
      thumbnail: "/images/placeholder.jpg",
      tags: ["Motion", "After Effects", "Animation"],
      description:
        "Translate the theme into a consistent, culturally rooted identity across print, digital, and stage design while aligning with TEDx guidelines.",
    },
        {
      title: "Kanchivaram",
      href: "/case-studies/Kanchivaram",
      thumbnail: "/images/placeholder.jpg",
      tags: ["Motion", "After Effects", "Animation"],
      description:
        "Translate the theme into a consistent, culturally rooted identity across print, digital, and stage design while aligning with TEDx guidelines.",
    },
    {
      title: "Conversion AB – CRO Design",
      href: "/case-studies/Conversion-AB",
      thumbnail: "/images/placeholder.jpg", // ✅ replace later
      tags: ["UI/UX", "Figma", "Clarity", "User Research"],
      description:
        "A CRO-focused redesign helping e-commerce brands maximize conversions with data-driven design decisions.",
    },
    {
      title: "Brand Identity of Conversion AB",
      href: "/case-studies/CAB-Branding",
      thumbnail: "/images/Cab-Br/brand-hero.png",
      tags: ["Branding", "Illustrator", "Figma"],
      description:
        "Rebranding CRO to be simple, engaging, and relatable.",
    },
    {
      title: "Fix My Store",
      href: "/case-studies/FMS",
      thumbnail: "/images/placeholder.jpg",
      tags: ["Motion", "After Effects", "Animation"],
      description:
        "Immersive motion design project bringing a brand’s story to life with fluid animations.",
    },
    {
      title: "TEDxFarookCollege",
      href: "/case-studies/TEDxFC",
      thumbnail: "/images/tedxfc/hero-poster.png",
      tags: ["Motion", "After Effects", "Animation"],
      description:
        "Translate the theme into a consistent, culturally rooted identity across print, digital, and stage design while aligning with TEDx guidelines.",
    },
  ];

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
          Case Studies
        </h1>
        <p className="text-base text-[#d3c6b0] leading-relaxed">
          A curated selection of projects showcasing design systems, user
          experience improvements, and creative brand transformations.
        </p>
      </div>

      {/* Grid of case study cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12">
        {caseStudies.map((study, idx) => (
          <Link key={idx} href={study.href}>
            <div
              className="
                group relative rounded-2xl overflow-hidden shadow-xl cursor-pointer
                bg-[#1c1c1c] border border-[#2a2a2a] transition-transform duration-300
                hover:scale-[1.03] hover:shadow-2xl flex flex-col h-full
              "
            >
              {/* Thumbnail with overlay */}
              <div className="relative w-full h-52 sm:h-60 lg:h-72 overflow-hidden">
                <Image
                  src={study.thumbnail}
                  alt={study.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                ></div>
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
        ))}
      </div>
    </section>
  );
}

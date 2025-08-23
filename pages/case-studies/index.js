// pages/case-studies/index.js
import Link from "next/link";
import Image from "next/image";

export default function CaseStudies() {
  const caseStudies = [
    {
      title: "Project One",
      href: "/case-studies/project-one",
      thumbnail: "/images/placeholder.jpg", // ✅ replace later
      tags: ["UI/UX", "Figma", "Web App"],
    },
    {
      title: "Project Two",
      href: "/case-studies/project-two",
      thumbnail: "/images/placeholder.jpg",
      tags: ["Branding", "Illustrator", "Identity"],
    },
    {
      title: "Project Three",
      href: "/case-studies/project-three",
      thumbnail: "/images/placeholder.jpg",
      tags: ["Motion", "After Effects", "Animation"],
    },
  ];

  return (
    <div
      className="
        min-h-screen w-full font-clash text-[#f8eedc] relative
        bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929]
        px-6 sm:px-12 lg:px-20 py-16
      "
    >
      <h1 className="text-3xl sm:text-4xl mb-12 text-center">
        Case Studies
      </h1>

      {/* Grid of case study cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {caseStudies.map((study, idx) => (
          <Link key={idx} href={study.href}>
            <div
              className="
                group bg-[#1c1c1c] rounded-2xl overflow-hidden shadow-lg
                hover:scale-105 transition-transform duration-300
                flex flex-col
              "
            >
              {/* Thumbnail */}
              <div className="relative w-full h-48 sm:h-56 lg:h-64">
                <Image
                  src={study.thumbnail}
                  alt={study.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-4 flex flex-col flex-1">
                <h2 className="text-xl font-medium mb-3">{study.title}</h2>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-auto">
                  {study.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="
                        bg-[#292929] text-[#f8eedc] text-xs px-3 py-1
                        rounded-lg shadow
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
    </div>
  );
}

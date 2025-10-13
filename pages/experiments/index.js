import React, { useState } from "react";
import Link from "next/link";

const experiments = [
  {
    title: "Face Recognition Attendance System",
    tags: ["Machine Learning", "OpenCV", "Python"],
    description:
      "A practical system using face recognition to automate attendance marking — blending AI with real-world utility.",
    github: "https://github.com/amnaarriyas/FaceRecognition-Attendance",
  },
  {
    title: "Movie Recommender Based on Mood",
    tags: ["Python", "ML", "Content Filtering"],
    description:
      "Built a recommender that suggests movies based on a user’s mood — exploring how emotions shape discovery.",
    github: "https://github.com/amnaarriyas/Movie-Recommender",
  },
  {
    title: "Sentiment Analyzer",
    tags: ["NLP", "React", "Python"],
    description:
      "A lightweight tool that analyzes text sentiment — turning raw words into visualized insights.",
    github: "https://www.kaggle.com/code/amnariyas/sentiment-analyzer",
  },
  {
    title: "Serendipity",
    tags: ["Figma", "Design Experiment"],
    description:
      "A playful Figma Make exploration — experimenting with layout, form, and happy design accidents.",
    live: "https://pascal-turtle-56364498.figma.site/",
  },
  {
    title: "Marine Radar",
    tags: ["Three.js", "3D"],
    description:
      "Tried out Three.js by building a radar view with a 3D globe — testing performance and interactivity on the web.",
    live: "https://marineradar.vercel.app/",
  },
  {
    title: "Cosmic Journey",
    tags: ["NASA API", "JavaScript", "UI"],
    description:
      "Experimented with NASA’s open APIs to create an interactive cosmic feed — blending data and storytelling.",
    live: "https://cosmicjourney-pi.vercel.app/",
  },
  {
    title: "Project Status Dashboard",
    tags: ["React", "Data Visualization"],
    description:
      "A dashboard experiment to visualize status, tasks, and timelines — practicing data clarity and UI polish.",
    live: "https://project-status-dashboard-tau.vercel.app/",
  },
];

export default function ExperimentsPage() {
  const [search, setSearch] = useState("");

  // Filter experiments by title or tags
  const filteredExperiments = experiments.filter((exp) => {
    const searchLower = search.toLowerCase();
    const titleMatch = exp.title.toLowerCase().includes(searchLower);
    const tagsMatch = exp.tags.some((tag) =>
      tag.toLowerCase().includes(searchLower)
    );
    return titleMatch || tagsMatch;
  });

  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="mb-8 text-sm text-[#d9d0bf]/70">
        <Link href="/" className="hover:text-[#f8eedc] transition">
          Home
        </Link>{" "}
        / <span className="text-[#f8eedc]">Experiments</span>
      </nav>

      {/* Page Title */}
      <h1 className="text-3xl md:text-5xl font-clash mb-4">Experiments</h1>
      <p className="text-[#d9d0bf] max-w-2xl mb-6">
        A collection of playful builds, ML prototypes, and design explorations.
        Some are polished, some are raw — all are part of the process.
      </p>

      {/* Search Bar */}
      <div className="mb-12 max-w-md">
        <input
          type="text"
          placeholder="Search by title or tag."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 rounded-lg bg-[#1c1c1c] border border-[#3a3a3a] text-[#f8eedc] placeholder-[#d9d0bf] focus:outline-none focus:border-[#f2d5b0] transition"
        />
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredExperiments.length > 0 ? (
          filteredExperiments.map((exp, idx) => (
            <div
              key={idx}
              className="group relative bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#F5E8DD]/30 hover:shadow-lg hover:shadow-[#f5e8dd]/10 transition"
            >
              {/* Number Badge with Hover Animation */}
              <div
                className="
                  absolute top-3 left-3 bg-[#000000aa] text-[#f2d5b0]
                  px-3 py-1 rounded-full text-sm font-semibold
                  opacity-80 transform -translate-y-1
                  group-hover:opacity-100 group-hover:-translate-y-0
                  transition-all duration-300
                "
              >
                {String(idx + 1).padStart(2, "0")}
              </div>

              <div className="flex-1 mt-6">
                {/* Headings */}
                <h3 className="font-clash text-xl md:text-2xl mb-2 text-[#f8eedc] transition-colors hover:text-[#f2d5b0]">
                  {exp.title}
                </h3>
                <p className="text-sm text-[#d9d0bf] mb-4">{exp.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs rounded-full bg-[#f5e8dd]/10 text-[#f8eedc] border border-[#3a3a3a]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Links */}
              <div className="flex gap-3 flex-wrap">
                {exp.live && (
                  <Link
                    href={exp.live}
                    target="_blank"
                    className="text-sm px-4 py-2 rounded-full border border-[#f5e8dd]/30 text-[#f8eedc] hover:bg-[#f5e8dd]/10 transition"
                  >
                    View Live
                  </Link>
                )}
                {exp.github && (
                  <Link
                    href={exp.github}
                    target="_blank"
                    className="text-sm px-4 py-2 rounded-full border border-[#f5e8dd]/30 text-[#f8eedc] hover:bg-[#f5e8dd]/10 transition"
                  >
                    View Code
                  </Link>
                )}
              </div>
            </div>
          ))
        ) : (
          <p className="text-[#d9d0bf] col-span-full text-center mt-10">
            No experiments match your search.
          </p>
        )}
      </div>
    </div>
  );
}

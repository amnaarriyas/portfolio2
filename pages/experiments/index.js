import React from "react";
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
      <p className="text-[#d9d0bf] max-w-2xl mb-12">
        A collection of playful builds, ML prototypes, and design explorations.
        Some are polished, some are raw — all are part of the process.
      </p>

      {/* Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {experiments.map((exp, idx) => (
          <div
            key={idx}
            className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6 flex flex-col justify-between hover:border-[#F5E8DD]/30 hover:shadow-lg hover:shadow-[#f5e8dd]/10 transition"
          >
            <div className="flex-1">
              <h3 className="font-clash text-lg mb-2">{exp.title}</h3>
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
                  className="text-sm px-5 py-2 rounded-full bg-[#f2d5b0] text-[#1c1c1c] font-semibold uppercase tracking-wider shadow hover:scale-105 hover:shadow-lg transition-all duration-300"
                >
                  View Live
                </Link>
              )}
              {exp.github && (
                <Link
                  href={exp.github}
                  target="_blank"
                  className="text-sm px-5 py-2 rounded-full border border-[#f2d5b0] text-[#f2d5b0] font-semibold uppercase tracking-wider shadow hover:bg-[#f2d5b0] hover:text-[#1c1c1c] hover:scale-105 transition-all duration-300"
                >
                  View Code
                </Link>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

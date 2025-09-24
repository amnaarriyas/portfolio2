import React from "react";
import Link from "next/link";

export default function TEDxFarookCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/case-studies" className="text-[#d9d0bf] hover:underline">Case Studies</Link>
        <span className="opacity-40">/</span>
        <span className="font-clash text-[#F5E8DD]">TEDxFarookCollege – Design & Branding</span>
      </nav>

      {/* Hero Section */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">
            TEDxFarookCollege – Design & Branding
          </h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Theme: <strong>Nouka (Boat)</strong> – Malabar’s Connection with Water & Voyages.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="#process" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">See Process</a>
            <a href="#outcomes" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">View Outcomes</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/tedx/hero-poster.png" alt="TEDx poster" className="w-full h-56 object-cover rounded-md" />
          </div>
        </div>
      </header>

      {/* Project Overview */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-3">Project Overview</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          As part of TEDxFarookCollege Season 2, I led the <strong>design & branding</strong> for the event themed “Nouka.” The goal was to visually express Malabar’s deep connection with water and voyages while staying true to TEDx guidelines.
        </p>
      </section>

      {/* Objectives */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Objectives</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["Unified Brand Identity", "Express Nouka Theme", "Align with TEDx Guidelines", "Create Print + Digital Collaterals"].map((obj, idx) => (
            <div key={idx} className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-4 text-center">
              <p className="text-sm text-[#f8eedc] font-medium">{obj}</p>
            </div>
          ))}
        </div>
      </section>

      {/* My Role & Tools */}
      <section className="mb-12 grid md:grid-cols-2 gap-6">
        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl mb-3">My Role</h3>
          <p className="text-[#d9d0bf]">Product Designer (UI/UX) – Led design direction, visual identity creation, and development of both digital and print assets.</p>
        </div>

        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl mb-3">Tools Used</h3>
          <p className="text-[#d9d0bf]">Figma, Photoshop, Illustrator</p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Design Process</h2>
        <div className="grid gap-6">
          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10">
            <h4 className="font-clash text-lg mb-2">Theme Research</h4>
            <p className="text-[#d9d0bf]">Studied Malabar’s cultural history and boat motifs to root the theme in authenticity.</p>
          </div>

          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10">
            <h4 className="font-clash text-lg mb-2">Moodboard</h4>
            <p className="text-[#d9d0bf]">Compiled inspirations around waves, boats, and the TEDx palette to guide creative direction.</p>
          </div>

          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10">
            <h4 className="font-clash text-lg mb-2">Visual Identity</h4>
            <p className="text-[#d9d0bf]">Crafted logo lockups, defined colors/typography, and integrated wave/boat motifs consistently.</p>
          </div>

          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10">
            <h4 className="font-clash text-lg mb-2">Deliverables</h4>
            <p className="text-[#d9d0bf]">Designed posters, social media assets, ID cards, T-shirts, banners, and stage mockups.</p>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Challenges</h2>
        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <p className="text-[#d9d0bf]">Balancing strict TEDx branding guidelines while embedding strong cultural storytelling around the “Nouka” theme.</p>
        </div>
      </section>

      {/* Outcomes */}
      <section id="outcomes" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Outcomes & Impact</h2>
        <ul className="list-disc list-inside text-[#d9d0bf] space-y-2">
          <li>Consistent brand identity across all touchpoints.</li>
          <li>Positive feedback from organizers & audience.</li>
          <li>Helped the event stand out among regional TEDx events.</li>
        </ul>
      </section>

      {/* Learnings */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Key Learnings</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {["Balancing global & local design.", "Cultural research enhances storytelling.", "Consistency builds recall."].map((l, idx) => (
            <div key={idx} className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
              <p className="text-sm text-[#f8eedc]">{l}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">
            “Design that tells a story resonates beyond visuals – it becomes part of the experience.”
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">View More Case Studies</Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">
        © {new Date().getFullYear()} TEDxFarookCollege – Design & Branding
      </footer>
    </div>
  );
}

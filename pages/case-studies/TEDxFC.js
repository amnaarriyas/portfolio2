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
            TEDxFarookCollege
          </h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Theme: <strong>Dhow (Boat)</strong> – Malabar’s Connection with Water & Voyages.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="#process" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">See Process</a>
          </div>

          {/* Small hero gallery */}
          <div className="mt-6 grid grid-cols-3 gap-3 max-w-lg">
            <div className="rounded-md overflow-hidden border border-[#F5E8DD]/8">
              <img src="/images/tedxfc/hero-thumb-1.png" alt="poster thumb" className="w-full h-24 object-cover" />
            </div>
            <div className="rounded-md overflow-hidden border border-[#F5E8DD]/8">
              <img src="/images/tedxfc/hero-thumb-2.png" alt="stage thumb" className="w-full h-24 object-cover" />
            </div>
            <div className="rounded-md overflow-hidden border border-[#F5E8DD]/8">
              <img src="/images/tedxfc/hero-thumb-3.png" alt="mockup thumb" className="w-full h-24 object-cover" />
            </div>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/tedxfc/idback.png" alt="TEDx poster" className="w-full object-cover rounded-md" />
          </div>
        </div>
      </header>

      {/* Project Overview */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-3">Project Overview</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          As part of TEDxFarookCollege Season 2, I led the <strong>design & branding</strong> for the event themed “Dhow.” The goal was to visually express Malabar’s deep connection with water and voyages while staying true to TEDx guidelines.
        </p>

        <div className="mt-6 grid md:grid-cols-2 gap-6">
          <div className="rounded-2xl overflow-hidden border border-[#F5E8DD]/10">
            <img src="/images/tedxfc/theme1.png" alt="Dhow moodboard" className="w-full object-cover rounded-xl" />
          </div>
          <div className="rounded-2xl overflow-hidden border border-[#F5E8DD]/10">
            <img src="/images/tedxfc/theme2.png" alt="Key artwork" className="w-full object-cover rounded-xl" />
          </div>
        </div>
      </section>

      {/* Objectives */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Objectives</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "Unified Brand Identity",
            "Express Dhow Theme",
            "Align with TEDx Guidelines",
            "Create Print + Digital Collaterals",
          ].map((obj, idx) => (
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

        
      </section>

      {/* Process */}
      <section id="process" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Design Process</h2>
        <div className="grid gap-6">
          {/* Step 1 */}
          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="font-clash text-lg mb-2">Theme Research & Moodboard</h4>
              <p className="text-[#d9d0bf]">Researched Malabar’s culture, history, and boat motifs to gather inspiration, then created a comprehensive moodboard.</p>
            </div>
            <div className="rounded-md overflow-hidden">
              <img src="/images/tedxfc/research.png" alt="Research & Moodboard" className="w-full object-cover rounded-md" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="font-clash text-lg mb-2">Important Places of Malabar</h4>
              <p className="text-[#d9d0bf]">Sketched <strong>Wayanad Churam</strong> & <strong>Kappad Beach</strong> for the theme reveal, which became central to the theme identity.</p>
            </div>
            <div className="rounded-md overflow-hidden">
              <img src="/images/tedxfc/moodboard-2.png" alt="Wayanad & Kappad sketches" className="w-full object-cover rounded-md" />
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="font-clash text-lg mb-2">Landmarks of Malabar</h4>
              <p className="text-[#d9d0bf]">Created sketches of <strong>Ponnani Harbour</strong> and <strong>Valiyangadi</strong> to further strengthen the cultural storytelling of the theme.</p>
            </div>
            <div className="rounded-md overflow-hidden">
              <img src="/images/tedxfc/moodboard-3.png" alt="Ponnani & Valiyangadi sketches" className="w-full object-cover rounded-md" />
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="font-clash text-lg mb-2">Speaker Reveal Templates</h4>
              <p className="text-[#d9d0bf]">Developed a consistent visual template to reveal speakers, ensuring brand coherence across announcements.</p>
            </div>
            <div className="rounded-md overflow-hidden">
              <img src="/images/tedxfc/speakers.png" alt="Speaker reveal template" className="w-full object-cover rounded-md" />
            </div>
          </div>

          {/* Step 5 */}
          <div className="bg-[#111111] rounded-2xl p-6 border border-[#F5E8DD]/10 grid md:grid-cols-2 gap-6 items-center">
            <div>
              <h4 className="font-clash text-lg mb-2">ID Cards</h4>
              <p className="text-[#d9d0bf]">Designed ID cards for different categories of participants and organizers in alignment with the TEDx theme.</p>
            </div>
            <div className="rounded-md overflow-hidden">
              <img src="/images/tedxfc/id.png" alt="ID card designs" className="w-full object-cover rounded-md" />
            </div>
          </div>
        </div>
      </section>

      {/* Challenges */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Challenges</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <p className="text-[#d9d0bf]">Balancing strict TEDx branding guidelines while embedding strong cultural storytelling around the “Dhow” theme.</p>
          </div>
        </div>
      </section>

      {/* Outcomes */}
      <section id="outcomes" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Outcomes & Impact</h2>
        <div className="grid md:grid-cols-3 gap-6 mb-6">
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <p className="text-[#d9d0bf]">Consistent brand identity across all touchpoints.</p>
          </div>
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <p className="text-[#d9d0bf]">Positive feedback from organizers & audience.</p>
          </div>
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <p className="text-[#d9d0bf]">Event stood out among regional TEDx events.</p>
          </div>
        </div>
      </section>

      {/* Learnings */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Key Learnings</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            "Balancing global & local design.",
            "Cultural research enhances storytelling.",
            "Consistency builds recall.",
          ].map((l, idx) => (
            <div key={idx} className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <p className="text-sm text-[#f8eedc]">{l}</p>
              </div>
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

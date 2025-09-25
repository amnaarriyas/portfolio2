import React from "react";
import Link from "next/link";

// TEDxPondicherry University – Design & Branding page
// Styled in the same theme as the other case studies (Conversion AB, TEDxFarookCollege)

export default function TedxPondicherryCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/case-studies" className="text-[#d9d0bf] hover:underline">Case Studies</Link>
        <span className="opacity-40">/</span>
        <span className="font-clash text-[#F5E8DD]">TEDxPondicherry University – Design & Branding</span>
      </nav>

      {/* Hero Section */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">TEDxPondicherry University – Design & Branding</h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Theme: <em>Rues</em> (Streets) — crafting a vibrant visual identity inspired by the energy and diversity of streets.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="#deliverables" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">See Deliverables</a>
            <a href="#process" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">View Process</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/tedxpondicherry-hero.png" alt="TEDxPondicherry Hero Collage" className="w-full h-56 object-cover rounded-md" />
          </div>
        </div>
      </header>

      {/* Project Overview */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-3">Project Overview</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          TEDxPondicherry University’s theme “Rues” (French for streets) celebrated vibrancy, diversity, and connectedness. I designed and delivered the complete branding package — posters, banners, social media creatives, and more — translating this theme into a cohesive identity across digital and physical platforms.
        </p>
      </section>

      {/* Role & Tools */}
      <section className="mb-12 grid md:grid-cols-2 gap-6">
        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl">My Role</h3>
          <ul className="mt-4 list-disc list-inside text-[#d9d0bf] space-y-2">
            <li>Graphic Designer & Visual Branding Lead</li>
            <li>Conceptualized and directed the visual theme</li>
            <li>Crafted posters, T-shirts, ID cards, and stage branding</li>
          </ul>
        </div>

        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl">Tools Used</h3>
          <ul className="mt-4 list-disc list-inside text-[#d9d0bf] space-y-2">
            <li>Figma – Layouts & mockups</li>
            <li>Adobe Illustrator – Vector graphics</li>
            <li>Adobe Photoshop – Image manipulation</li>
          </ul>
        </div>
      </section>

      {/* Deliverables */}
      <section id="deliverables" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Deliverables</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <img src="/images/tedxpondicherry-poster.png" alt="Posters" className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="font-clash text-lg text-[#F5E8DD]">Posters & Event Banners</h4>
          </div>
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <img src="/images/tedxpondicherry-social.png" alt="Social Media" className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="font-clash text-lg text-[#F5E8DD]">Social Media Creatives</h4>
          </div>
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <img src="/images/tedxpondicherry-tshirt.png" alt="T-shirts" className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="font-clash text-lg text-[#F5E8DD]">Branded T-shirts</h4>
          </div>
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <img src="/images/tedxpondicherry-id.png" alt="ID cards" className="w-full h-40 object-cover rounded-md mb-3" />
            <h4 className="font-clash text-lg text-[#F5E8DD]">ID Cards</h4>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Design Approach</h2>
        <p className="text-[#d9d0bf] max-w-prose mb-6">
          The theme “Rues” was visualized through bold colors, line-based motifs symbolizing streets, and dynamic layouts. The process included research, moodboarding, identity development, and iterative refinement of deliverables.
        </p>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <h4 className="font-clash text-lg text-[#F5E8DD] mb-2">Theme Research</h4>
            <p className="text-[#d9d0bf] text-sm">Explored cultural and visual references to capture the essence of streets and connectedness.</p>
          </div>
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <h4 className="font-clash text-lg text-[#F5E8DD] mb-2">Moodboards</h4>
            <p className="text-[#d9d0bf] text-sm">Created moodboards with colors, textures, and typography that guided the branding system.</p>
          </div>
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <h4 className="font-clash text-lg text-[#F5E8DD] mb-2">Identity Development</h4>
            <p className="text-[#d9d0bf] text-sm">Defined colors, typefaces, and patterns into a cohesive visual system for the event.</p>
          </div>
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-xl p-4">
            <h4 className="font-clash text-lg text-[#F5E8DD] mb-2">Deliverables</h4>
            <p className="text-[#d9d0bf] text-sm">Executed posters, banners, social media creatives, ID cards, and stage branding assets.</p>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="mb-12 bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
        <h2 className="font-clash text-2xl">Outcome</h2>
        <ul className="mt-4 list-disc list-inside text-[#d9d0bf] space-y-2">
          <li>Unified visual identity delivered across platforms.</li>
          <li>Designs praised by organizers, speakers, and audience.</li>
          <li>Event recognition enhanced through vibrant thematic visuals.</li>
        </ul>
      </section>

      {/* Closing Section */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">
            This project reinforced how cultural storytelling, when combined with consistent design, can create a memorable and impactful identity that resonates with both local and global audiences.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">Explore More Case Studies</Link>
          <a href="mailto:your@email.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">Let’s Collaborate</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">
        © {new Date().getFullYear()} TEDxPondicherry University – Design & Branding
      </footer>
    </div>
  );
}
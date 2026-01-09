import React from "react";
import Link from "next/link";

export default function QissaCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
      </nav>

      {/* Hero */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">Qissa – Motion & Brand Applications</h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Bringing Qissa’s wedding planning identity to life across print and branded touchpoints.
          </p>

        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            {/* Placeholder for animated logo preview (GIF) */}
            <img src="/images/qissa/hero.png"  className="w-full h-56 object-contain rounded-md bg-black" />
          </div>
        </div>
      </header>

      {/* Overview */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-3">Project Overview</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          Qissa already had a static brand identity. My role was to extend that identity into motion and across physical and digital touchpoints — designing printables, event collaterals, and a memorable motion logo that energised the brand.
        </p>
      </section>

      {/* Role & Tools */}
      <section className="mb-12 grid md:grid-cols-2 gap-6">
        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl mb-3">My Role</h3>
          <ul className="list-disc list-inside text-[#d9d0bf] space-y-2">
            <li>Designed printables: posters, flyers, banners.</li>
            <li>Created the motion logo animation for digital intros and social.</li>
            <li>Extended the visual system across applications and templates.</li>
          </ul>
        </div>

        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl mb-3">Tools Used</h3>
          <p className="text-[#d9d0bf]">After Effects, Adobe Illustrator, Adobe Photoshop</p>
        </div>
      </section>

      {/* Process & Execution */}
      <section id="process" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Process &amp; Execution</h2>

        <div className="grid gap-6">
          {/* Motion Logo Animation */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6 space-y-4">
  <div>
    <h4 className="font-clash text-lg mb-2">Motion Logo Animation</h4>
    <p className="text-[#d9d0bf] text-sm leading-relaxed">
      Transformed the static logo into a fluid animation — adding timing, flow, 
      and transitions to highlight Qissa’s elegant, celebratory character.
    </p>
  </div>

  <div className="rounded-lg overflow-hidden bg-black border border-[#2b2b2b] flex items-center justify-center">
    {/* Replace with <video> or <iframe> if needed */}
    <img
      src="/images/qissa/logo.gif"
      alt="Qissa logo animation"
      className="w-full max-h-72 object-contain"
    />
  </div>
</div>


          {/* Printables & Event Collaterals */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">Printables & Event Collaterals</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">Designed posters, flyers, banners, and supporting materials. Ensured typography, color palette, and layout stayed true to the core identity while adapting across formats.</p>
            <div className="grid md:grid-cols-4 gap-4 mt-4">
              <img src="/images/qissa/1.png" alt="Poster 1" className="w-full object-cover rounded-md" />
              <img src="/images/qissa/2.png" alt="Poster 2" className="w-full object-cover rounded-md" />
              <img src="/images/qissa/3.png" alt="Banner" className="w-full object-cover rounded-md" />
              <img src="/images/qissa/4.png" alt="Banner" className="w-full object-cover rounded-md" />

            </div>
          </div>

          {/* Brand Consistency */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">Brand Consistency</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">Created templates and a quick usage guide so the team could reuse layouts while maintaining visual harmony across motion, print, and web.</p>

          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="mb-12 bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
        <h2 className="font-clash text-2xl mb-4">Outcome</h2>
        <ul className="list-disc list-inside text-[#d9d0bf] space-y-2">
          <li>Translated Qissa’s identity into motion and print successfully.</li>
          <li>Animated logo became central to Qissa’s digital presence and event intros.</li>
          <li>Templates and consistent application strengthened recognition across formats.</li>
        </ul>
      </section>

      

      {/* Closing */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">This project showed how motion can amplify a static brand — creating a memorable, repeatable intro and a flexible system for print and digital touchpoints.</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">Explore More Case Studies</Link>
          <a href="mailto:amnariyaskk@gmail.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">Let’s Collaborate</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">© {new Date().getFullYear()} Qissa — Motion & Brand Applications</footer>
    </div>
  );
}
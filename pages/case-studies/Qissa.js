import React from "react";
import Link from "next/link";

export default function QissaCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/case-studies" className="text-[#d9d0bf] hover:underline">Case Studies</Link>
        <span className="opacity-40">/</span>
        <span className="font-clash text-[#F5E8DD]">Qissa – Motion & Brand Applications</span>
      </nav>

      {/* Hero */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">Qissa – Motion & Brand Applications</h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Bringing Qissa’s wedding planning identity to life across motion, print, and branded touchpoints.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="#showcase" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">See Showcase</a>
            <a href="#process" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">View Process</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            {/* Placeholder for animated logo preview (GIF) */}
            <img src="/images/qissa/qissa-hero.gif" alt="Qissa animated logo" className="w-full h-56 object-contain rounded-md bg-black" />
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
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">Motion Logo Animation</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">Transformed the static logo into a fluid animation — adding timing, flow, and transitions to highlight Qissa’s elegant, celebratory character. Prepared versions for intros, event screens, and social posts.</p>
            <div className="rounded-md overflow-hidden bg-black border border-[#2b2b2b]">
              {/* Replace with video or GIF embed */}
              <img src="/images/qissa/qissa-logo-loop.gif" alt="Qissa logo animation" className="w-full object-contain" />
            </div>
          </div>

          {/* Printables & Event Collaterals */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">Printables & Event Collaterals</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">Designed posters, flyers, banners, and supporting materials. Ensured typography, color palette, and layout stayed true to the core identity while adapting across formats.</p>
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <img src="/images/qissa/poster-1.png" alt="Poster 1" className="w-full h-36 object-cover rounded-md" />
              <img src="/images/qissa/poster-2.png" alt="Poster 2" className="w-full h-36 object-cover rounded-md" />
              <img src="/images/qissa/banner.png" alt="Banner" className="w-full h-36 object-cover rounded-md" />
            </div>
          </div>

          {/* Brand Consistency */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">Brand Consistency</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">Created templates and a quick usage guide so the team could reuse layouts while maintaining visual harmony across motion, print, and web.</p>
            <div className="flex gap-4">
              <div className="bg-[#0f0f0f] p-3 rounded-md border border-[#2a2a2a]">Template A</div>
              <div className="bg-[#0f0f0f] p-3 rounded-md border border-[#2a2a2a]">Template B</div>
              <div className="bg-[#0f0f0f] p-3 rounded-md border border-[#2a2a2a]">Template C</div>
            </div>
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

      {/* Showcase */}
      <section id="showcase" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">What to Showcase</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <h4 className="font-clash text-lg mb-3">Logo Animation</h4>
            <div className="rounded-md overflow-hidden bg-black border border-[#2b2b2b]">
              <img src="/images/qissa/qissa-logo-loop.gif" alt="logo animation" className="w-full object-contain" />
            </div>
          </div>

          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <h4 className="font-clash text-lg mb-3">Poster & Flyer Mockups</h4>
            <div className="grid gap-3">
              <img src="/images/qissa/mockup-poster-a.png" alt="poster mockup" className="w-full h-40 object-cover rounded-md" />
              <img src="/images/qissa/mockup-flyer.png" alt="flyer mockup" className="w-full h-40 object-cover rounded-md" />
            </div>
          </div>

          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <h4 className="font-clash text-lg mb-3">Event Collaterals</h4>
            <div className="grid gap-3">
              <img src="/images/qissa/mockup-banner.png" alt="banner mockup" className="w-full h-40 object-cover rounded-md" />
              <img src="/images/qissa/mockup-social.png" alt="social mockup" className="w-full h-40 object-cover rounded-md" />
            </div>
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">This project showed how motion can amplify a static brand — creating a memorable, repeatable intro and a flexible system for print and digital touchpoints.</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">Explore More Case Studies</Link>
          <a href="mailto:your@email.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">Let’s Collaborate</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">© {new Date().getFullYear()} Qissa — Motion & Brand Applications</footer>
    </div>
  );
}
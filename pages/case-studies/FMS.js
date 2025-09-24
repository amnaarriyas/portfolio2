import React from "react";
import Link from "next/link";

export default function FixMyStoreCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/case-studies" className="text-[#d9d0bf] hover:underline">Case Studies</Link>
        <span className="opacity-40">/</span>
        <span className="font-clash text-[#F5E8DD]">FixMyStore – CRO Analysis Tool</span>
      </nav>

      {/* Hero */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">FixMyStore – CRO Analysis Tool</h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Designed during my role at Conversion AB, FixMyStore helps e-commerce brands identify and fix conversion-blocking design issues in a simple, engaging, and visual way.
          </p>
          <div className="mt-6 flex gap-3">
            <a href="#" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md font-medium">Try FixMyStore</a>
            <a href="#" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">View Live Demo</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/fixmystore-hero.png" alt="FixMyStore mockup" className="w-full h-56 object-cover rounded-md" />
          </div>
        </div>
      </header>

      {/* Overview */}
      <section className="mb-10">
        <h2 className="font-clash text-2xl mb-3">Overview</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          As Product Designer at Conversion AB, I created FixMyStore to make CRO understandable and actionable for brands who felt overwhelmed by jargon.
        </p>
        <blockquote className="mt-4 border-l-4 border-[#f5e8dd] pl-4 italic text-[#d9d0bf]">
          “FixMyStore turned complex CRO principles into simple, engaging design lessons for non-technical audiences.”
        </blockquote>
      </section>

      {/* Challenge */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-4">The Challenge</h2>
        <ul className="list-disc list-inside text-[#d9d0bf] space-y-2 max-w-prose">
          <li>CRO was often seen as jargon-heavy and abstract.</li>
          <li>Brands struggled to understand why product/cart/collection pages underperformed.</li>
          <li>There was a need for a clear, visual, interactive way to explain issues.</li>
        </ul>
      </section>

      {/* Solution */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">The Solution — Making CRO Simple & Visual</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h3 className="font-clash text-lg mb-2">Website Analysis</h3>
            <p className="text-[#d9d0bf]">Automatic detection of UX and design issues on key pages.</p>
          </div>
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h3 className="font-clash text-lg mb-2">Before/After Redesigns</h3>
            <p className="text-[#d9d0bf]">Clear comparisons showing how design decisions improve conversions.</p>
          </div>
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h3 className="font-clash text-lg mb-2">CRO Education</h3>
            <p className="text-[#d9d0bf]">Explained trust, clarity, and urgency with simple visual storytelling.</p>
          </div>
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h3 className="font-clash text-lg mb-2">Poster Series</h3>
            <p className="text-[#d9d0bf]">Breakdowns of strong vs. weak design across core e-commerce flows.</p>
          </div>
        </div>
      </section>

      {/* Poster Series */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Poster Series Spotlight</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {["product", "cart", "collection", "home"].map((poster) => (
            <div key={poster} className="rounded-lg overflow-hidden bg-[#111] border border-[#F5E8DD]/10">
              <img src={`/images/fixmystore-${poster}.png`} alt={`${poster} poster`} className="w-full h-40 object-cover" />
              <div className="p-2 text-center text-sm text-[#d9d0bf] capitalize">{poster} page</div>
            </div>
          ))}
        </div>
      </section>

      {/* Impact */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Impact & Outcomes</h2>
        <ul className="text-[#d9d0bf] space-y-2">
          <li><strong className="text-[#f5e8dd]">Adopted</strong> as Conversion AB’s signature client pitch tool.</li>
          <li><strong className="text-[#f5e8dd]">Simplified</strong> CRO for non-technical audiences.</li>
          <li><strong className="text-[#f5e8dd]">Helped</strong> clients achieve higher conversions via design adoption.</li>
        </ul>
      </section>

      {/* Branding */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Branding & Identity</h2>
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <p className="text-[#d9d0bf]">I designed the FixMyStore logo and visual system to make the tool approachable yet professional.</p>
          </div>
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/fixmystore-logo.png" alt="FixMyStore logo" className="w-full h-32 object-contain" />
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">
            This project showed me how to package complex CRO concepts into visual, interactive narratives that make optimization accessible to everyone.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">Explore More Case Studies</Link>
          <a href="mailto:your@email.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">Let’s Collaborate</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">
        © {new Date().getFullYear()} FixMyStore – CRO Analysis Tool
      </footer>
    </div>
  );
}

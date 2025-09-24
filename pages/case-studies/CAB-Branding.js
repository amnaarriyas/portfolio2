import React from "react";
import Link from "next/link";

export default function ConversionABBrandIdentity() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/case-studies" className="text-[#d9d0bf] hover:underline">Case Studies</Link>
        <span className="opacity-40">/</span>
        <span className="font-clash text-[#F5E8DD]">Conversion AB – Brand Identity</span>
      </nav>

      {/* Hero Section */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">Conversion AB – Brand Identity</h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            “Rebranding CRO to be simple, engaging, and relatable.”
          </p>

          <div className="mt-6 flex gap-4 flex-wrap">
            <div className="bg-[#f5e8dd] text-black px-3 py-1 rounded-md font-semibold">Role: Product Designer (UI/UX)</div>
            <div className="bg-[#f5e8dd] text-black px-3 py-1 rounded-md font-semibold">Focus: Logo Rebranding, Brand Identity, Interactive Storytelling</div>
          </div>

          <div className="mt-6 flex gap-3">
            <a href="https://your-framer-link.com" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">View Interactive Site</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/brand-hero.png" alt="New logo & interactive site" className="w-full h-56 object-cover rounded-md" />
          </div>
        </div>
      </header>

      {/* Challenge */}
      <section className="mb-10">
        <h2 className="font-clash text-2xl mb-3">Challenge</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          CRO is often seen as jargon-heavy. We needed a brand identity and an interactive way to show how it works in real-world terms.
        </p>
        <div className="mt-4">
          <img src="/images/brand-before-after.png" alt="Old vs new logo" className="w-full max-w-lg rounded-md border" />
        </div>
      </section>

      {/* Solution */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-4">Solution</h2>
        <div className="space-y-6 text-[#d9d0bf] max-w-prose">
          <div>
            <h3 className="font-semibold">Logo & Identity</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Redesigned logo → modern, bold, and trustworthy</li>
              <li>Defined colors, typography, and visual tone</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold">Interactive Framer Site</h3>
            <ul className="list-disc list-inside mt-2 space-y-1">
              <li>Scroll-based storytelling with animations</li>
              <li>Step-by-step CRO journey visualization</li>
              <li>Made CRO feel simple, engaging, and relatable</li>
            </ul>
          </div>
        </div>
        <div className="mt-6">
          <a href="https://your-framer-link.com" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">View the Interactive Framer Site</a>
        </div>
      </section>

      {/* Process */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-4">Process</h2>
        <p className="text-[#d9d0bf] max-w-prose">Discovery → Moodboards → Logo concepts → Final system. Framer prototypes → Iterations → Final animated narrative.</p>
      </section>

      {/* Outcome */}
      <section className="mb-12 bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
        <h2 className="font-clash text-2xl mb-4">Outcome</h2>
        <ul className="list-disc list-inside text-[#d9d0bf] space-y-2">
          <li>Used internally and in client conversations</li>
          <li>Helped non-technical and business audiences understand CRO</li>
          <li>Strengthened Conversion AB’s positioning as transparent and growth-driven</li>
        </ul>
      </section>

      {/* Visual Showcase */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Visual Showcase</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <img src="/images/logo-evolution.png" alt="Logo evolution" className="rounded-md border" />
          <img src="/images/brand-system.png" alt="Brand system colors & typography" className="rounded-md border" />
          <img src="/images/framer-preview.png" alt="Framer site preview" className="rounded-md border" />
        </div>
        <div className="mt-6">
          <a href="https://your-framer-link.com" target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">Visit the Interactive Framer Site</a>
        </div>
      </section>

      {/* Reflection / Closing */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">“This project taught me how to translate complex concepts into simple, compelling narratives through design and interaction.”</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">Explore More Case Studies</Link>
          <a href="mailto:your@email.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">Let’s Collaborate</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">
        © {new Date().getFullYear()} Conversion AB — Brand Identity
      </footer>
    </div>
  );
}

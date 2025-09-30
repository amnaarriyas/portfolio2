import React from "react";
import Link from "next/link";

export default function KanchivaramCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex flex-wrap items-center gap-2 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <span>Kanchivaram Sarees</span>
      </nav>

      {/* Hero */}
      <header className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center mb-12">
        <div className="lg:col-span-2">
          <h1 className="font-clash text-3xl sm:text-4xl md:text-5xl leading-tight">
            Kanchivaram Sarees – E-Commerce Website
          </h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Blending luxury heritage with modern online shopping — bringing silk, craft and trust to the web.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a href="https://kanchivaram.in/" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium w-full sm:w-auto text-center">
              Visit Store
            </a>
            <a href="#process" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] w-full sm:w-auto text-center">
              See Process
            </a>
          </div>
        </div>

        <div className="lg:block hidden">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img
              src="/images/kanchi/hero.png"
              alt="Kanchivaram hero mockup"
              className="w-full h-auto object-cover rounded-md"
            />
          </div>
        </div>
      </header>

      {/* Context */}
      <section className="mb-12">
        <h2 className="font-clash text-2xl mb-3">Context</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          The goal was to translate the rich heritage of Kanchivaram sarees into an elegant, trustworthy e-commerce experience. We focused on product storytelling, high-quality imagery, and a checkout flow that reduces friction while conveying luxury.
        </p>
        <div className="mt-6">
          <blockquote className="border-l-4 border-[#F5E8DD]/30 pl-4 italic text-[#d9d0bf] max-w-prose">
            “The challenge was to bring the heritage of Kanchivaram Sarees into a smooth, trustworthy online shopping experience.”
          </blockquote>
        </div>
      </section>

      {/* My Role */}
      <section className="mb-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {[
          { title: "End-to-end design & development" },
          { title: "UX flow & product styling" },
          { title: "WordPress + WooCommerce setup" },
        ].map((card, i) => (
          <div key={i} className="bg-[#1c1c1c] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <p className="font-clash text-[#f8eedc]">{card.title}</p>
          </div>
        ))}
      </section>

      {/* Process & Execution */}
      <section id="process" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Process & Execution</h2>
        <div className="grid gap-6">
          {/* UX Planning */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">a. UX Planning</h4>
            <p className="text-[#d9d0bf] text-sm mb-3">
              Mapped the primary user journey: Homepage → Category → Product → Checkout. Focused on filters, product storytelling, visual zoom and trust signals to improve conversion.
            </p>
            <div className="flex gap-3 flex-wrap text-[#d9d0bf] text-sm">
              {["Filters", "High-res imagery", "Reviews", "Trust badges"].map((tag, i) => (
                <div key={i} className="bg-[#0f0f0f] px-3 py-2 rounded-md">
                  {tag}
                </div>
              ))}
            </div>
          </div>

          {/* WordPress Development */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">b. WordPress Development</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">
              Implemented WooCommerce with a custom theme tailored for luxury e-commerce. Integrated payment gateways, review systems and performance optimizations for large images.
            </p>
          </div>

          {/* Visual Identity */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">c. Visual Identity</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">
              Developed a palette inspired by silk and gold, chose type pairings for elegance & legibility, and created UI patterns that highlight textile detail.
            </p>
            <div className="flex gap-4 flex-wrap items-center">
              <div className="w-24 h-16 rounded-md bg-gradient-to-r from-[#c8a15b] to-[#f3e6c9] border" />
              <div className="w-24 h-16 rounded-md bg-gradient-to-r from-[#0E2100] to-[#0E3111] border" />
              <div className="w-24 h-16 rounded-md bg-[#f5e8dd] border" />
            </div>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="mb-12 bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
        <h2 className="font-clash text-2xl mb-4">Outcome</h2>
        <ul className="list-disc list-inside text-[#d9d0bf] space-y-2">
          <li>Delivered a fully functional WordPress + WooCommerce site.</li>
          <li>Improved product discoverability with structured categories and filters.</li>
          <li>Streamlined checkout flow reduced friction and drop-offs.</li>
          <li>Expanded the brand’s digital presence with richer storytelling.</li>
        </ul>
      </section>

      {/* Showcase */}
      <section id="showcase" className="mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((n) => (
            <div key={n} className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
              <img
                src={`/images/kanchi/${n}.png`}
                className="w-full aspect-[4/3] object-cover rounded-md"
                alt={`Showcase ${n}`}
              />
            </div>
          ))}
        </div>
      </section>

      {/* Closing */}
      <section className="mt-8 mb-20 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">
            This project taught how to balance heritage aesthetics with modern e-commerce patterns — preserving craft while creating a performant shopping experience.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row md:flex-col gap-3">
          <Link
            href="/case-studies"
            className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium flex-1"
          >
            Explore More Case Studies
          </Link>
          <a
            href="mailto:your@email.com"
            className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center flex-1"
          >
            Let’s Collaborate
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">
        © {new Date().getFullYear()} Kanchivaram Sarees — E-Commerce Website
      </footer>
    </div>
  );
}

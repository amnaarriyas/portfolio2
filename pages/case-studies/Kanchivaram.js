import React from "react";
import Link from "next/link";

export default function KanchivaramCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/case-studies" className="text-[#d9d0bf] hover:underline">Case Studies</Link>
        <span className="opacity-40">/</span>
        <span className="font-clash text-[#F5E8DD]">Kanchivaram Sarees – E-Commerce Website</span>
      </nav>

      {/* Hero */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-12">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">Kanchivaram Sarees – E-Commerce Website</h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Blending luxury heritage with modern online shopping — bringing silk, craft and trust to the web.
          </p>

          <div className="mt-6 flex gap-3">
            <a href="#showcase" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">View Showcase</a>
            <a href="#process" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">See Process</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/kanchi/hero-collage.png" alt="Kanchivaram hero mockup" className="w-full h-56 object-cover rounded-md" />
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
      <section className="mb-12 grid md:grid-cols-3 gap-6">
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

        {/* UX Planning */}
        <div className="grid gap-6 mb-6">
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">a. UX Planning</h4>
            <p className="text-[#d9d0bf] text-sm mb-3">Mapped the primary user journey: Homepage → Category → Product → Checkout. Focused on filters, product storytelling, visual zoom and trust signals to improve conversion.</p>
            <div className="flex gap-3 flex-wrap text-[#d9d0bf] text-sm">
              <div className="bg-[#0f0f0f] px-3 py-2 rounded-md">Filters</div>
              <div className="bg-[#0f0f0f] px-3 py-2 rounded-md">High-res imagery</div>
              <div className="bg-[#0f0f0f] px-3 py-2 rounded-md">Reviews</div>
              <div className="bg-[#0f0f0f] px-3 py-2 rounded-md">Trust badges</div>
            </div>
          </div>

          {/* WordPress Development */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">b. WordPress Development</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">Implemented WooCommerce with a custom theme tailored for luxury e-commerce. Integrated payment gateways, review systems and performance optimizations for large images.</p>
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <img src="/images/kanchi/category-filter.png" alt="Category filter" className="w-full h-36 object-cover rounded-md" />
              <img src="/images/kanchi/payment-screen.png" alt="Payment screen" className="w-full h-36 object-cover rounded-md" />
              <img src="/images/kanchi/reviews.png" alt="Reviews" className="w-full h-36 object-cover rounded-md" />
            </div>
          </div>

          {/* Visual Identity */}
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-6">
            <h4 className="font-clash text-lg mb-2">c. Visual Identity</h4>
            <p className="text-[#d9d0bf] text-sm mb-4">Developed a palette inspired by silk and gold, chose type pairings for elegance & legibility, and created UI patterns that highlight textile detail.</p>
            <div className="flex gap-4 items-center">
              <div className="w-28 h-16 rounded-md bg-gradient-to-r from-[#c8a15b] to-[#f3e6c9] border" />
              <div className="w-28 h-16 rounded-md bg-[#f5e8dd] border" />
              <img src="/images/kanchi/moodboard.png" alt="Moodboard" className="h-16 rounded-md object-cover" />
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
        <h2 className="font-clash text-2xl mb-6">What to Showcase</h2>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <h4 className="font-clash text-lg mb-3">Homepage</h4>
            <img src="/images/kanchi/homepage.png" alt="Homepage" className="w-full h-40 object-cover rounded-md" />
          </div>

          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <h4 className="font-clash text-lg mb-3">Product Detail</h4>
            <img src="/images/kanchi/product.png" alt="Product page" className="w-full h-40 object-cover rounded-md" />
          </div>

          <div className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl p-4">
            <h4 className="font-clash text-lg mb-3">Checkout Flow</h4>
            <img src="/images/kanchi/checkout.png" alt="Checkout" className="w-full h-40 object-cover rounded-md" />
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">This project taught how to balance heritage aesthetics with modern e-commerce patterns — preserving craft while creating a performant shopping experience.</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">Explore More Case Studies</Link>
          <a href="mailto:your@email.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">Let’s Collaborate</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">© {new Date().getFullYear()} Kanchivaram Sarees — E-Commerce Website</footer>
    </div>
  );
}
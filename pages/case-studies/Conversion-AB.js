import React from "react";
import Link from "next/link";

// Conversion AB - CRO Design Work page (single-file React component)
// Tailwind classes match the homepage theme provided by the user.

const clients = [
  {
    key: "face-shop-uae",
    title: "Face Shop UAE",
    problem: "Overwhelming product detail pages causing low add-to-cart rates.",
    solution:
      "Introduced clearer product hierarchy, high-contrast CTAs, and simplified mobile layout. Reduced cognitive load and improved action affordance.",
    beforeImg: "/images/clients/faceshop-before.png",
    afterImg: "/images/clients/faceshop-after.png",
  },
  {
    key: "superpanda",
    title: "Superpanda",
    problem: "Unclear product discovery and a confusing category flow.",
    solution:
      "Restructured category navigation, added quick filters and persistent cart preview to improve discovery and retention.",
    beforeImg: "/images/clients/superpanda-before.png",
    afterImg: "/images/clients/superpanda-after.png",
  },
  {
    key: "waterscience",
    title: "WaterScience",
    problem: "Low trust signals on product pages for high-ticket items.",
    solution:
      "Added trust badges, clear warranty & delivery info, and product comparison helpers to increase confidence.",
    beforeImg: "/images/clients/waterscience-before.png",
    afterImg: "/images/clients/waterscience-after.png",
  },
  {
    key: "care-n-cure",
    title: "Care n Cure Qatar",
    problem: "High checkout abandonments due to long forms and unclear costs.",
    solution:
      "Streamlined checkout to 2-step flow, showed transparent shipping/tax breakdown, and introduced guest checkout.",
    beforeImg: "/images/clients/caren-cure-before.png",
    afterImg: "/images/clients/caren-cure-after.png",
  },
  {
    key: "sitteer",
    title: "Sitteer",
    problem: "Homepage not converting — unclear value proposition.",
    solution:
      "Reworked hero messaging, introduced social proof modules and concise CTAs; created focused landing flows for campaigns.",
    beforeImg: "/images/clients/sitteer-before.png",
    afterImg: "/images/clients/sitteer-after.png",
  },
  {
    key: "emper-perfumes",
    title: "Emper Perfumes",
    problem: "Product images & descriptions weren't optimized for mobile shoppers.",
    solution:
      "Optimized image loading, improved copy hierarchy, and added scent notes/usage tips to increase engagement.",
    beforeImg: "/images/clients/emper-before.png",
    afterImg: "/images/clients/emper-after.png",
  },
];

function Step({ number, title, children }) {
  return (
    <div className="flex gap-4 items-start">
      <div className="min-w-[36px] min-h-[36px] rounded-full bg-[#f5e8dd] text-black font-semibold flex items-center justify-center">
        {number}
      </div>
      <div>
        <h4 className="font-clash text-xl text-[#f8eedc]">{title}</h4>
        <p className="text-sm text-[#d9d0bf] max-w-prose mt-1">{children}</p>
      </div>
    </div>
  );
}

function ClientMiniCase({ client }) {
  return (
    <article className="bg-[#111111] border border-[#F5E8DD]/10 rounded-2xl overflow-hidden shadow p-6 flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-1/3 flex-shrink-0">
        {/* image placeholders - replace with next/image for optimization */}
        <div className="grid grid-cols-2 gap-2">
          <img src={client.beforeImg} alt={`${client.title} before`} className="w-full h-28 object-cover rounded-md border" />
          <img src={client.afterImg} alt={`${client.title} after`} className="w-full h-28 object-cover rounded-md border" />
        </div>
      </div>

      <div className="flex-1">
        <h3 className="font-clash text-2xl text-[#F5E8DD]">{client.title}</h3>
        <dl className="mt-3 text-[#d9d0bf]">
          <dt className="font-semibold">Problem</dt>
          <dd className="mb-3">{client.problem}</dd>
          <dt className="font-semibold">Solution</dt>
          <dd>{client.solution}</dd>
        </dl>

        <div className="mt-4 flex gap-3">
          <Link href={`#${client.key}`} className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">View details</Link>
        </div>
      </div>
    </article>
  );
}

export default function ConversionABCaseStudy() {
  return (
    <div className="min-h-screen w-full font-sans text-[#f8eedc] relative bg-black bg-gradient-to-b from-[#000000] via-[#0f0f0f] to-[#292929] p-6 md:p-12">
      {/* Breadcrumb / top nav */}
      <nav className="flex items-center gap-4 text-sm mb-8">
        <Link href="/" className="text-[#d9d0bf] hover:underline">Home</Link>
        <span className="opacity-40">/</span>
        <Link href="/case-studies" className="text-[#d9d0bf] hover:underline">Case Studies</Link>
        <span className="opacity-40">/</span>
        <span className="font-clash text-[#F5E8DD]">Conversion AB – CRO Design Work</span>
      </nav>

      {/* Hero */}
      <header className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center mb-10">
        <div className="md:col-span-2">
          <h1 className="font-clash text-4xl md:text-5xl leading-tight">Conversion AB – CRO Design Work</h1>
          <p className="mt-4 text-[#d9d0bf] max-w-2xl">
            Redesigning e-commerce platforms for higher conversions. Focused on user-centered, persuasive and data-backed design decisions across product pages, checkout and funnels.
          </p>

          <div className="mt-6 flex gap-4 items-center">
            <div className="bg-[#f5e8dd] text-black px-3 py-1 rounded-md font-semibold">Role: Product Designer (UI/UX)</div>
            <div className="text-sm text-[#d9d0bf]">Focus: CRO-driven E-commerce Redesigns</div>
          </div>

          <div className="mt-6 flex gap-3">
            <a href="#process" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">See process</a>
            <a href="#clients" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">View client work</a>
          </div>
        </div>

        <div className="hidden md:block">
          {/* Hero mockup collage placeholder */}
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/case-hero-collage.png" alt="collage" className="w-full h-56 object-cover rounded-md" />
          </div>
        </div>
      </header>

      {/* Context */}
      <section className="mb-10">
        <h2 className="font-clash text-2xl mb-3">Context</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          At Conversion AB, I led multiple e-commerce redesigns with a clear focus: improving conversion rates through quick experiments, heuristic improvements and research-backed redesigns. Projects ranged from quick wins shipped in sprints to full funnel redesigns with A/B testing and analytics instrumentation.
        </p>
      </section>

      {/* Role & Responsibilities */}
      <section className="mb-10 grid md:grid-cols-2 gap-6">
        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl">My Role & Responsibilities</h3>
          <ul className="mt-4 list-inside list-disc text-[#d9d0bf] space-y-2">
            <li>Conducted UX / CRO audits for client websites</li>
            <li>Identified pain points & funnel drop-offs using analytics</li>
            <li>Designed CRO-focused redesigns for homepage, PDP, checkout & nav</li>
            <li>Collaborated with analytics & dev teams to test solutions</li>
          </ul>
        </div>

        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl">Tools & Methods</h3>
          <p className="mt-3 text-[#d9d0bf]">Google Analytics / GA4, Hotjar, Optimizely / VWO, Figma, Jira, and lightweight user testing.</p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mb-12">
        <h2 className="font-clash text-2xl mb-4">The CRO Design Process</h2>

        <div className="grid gap-6">
          <Step number={1} title="Audit & Insights">
            Usability review, funnel analytics, session recordings and heuristic evaluation to find quick wins and deeper issues.
          </Step>

          <Step number={2} title="Hypothesis Building">
            Define measurable hypotheses (e.g. "Make primary CTA more prominent will increase add-to-cart rate by X%"), identify success metrics and instrumentation needs.
          </Step>

          <Step number={3} title="Redesign">
            Low-fi wireframes → high-fidelity UI in Figma. Design system tokens used for rapid variants. Focus on clarity, hierarchy and persuasive elements.
          </Step>

          <Step number={4} title="Test & Iterate">
            A/B experiments with analytics tracking, collect results, iterate and roll out winners. Low-risk feature flags for phased rollouts.
          </Step>
        </div>

        <p className="mt-6 text-sm text-[#d9d0bf]">*Visualize this as a timeline or flow graphic in your final portfolio — a simple horizontal stepper works well.*</p>
      </section>

      {/* Client Showcase */}
      <section id="clients" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Client Redesigns (Showcase)</h2>

        <div className="grid gap-6">
          {clients.map((c) => (
            <ClientMiniCase key={c.key} client={c} />
          ))}
        </div>
      </section>

      {/* Key Takeaways */}
      <section className="mb-12 bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
        <h2 className="font-clash text-2xl">Key Takeaways</h2>
        <ul className="mt-4 list-disc list-inside text-[#d9d0bf] space-y-2">
          <li>Designed CRO improvements across <strong>6+</strong> e-commerce platforms.</li>
          <li>Consistently improved usability, trust and engagement through focused design changes.</li>
          <li>Proved impact with measurable A/B results and analytics-driven decision making.</li>
        </ul>
      </section>

      {/* Closing Section */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">This project helped me refine the ability to align design with measurable business outcomes — showing how focused design can directly impact revenue and user satisfaction.</p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">Explore More Case Studies</Link>
          <a href="mailto:your@email.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">Let’s Collaborate</a>
        </div>
      </section>

      {/* Footer small */}
      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">
        © {new Date().getFullYear()} Conversion AB — CRO Design Work
      </footer>
    </div>
  );
}
import React from "react";
import Link from "next/link";

const clients = [
  {
    key: "face-shop-uae",
    title: "The Face Shop UAE",
    problem: "Product detail pages felt overwhelming, leading to low add-to-cart rates.",
    solution:
      "Redesigned the product hierarchy, introduced high-contrast CTAs, and simplified the mobile layout — reducing cognitive load and making purchase actions more intuitive.",
    afterImg: "/images/Cab-Cl/TFS.png",
  },
  {
    key: "superpanda",
    title: "Superpanda",
    problem: "Shoppers struggled with product discovery due to unclear category flows.",
    solution:
      "Restructured navigation, added quick filters, and implemented a persistent cart preview — enabling easier discovery and smoother retention.",
    afterImg: "/images/Cab-Cl/Superpanda.png",
  },
  {
    key: "waterscience",
    title: "WaterScience",
    problem: "High-value items lacked trust signals, reducing buyer confidence.",
    solution:
      "Introduced trust badges, clear warranty & delivery details, and comparison helpers — strengthening credibility and conversion confidence.",
    afterImg: "/images/Cab-Cl/waterscience.png",
  },
  {
    key: "care-n-cure",
    title: "Care n Cure Qatar",
    problem: "Checkout abandonment was high due to long forms and unclear costs.",
    solution:
      "Streamlined checkout into a 2-step flow, added transparent shipping/tax breakdown, and enabled guest checkout — cutting friction at the final step.",
    beforeImg: "/images/clients/caren-cure-before.png",
    afterImg: "/images/clients/caren-cure-after.png",
  },
  {
    key: "sitteer",
    title: "Sitteer",
    problem: "Homepage lacked a clear value proposition and failed to drive conversions.",
    solution:
      "Redesigned the hero messaging, added social proof modules, and created focused landing flows with concise CTAs to better communicate value.",
    beforeImg: "/images/clients/sitteer-before.png",
    afterImg: "/images/clients/sitteer-after.png",
  },
  {
    key: "emper-perfumes",
    title: "Emper Perfumes",
    problem: "Product visuals and descriptions weren’t optimized for mobile shoppers.",
    solution:
      "Enhanced image loading, refined copy hierarchy, and added scent notes/usage tips — boosting mobile engagement and purchase intent.",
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
        <div className="grid grid-cols-1 gap-2">
          <img src={client.afterImg} alt={`${client.title} after`} className="w-full object-cover rounded-md border" />
        </div>
      </div>

      <div className="flex-1">
        <h3 className="font-clash text-2xl text-[#F5E8DD]">{client.title}</h3>
        <dl className="mt-3 text-[#d9d0bf]">
          <dt className="font-semibold">Challenge</dt>
          <dd className="mb-3">{client.problem}</dd>
          <dt className="font-semibold">Approach</dt>
          <dd>{client.solution}</dd>
        </dl>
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
            Transforming e-commerce platforms into higher-converting experiences.  
            Focused on user-centered, persuasive, and data-backed redesigns across product pages, checkout, and entire funnels.
          </p>

          <div className="mt-6 flex gap-4 items-center">
            <div className="text-sm text-[#d9d0bf]">Role: Product Designer (UI/UX)</div>
            <div className="text-sm text-[#d9d0bf]">Focus: CRO-driven E-commerce Redesigns</div>
          </div>

          <div className="mt-6 flex gap-3">
            <a href="#process" className="px-4 py-2 bg-[#f5e8dd] text-black rounded-md font-medium">See process</a>
            <a href="#clients" className="px-4 py-2 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD]">Browse client work</a>
          </div>
        </div>

        <div className="hidden md:block">
          <div className="rounded-2xl bg-[#111111] p-4 border border-[#F5E8DD]/10 shadow-lg">
            <img src="/images/case-hero-collage.png" alt="collage" className="w-full h-56 object-cover rounded-md" />
          </div>
        </div>
      </header>

      {/* Context */}
      <section className="mb-10">
        <h2 className="font-clash text-2xl mb-3">Context</h2>
        <p className="text-[#d9d0bf] max-w-prose">
          At Conversion AB, I led e-commerce redesigns with a clear mission:  
          boost conversions through rapid experiments, heuristic improvements, and research-backed design.  
          Projects ranged from quick wins to full-funnel transformations supported by A/B testing and analytics.
        </p>
      </section>

      {/* Role & Responsibilities */}
      <section className="mb-10 grid md:grid-cols-2 gap-6">
        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl">My Role & Responsibilities</h3>
          <ul className="mt-4 list-inside list-disc text-[#d9d0bf] space-y-2">
            <li>Conducted UX & CRO audits for e-commerce websites</li>
            <li>Identified pain points & funnel drop-offs using analytics</li>
            <li>Redesigned homepages, product pages, checkout flows, and navigation</li>
            <li>Worked with dev & analytics teams to validate solutions via A/B tests</li>
          </ul>
        </div>

        <div className="bg-[#0e0e0e] border border-[#F5E8DD]/10 rounded-2xl p-6">
          <h3 className="font-clash text-xl">Tools & Methods</h3>
          <p className="mt-3 text-[#d9d0bf]">
            Google Analytics / GA4, Hotjar, Optimizely / VWO, Figma, Jira, and lightweight user testing.
          </p>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="mb-12">
        <h2 className="font-clash text-2xl mb-4">The CRO Design Process</h2>

        <div className="grid gap-6">
          <Step number={1} title="Audit & Insights">
            Usability reviews, funnel analytics, and session recordings revealed friction points and opportunities.
          </Step>
          <Step number={2} title="Hypothesis Building">
            Defined measurable hypotheses, success metrics, and instrumentation to validate design changes.
          </Step>
          <Step number={3} title="Redesign">
            Created wireframes and high-fidelity UI in Figma, focusing on clarity, hierarchy, and persuasion.
          </Step>
          <Step number={4} title="Test & Iterate">
            Ran A/B experiments, analyzed results, and scaled winning solutions via phased rollouts.
          </Step>
        </div>
      </section>

      {/* Client Showcase */}
      <section id="clients" className="mb-12">
        <h2 className="font-clash text-2xl mb-6">Client Redesigns</h2>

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
          <li>Delivered CRO improvements across <strong>6+ e-commerce platforms</strong>.</li>
          <li>Improved usability, trust, and engagement through focused design changes.</li>
          <li>Validated impact with measurable A/B testing and analytics insights.</li>
        </ul>
      </section>

      {/* Closing Section */}
      <section className="mt-8 mb-20 grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h3 className="font-clash text-2xl">Reflection</h3>
          <p className="mt-3 text-[#d9d0bf] max-w-prose">
            This work strengthened my ability to connect design with measurable business outcomes —  
            showing how thoughtful design can directly influence revenue and customer satisfaction.
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/case-studies" className="px-5 py-3 bg-[#f5e8dd] text-black rounded-md text-center font-medium">
            Explore More Case Studies
          </Link>
          <a href="mailto:your@email.com" className="px-5 py-3 border border-[#F5E8DD]/20 rounded-md text-[#F5E8DD] text-center">
            Let’s Collaborate
          </a>
        </div>
      </section>

      <footer className="pt-8 pb-20 text-sm text-[#bfb3a0]">
        © {new Date().getFullYear()} Conversion AB — CRO Design Work
      </footer>
    </div>
  );
}

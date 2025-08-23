import Link from "next/link";

export default function ProjectOne() {
  return (
    <div className="p-8 max-w-3xl mx-auto text-gray-100 bg-gray-900 min-h-screen">
      <Link href="/case-studies" className="text-blue-400 hover:underline">
        ← Back to Case Studies
      </Link>

      <h1 className="text-3xl font-bold mt-4">Project One</h1>
      <p className="mt-4 text-lg">
        This project was about redesigning a web platform with a focus on user
        experience. Tools used: Figma, Photoshop, and Next.js.
      </p>

      <h2 className="text-2xl font-semibold mt-8">Process</h2>
      <p className="mt-2">
        I started with research, moved on to wireframes, then built high-fidelity
        designs...
      </p>

      <h2 className="text-2xl font-semibold mt-8">Outcome</h2>
      <p className="mt-2">
        The final design increased conversion rates by 20% and improved usability.
      </p>
    </div>
  );
}

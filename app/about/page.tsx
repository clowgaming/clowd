import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About | Clowd',
  description: 'Clowd is a streetwear brand built on minimal design, quality fabric, and limited drops. Our story and values.',
  openGraph: { title: 'About | Clowd' },
  twitter: { card: 'summary', title: 'About | Clowd' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 md:px-6 md:py-20">
      <h1 className="text-3xl font-semibold text-clowd-text md:text-4xl">
        About Clowd
      </h1>

      <div className="mt-10 space-y-8 text-clowd-muted">
        <p className="text-lg leading-relaxed">
          Clowd started with a simple idea: streetwear doesn’t need to shout. We focus on clean cuts, solid fabrics, and pieces that work every day. No logos for the sake of it—just design that holds up.
        </p>
        <p className="leading-relaxed">
          We drop in small batches. That keeps quality high and waste low. When something sells out, we restock when it makes sense—not to fill shelves, but to get the right pieces to people who want them.
        </p>
        <h2 className="text-xl font-semibold text-clowd-text">Values</h2>
        <ul className="list-inside list-disc space-y-2">
          <li>Quality over quantity</li>
          <li>Minimal design, maximum wear</li>
          <li>Transparent materials and processes</li>
        </ul>
        <h2 className="text-xl font-semibold text-clowd-text">Founder note</h2>
        <p className="leading-relaxed">
          &ldquo;I wanted clothes I could wear every day without thinking about it. That’s what we’re building with Clowd—pieces that fit your life, not the other way around.&rdquo;
          <br />
          <span className="mt-2 block text-clowd-text">— Founder, Clowd</span>
        </p>
      </div>
    </div>
  );
}

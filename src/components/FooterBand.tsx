export function FooterBand() {
  return (
    <section id="contact" className="min-h-[110px] bg-panel px-5 py-8" aria-label="Contact teaser">
      <div className="mx-auto flex max-w-[1120px] flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold uppercase text-white">Start Your Custom Order</h2>
          <p className="mt-1 font-sans text-sm text-white/65">Private sourcing, restoration, and build consultation.</p>
        </div>
        <a href="mailto:orders@example.com" className="watch-focus-ring w-fit border border-white/20 px-5 py-3 font-sans text-sm uppercase tracking-wide text-white transition hover:border-gold-400 hover:text-gold-300">
          Contact Workshop
        </a>
      </div>
    </section>
  );
}

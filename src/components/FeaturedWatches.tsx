import { featuredProducts } from '../data/products';
import { ProductCard } from './ProductCard';

export function FeaturedWatches() {
  return (
    <section id="featured" className="bg-ink px-5 pb-10 pt-2 sm:pb-16 lg:px-9">
      <div className="mx-auto max-w-[1140px]">
        <div className="mb-8 text-center">
          <h2 className="font-display text-[32px] font-bold uppercase tracking-[-0.03em] text-white">
            Featured Watches
          </h2>
          <div className="mx-auto mt-2 h-[2px] w-28 bg-gold-400" />
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a href="#featured" className="watch-focus-ring border border-gold-400 px-5 py-3 font-display text-[18px] font-bold uppercase text-white transition hover:bg-gold-400">
            View All Watches
          </a>
        </div>
      </div>
    </section>
  );
}

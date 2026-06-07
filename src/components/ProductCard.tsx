import type { Product } from '../types/product';
import { WatchImage } from './WatchImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(product.price);

  return (
    <article className="group bg-panel p-4 transition duration-300 hover:-translate-y-1 hover:shadow-glow">
      <a href="#featured" className="watch-focus-ring block" aria-label={`View ${product.name}`}>
        <div className="flex h-[230px] items-center justify-center overflow-hidden">
          <WatchImage alt={product.name} className="max-h-[270px]" imageClassName="transition duration-500 group-hover:scale-105" />
        </div>
        <h3 className="mt-3 font-display text-[18px] font-bold leading-tight text-white">
          {product.name}
        </h3>
        <p className="mt-1 font-sans text-[14px] text-gold-400">{formattedPrice}</p>
      </a>
    </article>
  );
}

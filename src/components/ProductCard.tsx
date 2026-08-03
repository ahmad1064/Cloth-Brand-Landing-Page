import type { Product } from '../types';

interface ProductCardProps {
  product: Product;
  inverted?: boolean;
  onAddToCart: (product: Product) => void;
  onBuyNow: (product: Product) => void;
}

export function ProductCard({ product, inverted, onAddToCart, onBuyNow }: ProductCardProps) {
  return (
    <article
      className={`group flex flex-col overflow-hidden rounded-[2rem] border border-white/10 transition hover:-translate-y-1 hover:shadow-glow ${
        inverted ? 'bg-slate-900' : 'bg-white'
      }`}
    >
      <div className="relative overflow-hidden">
        <img src={product.image} alt={product.name} className="h-[420px] w-full object-cover transition duration-700 group-hover:scale-105" />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-4 text-white">
          <p className="text-sm uppercase tracking-[0.35em] text-red-500">{product.category}</p>
        </div>
      </div>
      <div className={`flex flex-1 flex-col justify-between p-6 ${inverted ? 'text-white' : 'text-slate-950'}`}>
        <div className="space-y-3">
          <h3 className="text-2xl font-semibold">{product.name}</h3>
          <p className={`text-sm leading-6 ${inverted ? 'text-slate-300' : 'text-slate-600'}`}>{product.description}</p>
          <p className={`text-2xl font-semibold ${inverted ? 'text-white' : 'text-slate-950'}`}>{product.price}</p>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onAddToCart(product)}
            className="rounded-full border border-red-600 bg-red-600 px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] text-white transition hover:bg-red-700"
          >
            Add to Cart
          </button>
          <button
            type="button"
            onClick={() => onBuyNow(product)}
            className={`rounded-full border px-4 py-3 text-sm font-semibold uppercase tracking-[0.2em] transition ${
              inverted ? 'border-white/20 bg-white/5 text-white hover:border-white hover:bg-white/10' : 'border-slate-300 bg-slate-100 text-slate-950 hover:border-slate-400 hover:bg-slate-200'
            }`}
          >
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

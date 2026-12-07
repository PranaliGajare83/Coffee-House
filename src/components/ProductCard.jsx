import { Plus } from 'lucide-react';
import { useState } from 'react';
import BeverageIllustration from './BeverageIllustration';

export default function ProductCard({ product, onSelectProduct, onQuickAdd }) {
  const [imgError, setImgError] = useState(false);

  const showImage = Boolean(product.image) && !imgError;

  return (
    <article className="group flex flex-col overflow-hidden rounded-xl border border-[#1A1A1A]/10 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 4:3 Media Container */}
      <button
        type="button"
        onClick={() => onSelectProduct(product)}
        className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-[#EBE6DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241]"
        aria-label={`View details for ${product.name}`}
      >
        {showImage ? (
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <BeverageIllustration variant={product.illustration} name={product.name} />
        )}
      </button>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5">
        {/* Zero-Pill Unboxed Metadata */}
        <div className="flex items-center gap-2 text-xs font-medium text-[#57534E]">
          <span>{product.category}</span>
          <span aria-hidden="true">·</span>
          <span className="tabular-nums">{product.calories} kcal</span>
        </div>

        <button
          type="button"
          onClick={() => onSelectProduct(product)}
          className="mt-1.5 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241]"
        >
          <h3 className="font-display text-lg font-semibold leading-snug text-[#1A1A1A] transition-colors group-hover:text-[#006241]">
            {product.name}
          </h3>
        </button>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-[#57534E]">
          {product.shortNote}
        </p>

        {/* Price & Actions Row */}
        <div className="mt-5 flex items-center justify-between border-t border-[#1A1A1A]/8 pt-4">
          <div className="flex flex-col">
            <span className="text-xs text-[#57534E]">Tall from</span>
            <span className="tabular-nums text-base font-semibold text-[#1A1A1A]">
              ₹{product.price}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onSelectProduct(product)}
              className="min-h-[40px] cursor-pointer rounded-lg border border-[#1A1A1A]/15 px-3 py-2 text-xs font-medium whitespace-nowrap text-[#1A1A1A] transition-colors hover:bg-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241]"
            >
              Details
            </button>
            <button
              type="button"
              onClick={() => onQuickAdd(product)}
              aria-label={`Add ${product.name} to bag`}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-lg bg-[#006241] px-3.5 py-2 text-xs font-medium whitespace-nowrap text-white transition-colors hover:bg-[#004C32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}

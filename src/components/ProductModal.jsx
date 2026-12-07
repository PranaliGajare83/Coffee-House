import { Check, Minus, Plus, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { MILK_OPTIONS, SIZE_OPTIONS } from '../data/menuData';
import BeverageIllustration from './BeverageIllustration';

export default function ProductModal({ product, onClose, onAddToCart }) {
  const [selectedSize, setSelectedSize] = useState(SIZE_OPTIONS[0].id);
  const [selectedMilk, setSelectedMilk] = useState(MILK_OPTIONS[0]);
  const [quantity, setQuantity] = useState(1);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setSelectedSize(SIZE_OPTIONS[0].id);
    setSelectedMilk(MILK_OPTIONS[0]);
    setQuantity(1);
    setImgError(false);
  }, [product]);

  useEffect(() => {
    if (!product) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const sizeObj = SIZE_OPTIONS.find((s) => s.id === selectedSize) || SIZE_OPTIONS[0];
  const unitPrice = product.price + sizeObj.delta;
  const lineTotal = unitPrice * quantity;
  const showImage = Boolean(product.image) && !imgError;

  const handleConfirmAdd = () => {
    onAddToCart({
      product,
      size: selectedSize,
      milk: selectedMilk,
      unitPrice,
      quantity,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1A1A1A]/55 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-[#F7F5F0] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white/90 text-[#1A1A1A] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241]"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Media Column */}
          <div className="relative aspect-[4/3] w-full bg-[#EBE6DC] md:aspect-auto md:min-h-[420px]">
            {showImage ? (
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <BeverageIllustration variant={product.illustration} name={product.name} />
            )}
          </div>

          {/* Purchase Module Column */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#57534E]">
                <span>{product.category}</span>
                <span aria-hidden="true">·</span>
                <span>{product.roast}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.calories} kcal</span>
              </div>

              <h2
                id="product-modal-title"
                className="font-display mt-2 text-2xl font-semibold leading-tight text-[#1E3932]"
              >
                {product.name}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                {product.description}
              </p>

              <p className="mt-3 text-xs text-[#57534E]">
                Key craft notes: {product.ingredients.join(' · ')}
              </p>

              {/* Size Selection */}
              <div className="mt-6">
                <span className="block text-xs font-semibold tracking-wide text-[#1A1A1A]">
                  Cup Size
                </span>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {SIZE_OPTIONS.map((size) => {
                    const active = selectedSize === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setSelectedSize(size.id)}
                        className={`min-h-[44px] cursor-pointer rounded-lg border px-2 py-2 text-center text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241] ${
                          active
                            ? 'border-[#006241] bg-[#006241] text-white'
                            : 'border-[#1A1A1A]/15 bg-white text-[#1A1A1A] hover:border-[#006241]/50'
                        }`}
                      >
                        <div className="whitespace-nowrap">{size.id}</div>
                        <div className={`tabular-nums text-[11px] ${active ? 'text-white/85' : 'text-[#57534E]'}`}>
                          ₹{product.price + size.delta}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Milk / Base Selection */}
              <div className="mt-5">
                <label
                  htmlFor="milk-select"
                  className="block text-xs font-semibold tracking-wide text-[#1A1A1A]"
                >
                  Milk &amp; Base Preference
                </label>
                <select
                  id="milk-select"
                  value={selectedMilk}
                  onChange={(event) => setSelectedMilk(event.target.value)}
                  className="mt-2 min-h-[42px] w-full cursor-pointer rounded-lg border border-[#1A1A1A]/15 bg-white px-3 py-2 text-sm text-[#1A1A1A] focus:border-[#006241] focus:outline-none"
                >
                  {MILK_OPTIONS.map((milk) => (
                    <option key={milk} value={milk}>
                      {milk}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Quantity & Add to Cart Bar */}
            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#1A1A1A]/10 pt-5">
              <div className="flex items-center rounded-lg border border-[#1A1A1A]/15 bg-white">
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#1A1A1A] transition-colors hover:bg-[#EBE6DC]/60 disabled:opacity-40"
                  disabled={quantity <= 1}
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="tabular-nums w-9 text-center text-sm font-semibold text-[#1A1A1A]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((prev) => Math.min(20, prev + 1))}
                  aria-label="Increase quantity"
                  className="flex h-11 w-11 cursor-pointer items-center justify-center text-[#1A1A1A] transition-colors hover:bg-[#EBE6DC]/60"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleConfirmAdd}
                className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg bg-[#006241] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004C32] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">Add to Bag · ₹{lineTotal}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

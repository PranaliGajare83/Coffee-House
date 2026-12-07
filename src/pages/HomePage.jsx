import { ArrowRight, Sparkles } from 'lucide-react';
import { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { HERO_IMAGE, MENU_ITEMS } from '../data/menuData';

export default function HomePage({ onNavigate, onSelectProduct, onQuickAdd }) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [promoImgError, setPromoImgError] = useState(false);

  const featuredProducts = MENU_ITEMS.filter((item) => item.featured).slice(0, 3);
  const promoMatcha = MENU_ITEMS.find((item) => item.id === 'ceremonial-matcha-latte');

  const scrollToFeatured = () => {
    const el = document.getElementById('featured-selection');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div>
      {/* Section 1: Storefront Hero Split */}
      <section className="bg-[#1E3932] text-[#F7F5F0]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch lg:grid-cols-12">
          {/* Copy Column */}
          <div className="flex flex-col justify-center px-4 py-14 sm:px-6 lg:col-span-6 lg:px-8 lg:py-20">
            <p className="text-xs font-medium tracking-wide text-[#D4E9E2]">
              Autumn &amp; Winter Roast · Handcrafted Daily
            </p>
            <h1
              className="font-display mt-4 max-w-xl font-semibold leading-[1.08] tracking-tight text-white"
              style={{
                fontSize: 'clamp(2.25rem, 4vw, 3.65rem)',
                textWrap: 'balance',
              }}
            >
              Crafted espresso, steeped slow for your daily ritual.
            </h1>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-[#F7F5F0]/85">
              Explore small-batch Arabica espresso, 20-hour cold brews, blended frappuccinos, and ceremonial teas—personalized to your cup and saved seamlessly in your bag.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#006241] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#00754A] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={scrollToFeatured}
                className="inline-flex min-h-[46px] cursor-pointer items-center whitespace-nowrap rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Order Now
              </button>
            </div>
          </div>

          {/* Visual Column */}
          <div className="relative min-h-[280px] bg-[#162C26] sm:min-h-[380px] lg:col-span-6 lg:min-h-[500px]">
            {!heroImgError ? (
              <img
                src={HERO_IMAGE}
                alt="Freshly poured espresso latte on a deep green and cream artisan coffee bar"
                referrerPolicy="no-referrer"
                onError={() => setHeroImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-[#162C26] p-8 text-center">
                <p className="font-display text-2xl text-[#D4E9E2]">
                  Verdant Roast Espresso Bar
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Section 2: Featured Products */}
      <section id="featured-selection" className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col items-start justify-between gap-4 border-b border-[#1A1A1A]/10 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#006241]">Barista Signatures</p>
            <h2 className="font-display mt-1 text-3xl font-semibold tracking-tight text-[#1E3932]">
              Featured Favorites
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-[#006241] transition-colors hover:text-[#004C32]"
          >
            <span>View Full Menu</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      </section>

      {/* Section 3: Promotional & Rewards Spotlight */}
      <section className="bg-[#EBE6DC]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-stretch lg:grid-cols-12">
          <div className="relative aspect-[4/3] w-full bg-[#E1DBD0] lg:col-span-5 lg:aspect-auto">
            {promoMatcha?.image && !promoImgError ? (
              <img
                src={promoMatcha.image}
                alt="Iced Ceremonial Matcha Latte swirled with chilled milk"
                referrerPolicy="no-referrer"
                onError={() => setPromoImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-8">
                <Sparkles className="h-10 w-10 text-[#006241]" />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-center px-4 py-12 sm:px-8 lg:col-span-7 lg:px-14 lg:py-16">
            <p className="text-xs font-medium text-[#006241]">
              Sample Loyalty Program · Verdant Stars
            </p>
            <h2
              className="font-display mt-2 max-w-xl text-3xl font-semibold leading-tight text-[#1E3932]"
              style={{ textWrap: 'balance' }}
            >
              Every handcrafted cup brings complimentary perks closer.
            </h2>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#57534E]">
              Explore how our sample loyalty system awards 2 Stars per ₹100 spent—unlocking complimentary oat milk upgrades, handcrafted espresso pours, and seasonal tasting flights.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('rewards')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#1E3932] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#006241]"
              >
                <span>Explore Rewards</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              {promoMatcha && (
                <button
                  type="button"
                  onClick={() => onSelectProduct(promoMatcha)}
                  className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#1A1A1A]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#F7F5F0]"
                >
                  Try Ceremonial Matcha
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

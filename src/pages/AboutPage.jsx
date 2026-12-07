import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { HERO_IMAGE } from '../data/menuData';

const CRAFT_PILLARS = [
  {
    index: '01.',
    title: 'Small-Batch Sourcing',
    body: 'We spotlight high-elevation Arabica harvests from Chikmagalur, Colombia, and Ethiopia—selected for balanced acidity, roasted cocoa notes, and clean sweetness.',
  },
  {
    index: '02.',
    title: 'Precision Roast Profiles',
    body: 'Every bean batch is profiled across Blonde, Medium, and Dark roast curves so espresso pulls rich crema and cold brews steep smoothly for 20 hours.',
  },
  {
    index: '03.',
    title: 'Warm Third-Place Design',
    body: 'Inspired by classic coffeehouse hospitality, this storefront emphasizes calm typography, transparent INR pricing, and effortless customization.',
  },
];

export default function AboutPage({ onNavigate }) {
  const [storyImgError, setStoryImgError] = useState(false);

  return (
    <div>
      {/* Editorial Story Intro */}
      <section className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs font-medium text-[#006241]">
              Our Story · Unofficial Educational Clone
            </p>
            <h1
              className="font-display mt-3 font-semibold leading-tight text-[#1E3932]"
              style={{
                fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                textWrap: 'balance',
              }}
            >
              A digital coffeehouse crafted for learning and craft.
            </h1>
            <p className="mt-5 text-base leading-relaxed text-[#57534E]">
              Verdant Roast is a Starbucks-inspired coffee shop web application created as a third-year BSc IT academic portfolio project. The project demonstrates component-based frontend engineering, responsive grid systems, client-side state management, and LocalStorage persistence.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
              All branding, beverage names, and INR menu prices are designed strictly for educational demonstration and carry no affiliation with Starbucks Corporation.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('menu')}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#006241] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004C32]"
              >
                <span>Browse the Menu</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('rewards')}
                className="inline-flex min-h-[44px] cursor-pointer items-center whitespace-nowrap rounded-lg border border-[#1A1A1A]/20 bg-white px-5 py-2.5 text-sm font-semibold text-[#1A1A1A] transition-colors hover:bg-[#EBE6DC]/50"
              >
                View Sample Rewards
              </button>
            </div>
          </div>

          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#EBE6DC] lg:col-span-6 lg:aspect-auto lg:min-h-[420px]">
            {!storyImgError ? (
              <img
                src={HERO_IMAGE}
                alt="Barista crafting espresso behind the coffee bar"
                referrerPolicy="no-referrer"
                onError={() => setStoryImgError(true)}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full items-center justify-center p-8 text-center">
                <span className="font-display text-2xl text-[#1E3932]">
                  Verdant Roast Roastery
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Three Craft Pillars */}
      <section className="bg-[#EBE6DC] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="border-b border-[#1A1A1A]/10 pb-6">
            <p className="text-xs font-medium text-[#006241]">Roastery Standards</p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[#1E3932]">
              From Bean to Ceramic Cup
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-3">
            {CRAFT_PILLARS.map((pillar) => (
              <article
                key={pillar.index}
                className="rounded-xl border border-[#1A1A1A]/10 bg-white p-7"
              >
                <span className="tabular-nums font-display text-2xl font-semibold text-[#006241]">
                  {pillar.index}
                </span>
                <h3 className="font-display mt-3 text-xl font-semibold text-[#1E3932]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                  {pillar.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Academic Architecture Summary */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#1A1A1A]/10 bg-white p-8 sm:p-10">
          <h2 className="font-display text-2xl font-semibold text-[#1E3932]">
            BSc IT Portfolio Architecture
          </h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#57534E]">
            Built with React 19, JavaScript (ES6+), Vite, Tailwind CSS, and Lucide React icons. All menu data is decoupled from UI presentation components, and shopping bag state persists automatically in browser LocalStorage without external backends or payment gateways.
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-[#1A1A1A]/10 pt-6 sm:grid-cols-4">
            <div>
              <dt className="text-xs text-[#57534E]">Menu Offerings</dt>
              <dd className="tabular-nums font-display mt-1 text-2xl font-semibold text-[#1E3932]">
                10 Drinks
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">Categories</dt>
              <dd className="tabular-nums font-display mt-1 text-2xl font-semibold text-[#1E3932]">
                4 Families
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">State Persistence</dt>
              <dd className="font-display mt-1 text-2xl font-semibold text-[#1E3932]">
                LocalStorage
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#57534E]">Architecture</dt>
              <dd className="font-display mt-1 text-2xl font-semibold text-[#1E3932]">
                Frontend SPA
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </div>
  );
}

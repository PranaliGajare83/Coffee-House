import { ArrowRight, Check, Star } from 'lucide-react';
import { useState } from 'react';
import { MENU_ITEMS } from '../data/menuData';
import { REWARD_MILESTONES, REWARD_TIERS } from '../data/rewardsData';

export default function RewardsPage({ onNavigate, onSelectProduct }) {
  const [sampleSpend, setSampleSpend] = useState(1500);

  const estimatedStars = Math.floor((sampleSpend / 100) * 2);
  const unlockedTier = estimatedStars >= 250 ? 'Gold Reserve' : 'Green Member';

  const handlePreviewDrink = (drinkId) => {
    const match = MENU_ITEMS.find((item) => item.id === drinkId);
    if (match) {
      onSelectProduct(match);
    } else {
      onNavigate('menu');
    }
  };

  return (
    <div>
      {/* Promotional Banner */}
      <section className="bg-[#1E3932] text-[#F7F5F0]">
        <div className="mx-auto max-w-[1200px] px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-xs font-medium text-[#D4E9E2]">
                Sample Loyalty Framework · No Account Required
              </p>
              <h1
                className="font-display mt-3 font-semibold leading-tight text-white"
                style={{
                  fontSize: 'clamp(2.1rem, 3.8vw, 3.25rem)',
                  textWrap: 'balance',
                }}
              >
                Verdant Stars Rewards, explained clearly.
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#F7F5F0]/85">
                This educational loyalty guide illustrates how a coffee-house rewards program calculates Stars per Rupee spent and unlocks complimentary customizations and beverages—without requiring real user accounts or sign-in.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-[#006241] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#00754A]"
                >
                  <span>Order from Menu</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Interactive Sample Star Calculator */}
            <div className="rounded-2xl border border-white/15 bg-[#162C26] p-6 sm:p-8 lg:col-span-5">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-semibold text-white">
                  Sample Star Estimator
                </h2>
                <Star className="h-5 w-5 text-[#E3B567]" aria-hidden="true" />
              </div>
              <p className="mt-1 text-xs text-[#F7F5F0]/75">
                Rate: 2 Stars earned for every ₹100 ordered
              </p>

              <div className="mt-6">
                <div className="flex items-center justify-between text-sm">
                  <label htmlFor="spend-range" className="text-[#F7F5F0]/85">
                    Monthly Coffee Spend
                  </label>
                  <span className="tabular-nums font-semibold text-white">
                    ₹{sampleSpend.toLocaleString('en-IN')}
                  </span>
                </div>
                <input
                  id="spend-range"
                  type="range"
                  min={200}
                  max={15000}
                  step={100}
                  value={sampleSpend}
                  onChange={(event) => setSampleSpend(Number(event.target.value))}
                  className="mt-3 h-2 w-full cursor-pointer accent-[#006241]"
                />
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t border-white/15 pt-5">
                <div>
                  <span className="block text-xs text-[#F7F5F0]/70">Sample Stars</span>
                  <span className="tabular-nums mt-1 block font-display text-2xl font-semibold text-[#D4E9E2]">
                    {estimatedStars} Stars
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-[#F7F5F0]/70">Sample Tier</span>
                  <span className="mt-1 block font-display text-2xl font-semibold text-white">
                    {unlockedTier}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reward Redemption Milestones */}
      <section className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="border-b border-[#1A1A1A]/10 pb-6">
          <p className="text-xs font-medium text-[#006241]">Redemption Tiers</p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[#1E3932]">
            Sample Rewards You Can Unlock
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REWARD_MILESTONES.map((milestone) => (
            <div
              key={milestone.stars}
              className="flex flex-col justify-between rounded-xl border border-[#1A1A1A]/10 bg-white p-6"
            >
              <div>
                <p className="tabular-nums font-display text-2xl font-semibold text-[#006241]">
                  {milestone.stars} Stars
                </p>
                <h3 className="font-display mt-2 text-lg font-semibold text-[#1A1A1A]">
                  {milestone.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#57534E]">
                  {milestone.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handlePreviewDrink(milestone.sampleDrinkId)}
                className="mt-6 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#006241] transition-colors hover:text-[#004C32]"
              >
                <span>Preview Eligible Drink</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Membership Levels */}
      <section className="bg-[#EBE6DC] py-16">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl font-semibold text-[#1E3932]">
            Sample Membership Levels
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[#57534E]">
            A comparison of how sample member tiers progress across an annual cycle.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-7 md:grid-cols-2">
            {REWARD_TIERS.map((tier) => (
              <div
                key={tier.id}
                className="rounded-xl border border-[#1A1A1A]/10 bg-white p-7"
              >
                <div className="flex items-baseline justify-between gap-4 border-b border-[#1A1A1A]/10 pb-4">
                  <h3 className="font-display text-2xl font-semibold text-[#1E3932]">
                    {tier.name}
                  </h3>
                  <span className="tabular-nums text-xs font-semibold text-[#006241]">
                    {tier.starsRequired}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#57534E]">
                  {tier.summary}
                </p>
                <ul className="mt-5 space-y-2.5">
                  {tier.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2.5 text-sm text-[#1A1A1A]">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#006241]"
                        aria-hidden="true"
                      />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

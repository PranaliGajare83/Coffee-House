import { Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import ProductCard from '../components/ProductCard';
import { MENU_CATEGORIES, MENU_ITEMS } from '../data/menuData';

export default function MenuPage({ onSelectProduct, onQuickAdd }) {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCategory =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesQuery =
        query === '' ||
        item.name.toLowerCase().includes(query) ||
        item.shortNote.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, searchQuery]);

  const handleReset = () => {
    setSelectedCategory('All');
    setSearchQuery('');
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Header */}
      <div className="border-b border-[#1A1A1A]/10 pb-8">
        <p className="text-xs font-medium text-[#006241]">Beverage Catalog</p>
        <div className="mt-2 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl font-semibold tracking-tight text-[#1E3932] sm:text-4xl">
              Handcrafted Menu
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#57534E]">
              Filter by beverage family or search by flavor profile. Click any drink to customize cup size (Tall, Grande, Venti) and milk preference.
            </p>
          </div>
          <p className="tabular-nums text-sm font-medium text-[#57534E]">
            Showing {filteredProducts.length} of {MENU_ITEMS.length} beverages
          </p>
        </div>

        {/* Category Filter Tabs + Search Bar */}
        <div className="mt-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div
            role="tablist"
            aria-label="Beverage Categories"
            className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#EBE6DC] p-1.5"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] cursor-pointer whitespace-nowrap rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006241] sm:text-sm ${
                    isActive
                      ? 'bg-white text-[#006241] shadow-sm'
                      : 'text-[#1A1A1A]/75 hover:text-[#1A1A1A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              placeholder="Search coffee, matcha, chai..."
              aria-label="Search beverages by name"
              className="min-h-[44px] w-full rounded-xl border border-[#1A1A1A]/15 bg-white pl-10 pr-10 text-sm text-[#1A1A1A] placeholder:text-[#57534E]/75 focus:border-[#006241] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 inline-flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-[#57534E] hover:bg-[#F7F5F0] hover:text-[#1A1A1A]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Product Grid or Empty Search State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-9 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onSelectProduct={onSelectProduct}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-2xl border border-[#1A1A1A]/10 bg-white p-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#1E3932]">
            No matching beverages found
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
            Try clearing your search term or switching back to all beverage categories.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="mt-6 min-h-[44px] cursor-pointer rounded-lg bg-[#006241] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#004C32]"
          >
            Reset Filters
          </button>
        </div>
      )}
    </section>
  );
}

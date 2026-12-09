import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import { products, categoryLabels } from '@/features/products/catalog';
import type { ProductCategory } from '@/features/products/types';
import { ProductCard } from '@/components/product/product-card';
import { cn } from '@/lib/utils';

const categoryOptions: Array<{ label: string; value: 'all' | ProductCategory }> = [
  { label: 'All', value: 'all' },
  { label: 'Dresses', value: 'dresses' },
  { label: 'Tops', value: 'tops' },
  { label: 'Outerwear', value: 'outerwear' },
  { label: 'Shoes', value: 'shoes' },
  { label: 'Bags', value: 'bags' },
  { label: 'Accessories', value: 'accessories' },
];

const sortOptions = [
  { label: 'Featured', value: 'featured' },
  { label: 'Price: Low to high', value: 'price-asc' },
  { label: 'Price: High to low', value: 'price-desc' },
  { label: 'Top rated', value: 'rating' },
] as const;

type SortValue = (typeof sortOptions)[number]['value'];

function getCategoryFromSearch(value: string | null): 'all' | ProductCategory {
  if (
    value === 'dresses' ||
    value === 'tops' ||
    value === 'outerwear' ||
    value === 'shoes' ||
    value === 'bags' ||
    value === 'accessories'
  ) {
    return value;
  }

  return 'all';
}

function getSortFromSearch(value: string | null): SortValue {
  if (value === 'price-asc' || value === 'price-desc' || value === 'rating') {
    return value;
  }

  return 'featured';
}

export function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const selectedCategory = getCategoryFromSearch(searchParams.get('category'));
  const selectedSort = getSortFromSearch(searchParams.get('sort'));
  const selectedTag = searchParams.get('tag');
  const searchQuery = (searchParams.get('q') ?? '').trim().toLowerCase();

  const filteredProducts = useMemo(() => {
    const matchingProducts = products.filter((product) => {
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
      const matchesTag =
        selectedTag === null ||
        (selectedTag === 'new' && (product.tag === 'New' || product.tag === 'Trending')) ||
        (selectedTag !== 'new' && product.tag?.toLowerCase() === selectedTag);
      const matchesSearch =
        searchQuery.length === 0 ||
        product.name.toLowerCase().includes(searchQuery) ||
        product.description.toLowerCase().includes(searchQuery) ||
        product.category.toLowerCase().includes(searchQuery);

      return matchesCategory && matchesTag && matchesSearch;
    });

    const sortedProducts = [...matchingProducts];

    if (selectedSort === 'price-asc') {
      sortedProducts.sort((a, b) => {
        return a.priceInCents - b.priceInCents;
      });
    }

    if (selectedSort === 'price-desc') {
      sortedProducts.sort((a, b) => {
        return b.priceInCents - a.priceInCents;
      });
    }

    if (selectedSort === 'rating') {
      sortedProducts.sort((a, b) => {
        return b.rating - a.rating;
      });
    }

    return sortedProducts;
  }, [searchQuery, selectedCategory, selectedSort, selectedTag]);

  function updateParam(key: string, value: string) {
    const nextParams = new URLSearchParams(searchParams);

    if (value === '' || value === 'all' || value === 'featured') {
      nextParams.delete(key);
    } else {
      nextParams.set(key, value);
    }

    setSearchParams(nextParams);
  }

  function clearFilters() {
    setSearchParams({});
  }

  const pageTitle = selectedTag === 'new'
    ? 'New arrivals'
    : selectedCategory === 'all'
      ? 'Shop all'
      : categoryLabels[selectedCategory];

  const hasActiveFilters = selectedCategory !== 'all' || selectedTag !== null || searchQuery.length > 0;

  return (
    <div className="pb-20 md:pb-28">
      <section className="border-b border-black/5 bg-[#faf9f7]">
        <div className="container-page py-14 md:py-20">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-[#666666]">
            Stof Store Collection
          </p>
          <h1 className="mt-4 text-[40px] font-semibold leading-[1.05] tracking-[-0.04em] text-[#111111] sm:text-[56px]">
            {pageTitle}
          </h1>
          <p className="mt-5 max-w-[560px] text-base leading-8 text-[#666666]">
            Thoughtful pieces designed to look good, feel good, and stay with you season after season.
          </p>
        </div>
      </section>

      <div className="container-page pt-8 md:pt-10">
        <div className="flex flex-col gap-4 border-b border-black/5 pb-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 px-4 py-2.5 text-sm font-medium text-[#111111] hover:bg-black/[0.03] lg:hidden"
              onClick={() => {
                setIsFilterOpen((currentValue) => {
                  return !currentValue;
                });
              }}
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </button>
            <p className="text-sm text-[#666666]">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
            </p>
            {hasActiveFilters ? (
              <button
                type="button"
                className="inline-flex items-center gap-1 text-sm text-[#666666] underline decoration-black/20 underline-offset-4 hover:text-[#111111]"
                onClick={clearFilters}
              >
                Clear
                <X className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>

          <div className="flex items-center gap-3">
            <label htmlFor="sort" className="text-sm text-[#666666]">
              Sort by
            </label>
            <select
              id="sort"
              value={selectedSort}
              onChange={(event) => {
                updateParam('sort', event.target.value);
              }}
              className="h-11 rounded-full border border-black/10 bg-white px-4 pr-10 text-sm text-[#111111] outline-none focus:border-[#111111]"
            >
              {sortOptions.map((option) => {
                return (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="mt-8 grid gap-10 lg:grid-cols-[220px_1fr]">
          <aside className={cn('lg:block', isFilterOpen ? 'block' : 'hidden')}>
            <div className="sticky top-28">
              <p className="text-sm font-semibold text-[#111111]">Category</p>
              <div className="mt-4 flex flex-col gap-2">
                {categoryOptions.map((option) => {
                  const isActive = selectedCategory === option.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        updateParam('category', option.value);
                      }}
                      aria-pressed={isActive}
                      className={cn(
                        'flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2',
                        isActive
                          ? 'bg-[#111111] text-white'
                          : 'bg-transparent text-[#444444] hover:bg-black/[0.04] hover:text-[#111111]',
                      )}
                    >
                      <span>{option.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-10 border-t border-black/5 pt-8">
                <p className="text-sm font-semibold text-[#111111]">Search</p>
                <input
                  type="search"
                  value={searchParams.get('q') ?? ''}
                  onChange={(event) => {
                    updateParam('q', event.target.value);
                  }}
                  placeholder="Search products..."
                  className="mt-4 h-11 w-full rounded-full border border-black/10 bg-white px-4 text-sm outline-none focus:border-[#111111]"
                  aria-label="Search products"
                />
              </div>
            </div>
          </aside>

          <div>
            {filteredProducts.length === 0 ? (
              <div className="rounded-[24px] bg-[#faf9f7] px-6 py-16 text-center">
                <p className="text-xl font-semibold tracking-[-0.02em] text-[#111111]">
                  No products found
                </p>
                <p className="mt-3 text-sm leading-7 text-[#666666]">
                  Try a different category or clear your filters.
                </p>
                <button
                  type="button"
                  className="mt-6 inline-flex h-11 items-center justify-center rounded-full bg-[#111111] px-6 text-sm font-medium text-white transition-colors hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111111] focus-visible:ring-offset-2"
                  onClick={clearFilters}
                >
                  Clear filters
                </button>
              </div>
            ) : (
              <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
                {filteredProducts.map((product) => {
                  return <ProductCard key={product.id} product={product} />;
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';
import {
  CATEGORIES,
  COLLECTION_EXTENDED_IDS,
  COLLECTION_PRIMARY_IDS,
} from '../data/catalog';
import {
  CategorySlug,
  ColorTone,
  FabricFilter,
  FilterState,
  Product,
  SizeOption,
} from '../types';
import { EditorialImage } from './EditorialImage';

interface CollectionListingProps {
  products: Product[];
  wishlistIds: string[];
  filters: FilterState;
  onUpdateFilters: (next: Partial<FilterState>) => void;
  onResetFilters: () => void;
  onToggleWishlist: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
}

const LAYOUT_PATTERNS = [
  {
    wrapper: 'md:col-span-7',
    aspect: 'aspect-[4/5]',
  },
  {
    wrapper: 'md:col-span-5 md:mt-32',
    aspect: 'aspect-square',
  },
  {
    wrapper: 'md:col-span-4',
    aspect: 'aspect-[2/3]',
  },
  {
    wrapper: 'md:col-span-8 md:mt-16',
    aspect: 'aspect-[16/9]',
  },
  {
    wrapper: 'md:col-span-5',
    aspect: 'aspect-square',
  },
  {
    wrapper: 'md:col-span-7',
    aspect: 'aspect-[4/3]',
  },
];

export function CollectionListing({
  products,
  wishlistIds,
  filters,
  onUpdateFilters,
  onResetFilters,
  onToggleWishlist,
  onSelectProduct,
}: CollectionListingProps) {
  const [showExtended, setShowExtended] = useState(false);

  const orderedProducts = [
    ...COLLECTION_PRIMARY_IDS,
    ...(showExtended ? COLLECTION_EXTENDED_IDS : []),
  ]
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => Boolean(p));

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.size !== 'ALL' ||
    filters.color !== 'ALL' ||
    filters.fabric !== 'ALL' ||
    filters.search.trim().length > 0;

  const sourceList = hasActiveFilters ? products : orderedProducts;

  const filteredProducts = sourceList.filter((product) => {
    if (filters.category !== 'All' && product.category !== filters.category) {
      return false;
    }
    if (filters.size !== 'ALL' && !product.sizes.includes(filters.size)) {
      return false;
    }
    if (filters.color !== 'ALL' && product.colorTone !== filters.color) {
      return false;
    }
    if (filters.fabric !== 'ALL' && product.fabricGroup !== filters.fabric) {
      return false;
    }
    if (filters.search.trim().length > 0) {
      const q = filters.search.trim().toLowerCase();
      const matches =
        product.title.toLowerCase().includes(q) ||
        product.subtitle.toLowerCase().includes(q) ||
        product.material.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q);
      if (!matches) return false;
    }
    return true;
  });

  const cycleSize = () => {
    const order: Array<'ALL' | SizeOption> = ['ALL', 'XS', 'S', 'M', 'L'];
    const next = order[(order.indexOf(filters.size) + 1) % order.length];
    onUpdateFilters({ size: next });
  };

  const cycleColor = () => {
    const order: ColorTone[] = ['ALL', 'MONO', 'OBSIDIAN', 'IVORY'];
    const next = order[(order.indexOf(filters.color) + 1) % order.length];
    onUpdateFilters({ color: next });
  };

  const cycleFabric = () => {
    const order: FabricFilter[] = ['ALL', 'WOOL', 'SILK', 'COTTON', 'LEATHER'];
    const next = order[(order.indexOf(filters.fabric) + 1) % order.length];
    onUpdateFilters({ fabric: next });
  };

  return (
    <>
      <main className="pt-24 pb-44 max-w-screen-xl mx-auto px-6">
        {/* Editorial Header */}
        <section className="mb-12">
          <p className="font-label text-[0.6875rem] uppercase tracking-[0.2rem] text-outline mb-4">
            Collection 004 / L&apos;Essence
          </p>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <h1 className="font-headline text-5xl md:text-7xl max-w-2xl leading-tight text-balance">
              Quiet Elegance in Monochrome.
            </h1>

            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                className="self-start md:self-end font-label text-xs uppercase tracking-[0.18em] border-b border-primary pb-1 hover:opacity-65 transition-opacity whitespace-nowrap shrink-0"
              >
                Reset Filters
              </button>
            )}
          </div>

          {/* Interactive Category Switcher */}
          <div className="mt-10 flex items-center gap-6 overflow-x-auto no-scrollbar pb-2 border-b border-outline-variant/20">
            {(['All', ...CATEGORIES.map((c) => c.slug)] as CategorySlug[]).map(
              (cat) => {
                const active = filters.category === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onUpdateFilters({ category: cat })}
                    className={`pb-3 font-label text-xs uppercase tracking-[0.18em] whitespace-nowrap shrink-0 transition-colors border-b-2 -mb-[1px] ${
                      active
                        ? 'border-primary text-primary font-medium'
                        : 'border-transparent text-outline hover:text-primary'
                    }`}
                  >
                    {cat}
                  </button>
                );
              }
            )}
          </div>
        </section>

        {/* Asymmetrical Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border border-outline-variant/30 bg-surface-container-lowest px-6">
            <p className="font-headline text-2xl mb-3">
              No pieces match the current selection.
            </p>
            <p className="font-body text-sm text-on-surface-variant mb-8">
              Adjust your size, fabric, or color criteria to explore Collection 004.
            </p>
            <button
              type="button"
              onClick={onResetFilters}
              className="px-10 py-4 bg-primary text-on-primary-fixed font-label text-xs uppercase tracking-[0.25em] hover:bg-primary-container transition-colors"
            >
              Show All Pieces
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-20 md:gap-y-24 md:gap-x-12">
            {filteredProducts.map((product, index) => {
              const layout = LAYOUT_PATTERNS[index % LAYOUT_PATTERNS.length];
              const isWishlisted = wishlistIds.includes(product.id);

              return (
                <article
                  key={product.id}
                  onClick={() => onSelectProduct(product.id)}
                  className={`${layout.wrapper} group cursor-pointer`}
                >
                  <div className="relative bg-surface-container-lowest overflow-hidden">
                    <EditorialImage
                      src={product.primaryImage}
                      alt={product.title}
                      className={`w-full ${layout.aspect} object-cover grayscale transition-transform duration-700 group-hover:scale-105`}
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleWishlist(product.id);
                      }}
                      aria-label={
                        isWishlisted
                          ? `Remove ${product.title} from wishlist`
                          : `Save ${product.title} to wishlist`
                      }
                      className="absolute top-6 right-6 w-10 h-10 flex items-center justify-center bg-surface-container-lowest/85 glass hover:bg-surface-container-lowest transition-colors"
                    >
                      <span
                        className={`material-symbols-outlined text-xl ${
                          isWishlisted
                            ? 'material-symbols-filled text-primary'
                            : 'text-primary'
                        }`}
                      >
                        favorite
                      </span>
                    </button>
                  </div>

                  <div className="mt-8 flex justify-between items-start gap-4">
                    <div>
                      <h2 className="font-headline text-2xl group-hover:opacity-75 transition-opacity">
                        {product.title}
                      </h2>
                      <p className="font-label text-xs uppercase tracking-widest text-outline mt-1">
                        {product.subtitle}
                      </p>
                    </div>
                    <span className="font-body text-lg tabular-nums whitespace-nowrap shrink-0">
                      ${product.price.toLocaleString()}
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Pagination / Discover More */}
        {!hasActiveFilters && (
          <div className="mt-32 md:mt-40 mb-12 flex flex-col items-center">
            {!showExtended ? (
              <button
                type="button"
                onClick={() => setShowExtended(true)}
                className="px-12 py-5 bg-primary text-on-primary-fixed font-label text-xs uppercase tracking-[0.3em] transition-colors hover:bg-primary-container whitespace-nowrap"
              >
                Discover More
              </button>
            ) : (
              <div className="text-center space-y-4">
                <p className="font-label text-xs uppercase tracking-[0.25em] text-outline">
                  Viewing all {orderedProducts.length} curated pieces
                </p>
                <button
                  type="button"
                  onClick={() => setShowExtended(false)}
                  className="editorial-underline font-label text-xs uppercase tracking-[0.2em]"
                >
                  Collapse Archive
                </button>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Sticky Sleek Filter Bar */}
      <div className="fixed bottom-16 left-0 w-full z-40 bg-surface-container-lowest/90 glass border-t border-outline-variant/15 px-6 h-12 flex items-center justify-between overflow-x-auto no-scrollbar">
        <div className="max-w-screen-xl w-full mx-auto flex items-center justify-between gap-6">
          <div className="flex items-center space-x-6 md:space-x-8">
            <button
              type="button"
              onClick={cycleSize}
              className="flex items-center space-x-2 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
            >
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">
                Size:
              </span>
              <span className="font-label text-xs font-bold">{filters.size}</span>
              <span className="material-symbols-outlined text-xs">expand_more</span>
            </button>

            <button
              type="button"
              onClick={cycleColor}
              className="flex items-center space-x-2 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
            >
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">
                Color:
              </span>
              <span
                className={`w-3 h-3 border border-outline-variant ${
                  filters.color === 'IVORY'
                    ? 'bg-surface'
                    : filters.color === 'OBSIDIAN'
                      ? 'bg-black'
                      : 'bg-gradient-to-r from-black to-white'
                }`}
              />
              <span className="font-label text-xs font-bold">{filters.color}</span>
              <span className="material-symbols-outlined text-xs">expand_more</span>
            </button>

            <button
              type="button"
              onClick={cycleFabric}
              className="flex items-center space-x-2 hover:opacity-70 transition-opacity whitespace-nowrap shrink-0"
            >
              <span className="font-label text-[10px] uppercase tracking-widest text-outline">
                Fabric:
              </span>
              <span className="font-label text-xs font-bold">
                {filters.fabric === 'ALL' ? 'WOOL, SILK' : filters.fabric}
              </span>
              <span className="material-symbols-outlined text-xs">expand_more</span>
            </button>
          </div>

          <div className="hidden md:block shrink-0">
            <p className="font-label text-[0.6875rem] uppercase tracking-[0.2rem] text-primary tabular-nums whitespace-nowrap">
              {filteredProducts.length}{' '}
              {filteredProducts.length === 1 ? 'Item' : 'Items'} Found
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

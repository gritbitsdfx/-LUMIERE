import { useState } from 'react';
import { Product } from '../types';
import { EditorialImage } from './EditorialImage';

interface MyWishlistProps {
  items: Product[];
  onRemove: (productId: string) => void;
  onMoveToBag: (productId: string) => void;
  onSelectProduct: (productId: string) => void;
  onBrowseShop: () => void;
}

export function MyWishlist({
  items,
  onRemove,
  onMoveToBag,
  onSelectProduct,
  onBrowseShop,
}: MyWishlistProps) {
  const [visibleLimit, setVisibleLimit] = useState(4);
  const visibleItems = items.slice(0, visibleLimit);

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto">
      {/* Header Section */}
      <header className="mb-16">
        <p className="font-label text-[0.6875rem] uppercase tracking-[0.2em] text-outline mb-4">
          Curated Selection
        </p>
        <h1 className="font-headline text-5xl md:text-6xl italic leading-tight">
          Wishlist
        </h1>
      </header>

      {items.length === 0 ? (
        <div className="py-24 px-6 border border-outline-variant/25 bg-surface-container-lowest text-center">
          <h2 className="font-headline text-3xl mb-3">Your wishlist is empty.</h2>
          <p className="font-body text-sm text-on-surface-variant max-w-md mx-auto mb-8">
            Curate silhouettes from Collection 004 to revisit materials, sizing, and pairing notes.
          </p>
          <button
            type="button"
            onClick={onBrowseShop}
            className="bg-primary text-on-primary-fixed px-10 py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
          >
            Explore Collection
          </button>
        </div>
      ) : (
        <>
          {/* Wishlist Grid: Asymmetric Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-y-24 md:gap-x-12">
            {visibleItems.map((item, idx) => {
              const slot = idx % 4;

              if (slot === 0) {
                return (
                  <article key={item.id} className="md:col-span-7 group">
                    <div
                      onClick={() => onSelectProduct(item.id)}
                      className="relative overflow-hidden bg-surface-dim aspect-square mb-8 cursor-pointer"
                    >
                      <EditorialImage
                        src={item.primaryImage}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(item.id);
                        }}
                        aria-label={`Remove ${item.title} from wishlist`}
                        className="absolute top-6 right-6 p-3 bg-surface-container-lowest/85 backdrop-blur-sm hover:bg-surface-container-lowest transition-colors"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </button>
                    </div>
                    <div className="flex flex-col sm:flex-row justify-between items-start gap-6">
                      <div className="space-y-1">
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item.id)}
                          className="font-headline text-2xl text-left hover:opacity-70 transition-opacity"
                        >
                          {item.title}
                        </button>
                        <p className="font-label text-sm uppercase tracking-widest text-on-surface-variant">
                          {item.collectionLabel}
                        </p>
                        <p className="text-lg mt-4 font-light tabular-nums">
                          ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                      <div className="flex flex-col items-start sm:items-end gap-5">
                        <button
                          type="button"
                          onClick={() => onMoveToBag(item.id)}
                          className="bg-primary text-on-primary-fixed px-8 py-4 font-label text-xs uppercase tracking-widest transition-colors hover:bg-primary-container whitespace-nowrap"
                        >
                          Move to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="editorial-underline font-label text-[0.6875rem] uppercase tracking-widest"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              if (slot === 1) {
                return (
                  <article
                    key={item.id}
                    className="md:col-start-9 md:col-span-4 md:mt-12 group"
                  >
                    <div
                      onClick={() => onSelectProduct(item.id)}
                      className="relative overflow-hidden bg-surface-dim aspect-square mb-8 cursor-pointer"
                    >
                      <EditorialImage
                        src={item.primaryImage}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(item.id);
                        }}
                        aria-label={`Remove ${item.title} from wishlist`}
                        className="absolute top-4 right-4 p-2.5 bg-surface-container-lowest/85 backdrop-blur-sm hover:bg-surface-container-lowest transition-colors"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </button>
                    </div>
                    <div className="space-y-4">
                      <div>
                        <button
                          type="button"
                          onClick={() => onSelectProduct(item.id)}
                          className="font-headline text-xl text-left hover:opacity-70 transition-opacity"
                        >
                          {item.title}
                        </button>
                        <p className="text-base font-light tabular-nums mt-1">
                          ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onMoveToBag(item.id)}
                        className="w-full border-b border-outline-variant py-4 text-left flex justify-between items-center group/btn hover:border-primary transition-colors"
                      >
                        <span className="font-label text-xs uppercase tracking-widest">
                          Move to Bag
                        </span>
                        <span className="material-symbols-outlined transform group-hover/btn:translate-x-2 transition-transform">
                          arrow_forward
                        </span>
                      </button>
                    </div>
                  </article>
                );
              }

              if (slot === 2) {
                return (
                  <article key={item.id} className="md:col-span-5 md:-mt-16 group">
                    <div
                      onClick={() => onSelectProduct(item.id)}
                      className="relative overflow-hidden bg-surface-dim aspect-[4/5] mb-8 cursor-pointer"
                    >
                      <EditorialImage
                        src={item.primaryImage}
                        alt={item.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemove(item.id);
                        }}
                        aria-label={`Remove ${item.title} from wishlist`}
                        className="absolute top-6 right-6 p-3 bg-surface-container-lowest/85 backdrop-blur-sm hover:bg-surface-container-lowest transition-colors"
                      >
                        <span className="material-symbols-outlined">close</span>
                      </button>
                    </div>
                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.id)}
                        className="font-headline text-2xl text-left hover:opacity-70 transition-opacity"
                      >
                        {item.title}
                      </button>
                      <p className="text-lg font-light tabular-nums">
                        ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </p>
                      <div className="pt-6 flex gap-8 items-center">
                        <button
                          type="button"
                          onClick={() => onMoveToBag(item.id)}
                          className="editorial-underline font-label text-xs uppercase tracking-widest"
                        >
                          Add to Bag
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemove(item.id)}
                          className="text-outline hover:text-primary transition-colors font-label text-xs uppercase tracking-widest"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  </article>
                );
              }

              return (
                <article key={item.id} className="md:col-start-7 md:col-span-6 group">
                  <div
                    onClick={() => onSelectProduct(item.id)}
                    className="relative overflow-hidden bg-surface-dim aspect-square mb-8 cursor-pointer"
                  >
                    <EditorialImage
                      src={item.primaryImage}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onRemove(item.id);
                      }}
                      aria-label={`Remove ${item.title} from wishlist`}
                      className="absolute top-6 right-6 p-3 bg-surface-container-lowest/85 backdrop-blur-sm hover:bg-surface-container-lowest transition-colors"
                    >
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-t border-outline-variant/25 pt-8 gap-6">
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item.id)}
                        className="font-headline text-3xl text-left hover:opacity-70 transition-opacity"
                      >
                        {item.title}
                      </button>
                      <p className="font-label text-[0.6875rem] uppercase tracking-[0.2rem] text-outline mt-2">
                        {item.editionNote ?? item.subtitle}
                      </p>
                    </div>
                    <div className="sm:text-right">
                      <p className="text-2xl font-light mb-4 tabular-nums">
                        ${item.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                      </p>
                      <button
                        type="button"
                        onClick={() => onMoveToBag(item.id)}
                        className="bg-primary text-on-primary-fixed px-10 py-4 font-label text-xs uppercase tracking-widest hover:bg-primary-container transition-colors whitespace-nowrap"
                      >
                        Move to Bag
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination/Footer Context */}
          <div className="mt-28 md:mt-32 border-t border-outline-variant/20 pt-12 flex flex-col md:flex-row justify-between items-center gap-8">
            <p className="font-label text-xs uppercase tracking-[0.3em] text-outline tabular-nums">
              Viewing {visibleItems.length} of {items.length} items
            </p>
            {visibleLimit < items.length ? (
              <button
                type="button"
                onClick={() => setVisibleLimit((prev) => prev + 4)}
                className="editorial-underline font-label text-xs uppercase tracking-widest py-2"
              >
                Load More Saved Items
              </button>
            ) : (
              <button
                type="button"
                onClick={onBrowseShop}
                className="editorial-underline font-label text-xs uppercase tracking-widest py-2"
              >
                Continue Exploring Collection 004
              </button>
            )}
          </div>
        </>
      )}
    </main>
  );
}

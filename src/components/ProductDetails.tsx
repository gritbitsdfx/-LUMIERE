import { useEffect, useState } from 'react';
import { Product, SizeOption } from '../types';
import { EditorialImage } from './EditorialImage';

interface ProductDetailsProps {
  product: Product;
  relatedProducts: Product[];
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (productId: string, size: SizeOption) => void;
  onSelectProduct: (productId: string) => void;
  onOpenSizeGuide: () => void;
  onBackToShop: () => void;
}

export function ProductDetails({
  product,
  relatedProducts,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
  onSelectProduct,
  onOpenSizeGuide,
  onBackToShop,
}: ProductDetailsProps) {
  const [selectedSize, setSelectedSize] = useState<SizeOption>('S');
  const [justAdded, setJustAdded] = useState(false);

  useEffect(() => {
    setSelectedSize(product.sizes.includes('S') ? 'S' : product.sizes[0]);
    setJustAdded(false);
  }, [product.id, product.sizes]);

  const handleAdd = () => {
    onAddToBag(product.id, selectedSize);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const gallery = product.galleryImages;

  return (
    <main className="pt-20 pb-32 max-w-7xl mx-auto px-6">
      <div className="py-4 mb-4">
        <button
          type="button"
          onClick={onBackToShop}
          className="inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-[0.2em] text-outline hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Back to Collection
        </button>
      </div>

      {/* Editorial Layout: Product Detail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-16">
        {/* Product Gallery: Asymmetric Grid */}
        <div className="lg:col-span-7 space-y-12">
          <div className="relative aspect-[3/4] overflow-hidden bg-surface-dim">
            <EditorialImage
              src={gallery[0] ?? product.primaryImage}
              alt={`${product.title} editorial front view`}
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 ease-in-out"
            />
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div className="aspect-[4/5] overflow-hidden bg-surface-dim">
              <EditorialImage
                src={gallery[1] ?? product.primaryImage}
                alt={`${product.title} fabric detail`}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/5] overflow-hidden bg-surface-dim mt-12">
              <EditorialImage
                src={gallery[2] ?? product.primaryImage}
                alt={`${product.title} studio back detail`}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="aspect-[16/9] overflow-hidden bg-surface-dim">
            <EditorialImage
              src={gallery[3] ?? product.primaryImage}
              alt={`${product.title} lifestyle editorial`}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Information */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 self-start flex flex-col space-y-10">
          <div>
            <div className="flex justify-between items-start mb-4">
              <p className="font-label text-xs tracking-[0.2em] text-outline uppercase">
                {product.collectionLabel}
              </p>
              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={
                  isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                }
                className="w-10 h-10 -mr-2 flex items-center justify-center text-on-surface hover:text-error transition-colors"
              >
                <span
                  className={`material-symbols-outlined ${
                    isWishlisted ? 'material-symbols-filled text-primary' : ''
                  }`}
                >
                  favorite
                </span>
              </button>
            </div>
            <h1 className="font-headline text-5xl md:text-6xl mb-6 leading-tight text-balance">
              {product.title}
            </h1>
            <p className="font-label text-xl tracking-tight text-on-surface-variant tabular-nums">
              ${product.price.toFixed(2)}
            </p>
          </div>

          <div className="space-y-4">
            <p className="font-body text-sm leading-relaxed text-on-surface-variant max-w-md">
              {product.description}
            </p>
            <div className="pt-4 flex flex-col space-y-2">
              <div className="flex justify-between items-center py-4 border-b border-outline-variant/20">
                <span className="font-label text-[10px] uppercase tracking-[0.15em]">
                  Material
                </span>
                <span className="font-body text-sm italic">{product.material}</span>
              </div>
              <div className="flex justify-between items-center py-4 border-b border-outline-variant/20">
                <span className="font-label text-[10px] uppercase tracking-[0.15em]">
                  Origin
                </span>
                <span className="font-body text-sm">{product.origin}</span>
              </div>
            </div>
          </div>

          {/* Size Selector */}
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <span className="font-label text-[10px] uppercase tracking-[0.15em]">
                Select Size
              </span>
              <button
                type="button"
                onClick={onOpenSizeGuide}
                className="font-label text-[10px] underline underline-offset-4 uppercase tracking-[0.1em] text-outline hover:text-primary transition-colors"
              >
                Size Guide
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.sizes.map((size) => {
                const active = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`py-4 text-xs font-label border transition-all ${
                      active
                        ? 'bg-primary text-on-primary-fixed border-primary'
                        : 'bg-surface-container-lowest text-on-surface border-primary/15 hover:border-primary'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col space-y-4">
            <button
              type="button"
              onClick={handleAdd}
              className="w-full bg-primary text-on-primary-fixed py-6 px-8 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
            >
              {justAdded ? `Added Size ${selectedSize} to Bag` : 'Add to Bag'}
            </button>
            <p className="text-center font-label text-[10px] text-outline tracking-wider pt-2">
              Free express shipping on all curated orders.
            </p>
          </div>

          {/* Secondary Info Accents */}
          <div className="pt-8 space-y-2">
            <details className="group cursor-pointer">
              <summary className="list-none flex justify-between items-center py-4 border-t border-outline-variant/20">
                <span className="font-label text-[10px] uppercase tracking-[0.15em]">
                  Sustainability
                </span>
                <span className="material-symbols-outlined text-sm transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="pb-6 font-body text-xs text-on-surface-variant leading-relaxed">
                {product.sustainability}
              </div>
            </details>
            <details className="group cursor-pointer">
              <summary className="list-none flex justify-between items-center py-4 border-t border-outline-variant/20">
                <span className="font-label text-[10px] uppercase tracking-[0.15em]">
                  Care Instructions
                </span>
                <span className="material-symbols-outlined text-sm transition-transform group-open:rotate-180">
                  expand_more
                </span>
              </summary>
              <div className="pb-6 font-body text-xs text-on-surface-variant leading-relaxed">
                {product.care}
              </div>
            </details>
          </div>
        </div>
      </div>

      {/* Editorial Section: Related Items */}
      <section className="mt-32 md:mt-40">
        <h2 className="font-headline text-3xl mb-16 text-center">
          Complete the Look
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">
          {relatedProducts.map((rel, idx) => (
            <article
              key={rel.id}
              onClick={() => onSelectProduct(rel.id)}
              className={`space-y-4 group cursor-pointer ${
                idx === 1 ? 'mt-12 md:mt-0' : ''
              }`}
            >
              <div className="aspect-[3/4] overflow-hidden bg-surface-container">
                <EditorialImage
                  src={rel.primaryImage}
                  alt={rel.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-label text-[11px] uppercase tracking-wider group-hover:opacity-70 transition-opacity">
                  {rel.title}
                </h3>
                <p className="font-body text-sm text-outline tabular-nums">
                  ${rel.price.toFixed(2)}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}

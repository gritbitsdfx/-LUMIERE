import { CATEGORIES, EDITORIAL_FEATURE, HERO_MEDIA } from '../data/catalog';
import { CategorySlug } from '../types';
import { EditorialImage } from './EditorialImage';

interface HomeLookbookProps {
  onShopLook: () => void;
  onSelectCategory: (category: CategorySlug) => void;
  onSelectProduct: (productId: string) => void;
}

export function HomeLookbook({
  onShopLook,
  onSelectCategory,
  onSelectProduct,
}: HomeLookbookProps) {
  return (
    <main className="pt-16 pb-28">
      {/* Hero Section */}
      <section className="relative h-[85vh] min-h-[540px] w-full overflow-hidden bg-surface-dim">
        <EditorialImage
          src={HERO_MEDIA.image}
          alt="Seasonal Editorial Collection"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
        <div className="absolute inset-0 flex flex-col items-center justify-end pb-20 md:pb-24 text-center px-6">
          <h1 className="font-headline text-5xl md:text-7xl text-on-primary-fixed mb-8 leading-tight max-w-2xl text-balance">
            The Winter
            <br />
            Anthology
          </h1>
          <button
            type="button"
            onClick={onShopLook}
            className="bg-primary text-on-primary-fixed px-10 py-5 text-xs md:text-sm tracking-[0.2em] font-label uppercase hover:bg-primary-container transition-colors duration-200 whitespace-nowrap shrink-0"
          >
            {HERO_MEDIA.ctaLabel}
          </button>
        </div>
      </section>

      {/* Category Carousel */}
      <section className="mt-20 px-6 max-w-screen-xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-headline text-2xl">Collections</h2>
          <button
            type="button"
            onClick={() => onSelectCategory('All')}
            className="font-label text-xs tracking-widest border-b border-primary pb-1 hover:opacity-65 transition-opacity whitespace-nowrap shrink-0"
          >
            VIEW ALL
          </button>
        </div>

        <div className="flex overflow-x-auto hide-scrollbar gap-10 md:gap-12 pb-4">
          {CATEGORIES.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => onSelectCategory(category.slug)}
              className="flex flex-col items-center flex-shrink-0 group"
            >
              <div className="w-24 h-24 rounded-full overflow-hidden border border-outline-variant/40 p-1 mb-4 transition-transform duration-200 group-hover:scale-105">
                <EditorialImage
                  src={category.image}
                  alt={category.label}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <span className="font-label text-xs tracking-widest uppercase whitespace-nowrap group-hover:opacity-65 transition-opacity">
                {category.label}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Editorial Grid */}
      <section className="mt-24 px-6 max-w-screen-xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-y-16">
        <div className="col-span-1 md:col-span-12 mb-2">
          <h2 className="font-label text-[10px] tracking-[0.4em] text-outline uppercase">
            {EDITORIAL_FEATURE.issueLabel}
          </h2>
        </div>

        <article
          onClick={() => onSelectProduct(EDITORIAL_FEATURE.primary.productId)}
          className="col-span-1 md:col-span-7 md:pr-4 group cursor-pointer"
        >
          <div className="bg-surface-container-lowest h-[380px] md:h-[460px] w-full overflow-hidden">
            <EditorialImage
              src={EDITORIAL_FEATURE.primary.image}
              alt={EDITORIAL_FEATURE.primary.title}
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="mt-6">
            <h3 className="font-headline text-xl md:text-2xl mb-2 group-hover:opacity-75 transition-opacity">
              {EDITORIAL_FEATURE.primary.title}
            </h3>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed max-w-lg">
              {EDITORIAL_FEATURE.primary.description}
            </p>
          </div>
        </article>

        <article
          onClick={() => onSelectProduct(EDITORIAL_FEATURE.secondary.productId)}
          className="col-span-1 md:col-span-4 md:col-start-9 md:pt-20 group cursor-pointer"
        >
          <div className="bg-surface-container-lowest h-[300px] md:h-[340px] w-full overflow-hidden">
            <EditorialImage
              src={EDITORIAL_FEATURE.secondary.image}
              alt="Fluid Silk Slip Dress editorial detail"
              className="w-full h-full object-cover grayscale transition-transform duration-700 group-hover:scale-105"
            />
          </div>
          <div className="mt-6">
            <span className="font-label text-[10px] tracking-widest text-primary border-b border-primary pb-1 inline-block group-hover:opacity-65 transition-opacity">
              {EDITORIAL_FEATURE.secondary.ctaLabel}
            </span>
          </div>
        </article>
      </section>

      {/* Quote / Brand Statement */}
      <section className="my-28 md:my-32 px-6 md:px-12 text-center">
        <p className="font-headline italic text-2xl leading-relaxed text-on-surface/85 max-w-xl mx-auto text-balance">
          {EDITORIAL_FEATURE.quote}
        </p>
        <div className="h-16 w-px bg-outline-variant mx-auto mt-12 opacity-40" />
      </section>
    </main>
  );
}

import { CATEGORIES } from '../data/catalog';
import {
  CategorySlug,
  ColorTone,
  FabricFilter,
  FilterState,
  SizeOption,
} from '../types';

interface FilterModalProps {
  open: boolean;
  filters: FilterState;
  matchCount: number;
  onUpdateFilters: (next: Partial<FilterState>) => void;
  onReset: () => void;
  onApply: () => void;
  onClose: () => void;
}

export function FilterModal({
  open,
  filters,
  matchCount,
  onUpdateFilters,
  onReset,
  onApply,
  onClose,
}: FilterModalProps) {
  if (!open) return null;

  const categories: CategorySlug[] = ['All', ...CATEGORIES.map((c) => c.slug)];
  const sizes: Array<'ALL' | SizeOption> = ['ALL', 'XS', 'S', 'M', 'L'];
  const colors: ColorTone[] = ['ALL', 'MONO', 'OBSIDIAN', 'IVORY'];
  const fabrics: FabricFilter[] = ['ALL', 'WOOL', 'SILK', 'COTTON', 'LEATHER'];

  return (
    <div className="fixed inset-0 z-50 flex items-end md:items-center justify-center">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/45 backdrop-blur-sm"
        aria-hidden="true"
      />
      <section
        role="dialog"
        aria-modal="true"
        aria-label="Filter collection"
        className="relative z-10 w-full max-w-xl bg-surface p-8 border border-outline-variant/25 space-y-8 max-h-[85vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-outline-variant/20 pb-4">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
              Collection 004
            </p>
            <h2 className="font-headline text-2xl mt-1">Refine Silhouette</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="w-10 h-10 -mr-2 flex items-center justify-center hover:opacity-65 transition-opacity"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3">
              Category
            </p>
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onUpdateFilters({ category: cat })}
                  className={`px-4 py-2.5 font-label text-xs uppercase tracking-widest border transition-colors whitespace-nowrap ${
                    filters.category === cat
                      ? 'bg-primary text-on-primary-fixed border-primary'
                      : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3">
              Size
            </p>
            <div className="grid grid-cols-5 gap-2">
              {sizes.map((size) => (
                <button
                  key={size}
                  type="button"
                  onClick={() => onUpdateFilters({ size })}
                  className={`py-3 font-label text-xs uppercase tracking-widest border transition-colors ${
                    filters.size === size
                      ? 'bg-primary text-on-primary-fixed border-primary'
                      : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3">
              Palette
            </p>
            <div className="grid grid-cols-4 gap-2">
              {colors.map((color) => (
                <button
                  key={color}
                  type="button"
                  onClick={() => onUpdateFilters({ color })}
                  className={`py-3 font-label text-xs uppercase tracking-widest border transition-colors ${
                    filters.color === color
                      ? 'bg-primary text-on-primary-fixed border-primary'
                      : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary'
                  }`}
                >
                  {color}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-3">
              Fabric
            </p>
            <div className="flex flex-wrap gap-2">
              {fabrics.map((fabric) => (
                <button
                  key={fabric}
                  type="button"
                  onClick={() => onUpdateFilters({ fabric })}
                  className={`px-4 py-2.5 font-label text-xs uppercase tracking-widest border transition-colors whitespace-nowrap ${
                    filters.fabric === fabric
                      ? 'bg-primary text-on-primary-fixed border-primary'
                      : 'bg-surface-container-lowest border-outline-variant/40 hover:border-primary'
                  }`}
                >
                  {fabric}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-outline-variant/20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onReset}
            className="editorial-underline font-label text-xs uppercase tracking-widest"
          >
            Reset All
          </button>
          <button
            type="button"
            onClick={onApply}
            className="bg-primary text-on-primary-fixed px-8 py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors tabular-nums"
          >
            View {matchCount} {matchCount === 1 ? 'Piece' : 'Pieces'}
          </button>
        </div>
      </section>
    </div>
  );
}

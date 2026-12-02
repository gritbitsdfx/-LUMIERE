import { useState } from 'react';
import { CATEGORIES } from '../data/catalog';
import { CategorySlug, ViewRoute } from '../types';

interface MenuDrawerProps {
  open: boolean;
  wishlistCount: number;
  bagCount: number;
  onClose: () => void;
  onNavigate: (route: ViewRoute) => void;
  onSelectCategory: (category: CategorySlug) => void;
  onSearch: (query: string) => void;
}

export function MenuDrawer({
  open,
  wishlistCount,
  bagCount,
  onClose,
  onNavigate,
  onSelectCategory,
  onSearch,
}: MenuDrawerProps) {
  const [searchInput, setSearchInput] = useState('');

  if (!open) return null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchInput);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex">
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        aria-hidden="true"
      />
      <aside
        aria-label="Site navigation"
        className="relative z-10 w-full max-w-md bg-surface h-full flex flex-col justify-between p-8 overflow-y-auto border-r border-outline-variant/20"
      >
        <div>
          <div className="flex items-center justify-between pb-6 border-b border-outline-variant/20">
            <span className="font-headline text-xl tracking-[0.25em] font-bold">
              LUMIERE
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="w-10 h-10 -mr-2 flex items-center justify-center hover:opacity-65 transition-opacity"
            >
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>

          <form onSubmit={handleSearchSubmit} className="mt-8">
            <label className="block font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-2">
              Search Archive
            </label>
            <div className="flex border-b border-primary pb-2">
              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Silk, Wool, Trench..."
                className="w-full bg-transparent text-sm font-body placeholder:text-outline focus:outline-none"
              />
              <button
                type="submit"
                className="font-label text-[10px] uppercase tracking-[0.2em] text-primary whitespace-nowrap shrink-0"
              >
                Find
              </button>
            </div>
          </form>

          <nav className="mt-10 space-y-5">
            <p className="font-label text-[10px] uppercase tracking-[0.25em] text-outline">
              Editorial
            </p>
            <ul className="space-y-4">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('home');
                    onClose();
                  }}
                  className="font-headline text-2xl hover:italic transition-all text-left"
                >
                  Lookbook — Winter Anthology
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectCategory('All');
                    onClose();
                  }}
                  className="font-headline text-2xl hover:italic transition-all text-left"
                >
                  Collection 004 / L&apos;Essence
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('wishlist');
                    onClose();
                  }}
                  className="font-headline text-2xl hover:italic transition-all text-left flex items-baseline gap-3"
                >
                  <span>Wishlist</span>
                  <span className="font-label text-xs text-outline tabular-nums">
                    ({wishlistCount})
                  </span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onNavigate('profile');
                    onClose();
                  }}
                  className="font-headline text-2xl hover:italic transition-all text-left"
                >
                  Client Atelier
                </button>
              </li>
            </ul>
          </nav>

          <div className="mt-10 pt-8 border-t border-outline-variant/20">
            <p className="font-label text-[10px] uppercase tracking-[0.25em] text-outline mb-4">
              Silhouettes
            </p>
            <div className="grid grid-cols-2 gap-y-3 gap-x-4">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.slug);
                    onClose();
                  }}
                  className="text-left font-label text-xs uppercase tracking-[0.18em] text-on-surface-variant hover:text-primary transition-colors"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-8 mt-8 border-t border-outline-variant/20 flex items-center justify-between text-xs font-label uppercase tracking-widest text-outline">
          <span>Milan · Paris</span>
          <span className="tabular-nums">Bag ({bagCount})</span>
        </div>
      </aside>
    </div>
  );
}

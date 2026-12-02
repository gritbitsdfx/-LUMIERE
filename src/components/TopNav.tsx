interface TopNavProps {
  bagCount: number;
  onOpenMenu: () => void;
  onGoHome: () => void;
  onOpenBag: () => void;
}

export function TopNav({ bagCount, onOpenMenu, onGoHome, onOpenBag }: TopNavProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-nav h-16 border-b border-outline-variant/10">
      <div className="max-w-screen-xl mx-auto h-full px-6 flex items-center justify-between gap-8">
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="Open navigation menu"
            className="w-10 h-10 -ml-2 flex items-center justify-center text-on-surface hover:opacity-65 transition-opacity"
          >
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className="font-headline text-xl md:text-2xl tracking-[0.28em] font-bold text-primary whitespace-nowrap shrink-0 hover:opacity-75 transition-opacity"
        >
          LUMIERE
        </button>

        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag (${bagCount} items)`}
            className="relative w-10 h-10 -mr-2 flex items-center justify-center text-on-surface hover:opacity-65 transition-opacity"
          >
            <span className="material-symbols-outlined">shopping_bag</span>
            {bagCount > 0 && (
              <span className="absolute top-1.5 right-1 min-w-[16px] h-4 px-1 bg-primary text-on-primary-fixed text-[10px] font-label font-medium flex items-center justify-center tabular-nums">
                {bagCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

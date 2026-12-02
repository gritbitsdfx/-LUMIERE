import { ViewRoute } from '../types';

interface BottomNavProps {
  activeRoute: ViewRoute;
  wishlistCount: number;
  hasFilterBar?: boolean;
  onNavigate: (route: ViewRoute) => void;
  onOpenFilter: () => void;
}

export function BottomNav({
  activeRoute,
  wishlistCount,
  hasFilterBar = false,
  onNavigate,
  onOpenFilter,
}: BottomNavProps) {
  const navItems: Array<{ route: ViewRoute; icon: string; label: string }> = [
    { route: 'home', icon: 'home', label: 'Home' },
    { route: 'shop', icon: 'storefront', label: 'Shop' },
    { route: 'wishlist', icon: 'favorite', label: 'Wishlist' },
    { route: 'profile', icon: 'person', label: 'Profile' },
  ];

  return (
    <>
      <div
        className={`fixed right-6 z-40 transition-all duration-200 ${
          hasFilterBar ? 'bottom-32' : 'bottom-20'
        }`}
      >
        <button
          type="button"
          onClick={onOpenFilter}
          aria-label="Filter collection"
          className="w-14 h-14 bg-primary text-on-primary-fixed shadow-2xl flex items-center justify-center hover:bg-primary-container hover:scale-105 transition-all duration-200"
        >
          <span className="material-symbols-outlined">filter_list</span>
        </button>
      </div>

      <nav
        aria-label="Primary bottom navigation"
        className="fixed bottom-0 left-0 right-0 z-50 glass-nav h-16 border-t border-outline-variant/15 px-6"
      >
        <div className="max-w-md mx-auto grid grid-cols-4 h-full">
          {navItems.map((item) => {
            const isActive =
              activeRoute === item.route ||
              (activeRoute === 'product' && item.route === 'shop');

            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className={`relative flex flex-col items-center justify-center gap-0.5 transition-opacity ${
                  isActive
                    ? 'text-primary opacity-100'
                    : 'text-outline opacity-75 hover:opacity-100 hover:text-primary'
                }`}
              >
                <div className="relative flex items-center justify-center">
                  <span
                    className={`material-symbols-outlined ${
                      isActive ? 'material-symbols-filled' : ''
                    }`}
                  >
                    {item.icon}
                  </span>
                  {item.route === 'wishlist' && wishlistCount > 0 && (
                    <span className="ml-1 font-label text-[9px] tabular-nums">
                      {wishlistCount}
                    </span>
                  )}
                </div>
                <span className="font-label text-[10px] tracking-wider uppercase whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

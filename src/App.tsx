import { useEffect, useMemo, useState } from 'react';
import { BagDrawer } from './components/BagDrawer';
import { BottomNav } from './components/BottomNav';
import { CollectionListing } from './components/CollectionListing';
import { FilterModal } from './components/FilterModal';
import { HomeLookbook } from './components/HomeLookbook';
import { MenuDrawer } from './components/MenuDrawer';
import { MyWishlist } from './components/MyWishlist';
import { ProductDetails } from './components/ProductDetails';
import { ProfileView } from './components/ProfileView';
import { SizeGuideModal } from './components/SizeGuideModal';
import { TopNav } from './components/TopNav';
import { HERO_MEDIA, INITIAL_WISHLIST_IDS, PRODUCTS } from './data/catalog';
import {
  BagItem,
  CategorySlug,
  FilterState,
  OrderRecord,
  SizeOption,
  ViewRoute,
} from './types';

const DEFAULT_FILTERS: FilterState = {
  category: 'All',
  size: 'ALL',
  color: 'ALL',
  fabric: 'ALL',
  search: '',
};

export default function App() {
  const [route, setRoute] = useState<ViewRoute>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>(
    'fluid-silk-slip-dress'
  );
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('lumiere_wishlist');
      return saved ? JSON.parse(saved) : INITIAL_WISHLIST_IDS;
    } catch {
      return INITIAL_WISHLIST_IDS;
    }
  });

  const [bagItems, setBagItems] = useState<BagItem[]>(() => {
    try {
      const saved = localStorage.getItem('lumiere_bag');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem('lumiere_orders');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [bagOpen, setBagOpen] = useState(false);
  const [filterModalOpen, setFilterModalOpen] = useState(false);
  const [sizeGuideOpen, setSizeGuideOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem('lumiere_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('lumiere_bag', JSON.stringify(bagItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [bagItems]);

  useEffect(() => {
    try {
      localStorage.setItem('lumiere_orders', JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [route, selectedProductId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        setBagOpen(false);
        setFilterModalOpen(false);
        setSizeGuideOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2400);
  };

  const bagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  const wishlistProducts = useMemo(
    () =>
      wishlistIds
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p)),
    [wishlistIds]
  );

  const activeProduct = useMemo(
    () =>
      PRODUCTS.find((p) => p.id === selectedProductId) ?? PRODUCTS[0],
    [selectedProductId]
  );

  const relatedProducts = useMemo(() => {
    const mapped = activeProduct.relatedIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));
    if (mapped.length >= 3) return mapped.slice(0, 3);
    return PRODUCTS.filter((p) => p.id !== activeProduct.id).slice(0, 3);
  }, [activeProduct]);

  const filterMatchCount = useMemo(() => {
    return PRODUCTS.filter((product) => {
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
        return (
          product.title.toLowerCase().includes(q) ||
          product.subtitle.toLowerCase().includes(q) ||
          product.material.toLowerCase().includes(q)
        );
      }
      return true;
    }).length;
  }, [filters]);

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`Removed ${product.title} from Wishlist`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`Saved ${product.title} to Wishlist`);
      return [productId, ...prev];
    });
  };

  const handleAddToBag = (productId: string, size: SizeOption = 'S') => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setBagItems((prev) => {
      const existing = prev.find(
        (item) => item.productId === productId && item.size === size
      );
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { productId, size, quantity: 1 }];
    });
    if (product) {
      showToast(`Added ${product.title} (${size}) to Bag`);
    }
  };

  const handleMoveFromWishlistToBag = (productId: string) => {
    handleAddToBag(productId, 'S');
    setWishlistIds((prev) => prev.filter((id) => id !== productId));
    setBagOpen(true);
  };

  const handleUpdateBagQuantity = (
    productId: string,
    size: SizeOption,
    delta: number
  ) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveBagItem = (productId: string, size: SizeOption) => {
    setBagItems((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.size === size)
      )
    );
  };

  const handlePlaceOrder = (recipient: string, city: string): OrderRecord => {
    const orderItems = bagItems
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          title: product.title,
          size: item.size,
          quantity: item.quantity,
          price: product.price,
          image: product.primaryImage,
        };
      })
      .filter((entry): entry is NonNullable<typeof entry> => Boolean(entry));

    const total = orderItems.reduce(
      (sum, entry) => sum + entry.price * entry.quantity,
      0
    );

    const newOrder: OrderRecord = {
      id: `LMR-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      items: orderItems,
      total,
      recipient,
      city,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setBagItems([]);
    return newOrder;
  };

  const handleSelectProduct = (productId: string) => {
    setSelectedProductId(productId);
    setRoute('product');
  };

  const handleSelectCategory = (category: CategorySlug) => {
    setFilters({ ...DEFAULT_FILTERS, category });
    setRoute('shop');
  };

  const handleSearch = (query: string) => {
    setFilters({ ...DEFAULT_FILTERS, search: query });
    setRoute('shop');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <TopNav
        bagCount={bagCount}
        onOpenMenu={() => setMenuOpen(true)}
        onGoHome={() => setRoute('home')}
        onOpenBag={() => setBagOpen(true)}
      />

      {route === 'home' && (
        <HomeLookbook
          onShopLook={() => handleSelectProduct(HERO_MEDIA.featuredProductId)}
          onSelectCategory={handleSelectCategory}
          onSelectProduct={handleSelectProduct}
        />
      )}

      {route === 'shop' && (
        <CollectionListing
          products={PRODUCTS}
          wishlistIds={wishlistIds}
          filters={filters}
          onUpdateFilters={(next) =>
            setFilters((prev) => ({ ...prev, ...next }))
          }
          onResetFilters={() => setFilters(DEFAULT_FILTERS)}
          onToggleWishlist={handleToggleWishlist}
          onSelectProduct={handleSelectProduct}
        />
      )}

      {route === 'product' && (
        <ProductDetails
          product={activeProduct}
          relatedProducts={relatedProducts}
          isWishlisted={wishlistIds.includes(activeProduct.id)}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
          onSelectProduct={handleSelectProduct}
          onOpenSizeGuide={() => setSizeGuideOpen(true)}
          onBackToShop={() => setRoute('shop')}
        />
      )}

      {route === 'wishlist' && (
        <MyWishlist
          items={wishlistProducts}
          onRemove={handleToggleWishlist}
          onMoveToBag={handleMoveFromWishlistToBag}
          onSelectProduct={handleSelectProduct}
          onBrowseShop={() => setRoute('shop')}
        />
      )}

      {route === 'profile' && (
        <ProfileView
          wishlistCount={wishlistIds.length}
          bagCount={bagCount}
          orders={orders}
          onGoWishlist={() => setRoute('wishlist')}
          onGoShop={() => setRoute('shop')}
          onOpenBag={() => setBagOpen(true)}
        />
      )}

      <BottomNav
        activeRoute={route}
        wishlistCount={wishlistIds.length}
        hasFilterBar={route === 'shop'}
        onNavigate={(nextRoute) => setRoute(nextRoute)}
        onOpenFilter={() => setFilterModalOpen(true)}
      />

      <MenuDrawer
        open={menuOpen}
        wishlistCount={wishlistIds.length}
        bagCount={bagCount}
        onClose={() => setMenuOpen(false)}
        onNavigate={(nextRoute) => setRoute(nextRoute)}
        onSelectCategory={handleSelectCategory}
        onSearch={handleSearch}
      />

      <BagDrawer
        open={bagOpen}
        items={bagItems}
        products={PRODUCTS}
        onClose={() => setBagOpen(false)}
        onUpdateQuantity={handleUpdateBagQuantity}
        onRemoveItem={handleRemoveBagItem}
        onPlaceOrder={handlePlaceOrder}
        onSelectProduct={handleSelectProduct}
      />

      <FilterModal
        open={filterModalOpen}
        filters={filters}
        matchCount={filterMatchCount}
        onUpdateFilters={(next) =>
          setFilters((prev) => ({ ...prev, ...next }))
        }
        onReset={() => setFilters(DEFAULT_FILTERS)}
        onApply={() => {
          setFilterModalOpen(false);
          setRoute('shop');
        }}
        onClose={() => setFilterModalOpen(false)}
      />

      <SizeGuideModal
        open={sizeGuideOpen}
        onClose={() => setSizeGuideOpen(false)}
      />

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`fixed left-1/2 -translate-x-1/2 z-50 bg-primary text-on-primary-fixed px-6 py-3 font-label text-[11px] uppercase tracking-[0.2em] shadow-xl whitespace-nowrap ${
            route === 'shop' ? 'bottom-32' : 'bottom-20'
          }`}
        >
          {toastMessage}
        </div>
      )}
    </div>
  );
}

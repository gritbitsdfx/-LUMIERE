import { useState } from 'react';
import { BagItem, OrderRecord, Product, SizeOption } from '../types';
import { EditorialImage } from './EditorialImage';

interface BagDrawerProps {
  open: boolean;
  items: BagItem[];
  products: Product[];
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: SizeOption, delta: number) => void;
  onRemoveItem: (productId: string, size: SizeOption) => void;
  onPlaceOrder: (recipient: string, city: string) => OrderRecord;
  onSelectProduct: (productId: string) => void;
}

export function BagDrawer({
  open,
  items,
  products,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
  onSelectProduct,
}: BagDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [recipient, setRecipient] = useState('Claire Laurent');
  const [email, setEmail] = useState('claire@atelier-lumiere.com');
  const [address, setAddress] = useState('14 Rue Saint-Honoré');
  const [city, setCity] = useState('Paris, 75001');
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);

  if (!open) return null;

  const lineItems = items
    .map((item) => {
      const product = products.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter((entry): entry is BagItem & { product: Product } => Boolean(entry));

  const subtotal = lineItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipient.trim() || !city.trim()) return;
    const created = onPlaceOrder(recipient.trim(), city.trim());
    setLastOrder(created);
    setStep('confirmed');
  };

  const handleClose = () => {
    if (step === 'confirmed') {
      setStep('bag');
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div
        onClick={handleClose}
        className="fixed inset-0 bg-black/40 backdrop-blur-sm"
        aria-hidden="true"
      />
      <aside
        aria-label="Shopping bag"
        className="relative z-10 w-full max-w-md bg-surface h-full flex flex-col border-l border-outline-variant/20"
      >
        <div className="flex items-center justify-between px-6 h-16 border-b border-outline-variant/20 shrink-0">
          <h2 className="font-headline text-xl tracking-[0.12em]">
            {step === 'bag'
              ? 'Shopping Bag'
              : step === 'checkout'
                ? 'Express Dispatch'
                : 'Order Confirmed'}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping bag"
            className="w-10 h-10 -mr-2 flex items-center justify-center hover:opacity-65 transition-opacity"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          {step === 'confirmed' && lastOrder ? (
            <div className="py-8 space-y-8">
              <div className="border-b border-outline-variant/25 pb-6">
                <p className="font-label text-[10px] uppercase tracking-[0.25em] text-outline mb-2">
                  Receipt · {lastOrder.date}
                </p>
                <h3 className="font-headline text-3xl mb-2">
                  Order #{lastOrder.id} Confirmed
                </h3>
                <p className="font-body text-sm text-on-surface-variant">
                  Preparing complimentary express courier shipment to {lastOrder.recipient} in {lastOrder.city}.
                </p>
              </div>

              <div className="space-y-4">
                {lastOrder.items.map((entry) => (
                  <div
                    key={`${entry.productId}-${entry.size}`}
                    className="flex justify-between items-center text-sm py-2 border-b border-outline-variant/15"
                  >
                    <div>
                      <p className="font-headline">{entry.title}</p>
                      <p className="font-label text-[10px] uppercase tracking-widest text-outline">
                        Size {entry.size} · Qty {entry.quantity}
                      </p>
                    </div>
                    <span className="tabular-nums">
                      ${(entry.price * entry.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between items-baseline pt-2">
                <span className="font-label text-xs uppercase tracking-[0.2em]">
                  Total Charged
                </span>
                <span className="font-headline text-2xl tabular-nums">
                  ${lastOrder.total.toLocaleString()}
                </span>
              </div>

              <button
                type="button"
                onClick={handleClose}
                className="w-full bg-primary text-on-primary-fixed py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
              >
                Return to Lookbook
              </button>
            </div>
          ) : lineItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-16">
              <span className="material-symbols-outlined text-3xl text-outline mb-4">
                shopping_bag
              </span>
              <p className="font-headline text-2xl mb-2">Your bag is empty.</p>
              <p className="font-body text-sm text-on-surface-variant max-w-xs mb-8">
                Select pieces from Collection 004 or your saved Wishlist to prepare an order.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="bg-primary text-on-primary-fixed px-8 py-4 font-label text-xs uppercase tracking-[0.2em]"
              >
                Continue Exploring
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-6">
              <button
                type="button"
                onClick={() => setStep('bag')}
                className="inline-flex items-center gap-2 font-label text-[10px] uppercase tracking-[0.2em] text-outline hover:text-primary"
              >
                <span className="material-symbols-outlined text-sm">
                  arrow_back
                </span>
                Back to Bag
              </button>

              <div className="space-y-4">
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-1.5">
                    Recipient Name
                  </label>
                  <input
                    required
                    type="text"
                    value={recipient}
                    onChange={(e) => setRecipient(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-1.5">
                    Email for Dispatch Notice
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-1.5">
                    Street Address
                  </label>
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-1.5">
                    City &amp; Postal Code
                  </label>
                  <input
                    required
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-surface-container-lowest border border-outline-variant/40 px-4 py-3 text-sm focus:border-primary focus:outline-none"
                  />
                </div>
              </div>

              <div className="border-t border-outline-variant/25 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-on-surface-variant">
                  <span>Complimentary Courier</span>
                  <span>Included</span>
                </div>
                <div className="flex justify-between font-headline text-xl pt-2">
                  <span>Total</span>
                  <span className="tabular-nums">
                    ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                  </span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-primary text-on-primary-fixed py-5 font-label text-xs uppercase tracking-[0.22em] hover:bg-primary-container transition-colors"
              >
                Confirm Order
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {lineItems.map(({ product, size, quantity }) => (
                <div
                  key={`${product.id}-${size}`}
                  className="flex gap-4 pb-6 border-b border-outline-variant/20"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product.id);
                      onClose();
                    }}
                    className="w-24 aspect-[3/4] bg-surface-dim overflow-hidden shrink-0"
                  >
                    <EditorialImage
                      src={product.primaryImage}
                      alt={product.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(product.id);
                            onClose();
                          }}
                          className="font-headline text-lg text-left hover:opacity-70 transition-opacity"
                        >
                          {product.title}
                        </button>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(product.id, size)}
                          aria-label={`Remove ${product.title}`}
                          className="text-outline hover:text-primary"
                        >
                          <span className="material-symbols-outlined text-base">
                            close
                          </span>
                        </button>
                      </div>
                      <p className="font-label text-[10px] uppercase tracking-widest text-outline mt-1">
                        Size {size} · {product.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="inline-flex items-center border border-outline-variant/40">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, size, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-sm hover:bg-surface-container"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-label text-xs tabular-nums">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(product.id, size, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-sm hover:bg-surface-container"
                        >
                          +
                        </button>
                      </div>
                      <span className="font-body text-sm tabular-nums">
                        ${(product.price * quantity).toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {step === 'bag' && lineItems.length > 0 && (
          <div className="border-t border-outline-variant/20 p-6 bg-surface-container-low shrink-0 space-y-4">
            <div className="flex justify-between items-baseline">
              <span className="font-label text-xs uppercase tracking-[0.2em] text-outline">
                Subtotal
              </span>
              <span className="font-headline text-2xl tabular-nums">
                ${subtotal.toLocaleString('en-US', { minimumFractionDigits: 2 })}
              </span>
            </div>
            <p className="font-label text-[10px] text-outline tracking-wider">
              Complimentary express courier shipping included.
            </p>
            <button
              type="button"
              onClick={() => setStep('checkout')}
              className="w-full bg-primary text-on-primary-fixed py-5 font-label text-xs uppercase tracking-[0.22em] hover:bg-primary-container transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

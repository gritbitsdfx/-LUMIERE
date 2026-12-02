import { useState } from 'react';
import { OrderRecord, SizeOption } from '../types';

interface ProfileViewProps {
  wishlistCount: number;
  bagCount: number;
  orders: OrderRecord[];
  onGoWishlist: () => void;
  onGoShop: () => void;
  onOpenBag: () => void;
}

export function ProfileView({
  wishlistCount,
  bagCount,
  orders,
  onGoWishlist,
  onGoShop,
  onOpenBag,
}: ProfileViewProps) {
  const [preferredSize, setPreferredSize] = useState<SizeOption>('S');
  const [appointmentBooked, setAppointmentBooked] = useState(false);

  return (
    <main className="pt-24 pb-32 px-6 max-w-screen-xl mx-auto">
      <header className="mb-16">
        <p className="font-label text-[0.6875rem] uppercase tracking-[0.2em] text-outline mb-4">
          Client Atelier
        </p>
        <h1 className="font-headline text-5xl md:text-6xl leading-tight">
          Claire Laurent
        </h1>
        <p className="font-body text-sm text-on-surface-variant mt-3">
          Paris Flagship Member · Private Fitting &amp; Archival Access
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <section className="lg:col-span-5 space-y-10">
          <div className="border-t border-outline-variant/25 pt-6 space-y-4">
            <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
              Preferred Sizing
            </h2>
            <div className="grid grid-cols-4 gap-2">
              {(['XS', 'S', 'M', 'L'] as SizeOption[]).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setPreferredSize(sz)}
                  className={`py-3 font-label text-xs border transition-colors ${
                    preferredSize === sz
                      ? 'bg-primary text-on-primary-fixed border-primary'
                      : 'bg-surface-container-lowest border-outline-variant/30 hover:border-primary'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-outline-variant/25 pt-6 space-y-4">
            <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
              Curated Shortcuts
            </h2>
            <div className="space-y-3">
              <button
                type="button"
                onClick={onGoWishlist}
                className="w-full py-4 border-b border-outline-variant/25 flex justify-between items-center hover:border-primary transition-colors"
              >
                <span className="font-headline text-lg">Saved Wishlist</span>
                <span className="font-label text-xs uppercase tracking-widest text-outline tabular-nums">
                  {wishlistCount} items
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenBag}
                className="w-full py-4 border-b border-outline-variant/25 flex justify-between items-center hover:border-primary transition-colors"
              >
                <span className="font-headline text-lg">Shopping Bag</span>
                <span className="font-label text-xs uppercase tracking-widest text-outline tabular-nums">
                  {bagCount} items
                </span>
              </button>
              <button
                type="button"
                onClick={onGoShop}
                className="w-full py-4 border-b border-outline-variant/25 flex justify-between items-center hover:border-primary transition-colors"
              >
                <span className="font-headline text-lg">Collection 004 Archive</span>
                <span className="material-symbols-outlined text-base">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>

          <div className="border-t border-outline-variant/25 pt-6 space-y-4">
            <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">
              Private Salon Appointment
            </h2>
            <p className="font-body text-sm text-on-surface-variant leading-relaxed">
              Reserve a 60-minute private styling session at our Rue Saint-Honoré or Via Brera atelier.
            </p>
            <button
              type="button"
              onClick={() => setAppointmentBooked((prev) => !prev)}
              className="bg-primary text-on-primary-fixed px-8 py-4 font-label text-xs uppercase tracking-[0.2em] hover:bg-primary-container transition-colors"
            >
              {appointmentBooked
                ? 'Appointment Request Received'
                : 'Request Private Fitting'}
            </button>
          </div>
        </section>

        <section className="lg:col-span-7 border-t lg:border-t-0 lg:border-l border-outline-variant/20 pt-8 lg:pt-0 lg:pl-12">
          <h2 className="font-label text-[10px] uppercase tracking-[0.2em] text-outline mb-6">
            Order History
          </h2>

          {orders.length === 0 ? (
            <div className="bg-surface-container-lowest border border-outline-variant/20 p-10 text-center space-y-4">
              <p className="font-headline text-2xl">No orders placed yet.</p>
              <p className="font-body text-sm text-on-surface-variant max-w-sm mx-auto">
                Completed orders from your shopping bag will appear here with dispatch details.
              </p>
              <button
                type="button"
                onClick={onGoShop}
                className="editorial-underline font-label text-xs uppercase tracking-widest pt-2"
              >
                Explore Collection 004
              </button>
            </div>
          ) : (
            <div className="space-y-8">
              {orders.map((order) => (
                <article
                  key={order.id}
                  className="bg-surface-container-lowest border border-outline-variant/20 p-6 space-y-4"
                >
                  <div className="flex flex-wrap justify-between items-baseline gap-2 border-b border-outline-variant/15 pb-3">
                    <div>
                      <p className="font-headline text-xl">
                        Order #{order.id}
                      </p>
                      <p className="font-label text-[10px] uppercase tracking-widest text-outline mt-1">
                        {order.date} · {order.city}
                      </p>
                    </div>
                    <span className="font-body text-base tabular-nums">
                      ${order.total.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {order.items.map((item) => (
                      <div
                        key={`${order.id}-${item.productId}-${item.size}`}
                        className="flex justify-between text-sm text-on-surface-variant"
                      >
                        <span>
                          {item.title} · Size {item.size} × {item.quantity}
                        </span>
                        <span className="tabular-nums">
                          ${(item.price * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

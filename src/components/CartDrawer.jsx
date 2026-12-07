import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import BeverageIllustration from './BeverageIllustration';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onNavigateMenu,
}) {
  const [sampleOrderReceipt, setSampleOrderReceipt] = useState(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (cartItems.length > 0 && sampleOrderReceipt) {
      setSampleOrderReceipt(null);
    }
  }, [cartItems.length, sampleOrderReceipt]);

  if (!isOpen) return null;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.05);
  const total = subtotal + tax;
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handlePlaceSampleOrder = () => {
    const orderNumber = `VR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSampleOrderReceipt({
      orderNumber,
      itemCount: totalItems,
      total,
      starsEarned: Math.floor((subtotal / 100) * 2),
    });
    onClearCart();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#1A1A1A]/50 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col bg-[#F7F5F0] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#1A1A1A]/10 bg-white px-6 py-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#1E3932]">
              Your Bag
            </h2>
            <p className="tabular-nums text-xs text-[#57534E]">
              {totalItems} {totalItems === 1 ? 'beverage' : 'beverages'} selected
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-[#1A1A1A] transition-colors hover:bg-[#EBE6DC]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {sampleOrderReceipt ? (
            <div className="rounded-xl border border-[#006241]/25 bg-white p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#006241]/10 text-[#006241]">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-display mt-4 text-xl font-semibold text-[#1E3932]">
                Sample Order Confirmed
              </h3>
              <p className="mt-1 text-xs font-medium text-[#006241]">
                Reference {sampleOrderReceipt.orderNumber}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#57534E]">
                Your simulated educational order of{' '}
                <span className="tabular-nums font-medium text-[#1A1A1A]">
                  {sampleOrderReceipt.itemCount} item(s)
                </span>{' '}
                totaling{' '}
                <span className="tabular-nums font-semibold text-[#1A1A1A]">
                  ₹{sampleOrderReceipt.total}
                </span>{' '}
                has been recorded locally. Estimated sample stars:{' '}
                <span className="tabular-nums font-semibold text-[#006241]">
                  +{sampleOrderReceipt.starsEarned} Stars
                </span>
                .
              </p>
              <p className="mt-3 text-xs text-[#57534E]">
                Demo notice: No real payment or external order was processed.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSampleOrderReceipt(null);
                  onClose();
                  onNavigateMenu();
                }}
                className="mt-6 min-h-[44px] w-full cursor-pointer rounded-lg bg-[#006241] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#004C32]"
              >
                Explore More Drinks
              </button>
            </div>
          ) : cartItems.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center py-12 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EBE6DC] text-[#1E3932]">
                <ShoppingBag className="h-7 w-7" />
              </div>
              <h3 className="font-display mt-5 text-xl font-semibold text-[#1E3932]">
                Your bag is empty
              </h3>
              <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#57534E]">
                Browse our handcrafted espresso, cold brews, blended frappuccinos, and artisan teas to start an order.
              </p>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onNavigateMenu();
                }}
                className="mt-6 min-h-[44px] cursor-pointer rounded-lg bg-[#006241] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#004C32]"
              >
                Browse Menu
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.cartKey}
                  className="flex gap-4 rounded-xl border border-[#1A1A1A]/10 bg-white p-4"
                >
                  <div className="h-20 w-20 shrink-0 overflow-hidden rounded-lg bg-[#EBE6DC]">
                    {item.image ? (
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <BeverageIllustration variant={item.illustration} name={item.name} />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-semibold leading-snug text-[#1A1A1A]">
                          {item.name}
                        </h3>
                        <p className="mt-0.5 text-xs text-[#57534E]">
                          {item.size} · {item.milk}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.cartKey)}
                        aria-label={`Remove ${item.name} from bag`}
                        className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-[#57534E] transition-colors hover:bg-[#F7F5F0] hover:text-red-700"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-3 flex items-center justify-between">
                      <div className="flex items-center rounded-lg border border-[#1A1A1A]/15 bg-[#F7F5F0]">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.cartKey, item.quantity - 1)
                          }
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#1A1A1A] hover:bg-[#EBE6DC]"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="tabular-nums w-7 text-center text-xs font-semibold text-[#1A1A1A]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQuantity(item.cartKey, item.quantity + 1)
                          }
                          aria-label={`Increase quantity of ${item.name}`}
                          className="flex h-8 w-8 cursor-pointer items-center justify-center text-[#1A1A1A] hover:bg-[#EBE6DC]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      <span className="tabular-nums text-sm font-semibold text-[#1A1A1A]">
                        ₹{item.unitPrice * item.quantity}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Drawer Footer Summary */}
        {cartItems.length > 0 && (
          <div className="border-t border-[#1A1A1A]/10 bg-white px-6 py-5">
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between text-[#57534E]">
                <dt>Subtotal</dt>
                <dd className="tabular-nums font-medium text-[#1A1A1A]">₹{subtotal}</dd>
              </div>
              <div className="flex items-center justify-between text-[#57534E]">
                <dt>Estimated GST (5%)</dt>
                <dd className="tabular-nums font-medium text-[#1A1A1A]">₹{tax}</dd>
              </div>
              <div className="flex items-center justify-between border-t border-[#1A1A1A]/10 pt-2.5 text-base font-semibold text-[#1E3932]">
                <dt>Total</dt>
                <dd className="tabular-nums">₹{total}</dd>
              </div>
            </dl>

            <div className="mt-5 flex items-center gap-3">
              <button
                type="button"
                onClick={onClearCart}
                className="min-h-[44px] cursor-pointer rounded-lg border border-[#1A1A1A]/15 px-4 py-2.5 text-xs font-medium whitespace-nowrap text-[#57534E] transition-colors hover:bg-[#F7F5F0] hover:text-[#1A1A1A]"
              >
                Clear Bag
              </button>
              <button
                type="button"
                onClick={handlePlaceSampleOrder}
                className="min-h-[44px] flex-1 cursor-pointer rounded-lg bg-[#006241] px-5 py-2.5 text-sm font-semibold whitespace-nowrap text-white transition-colors hover:bg-[#004C32]"
              >
                Place Sample Order
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}

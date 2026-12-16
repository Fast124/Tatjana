import {useEffect, useState, type FormEvent} from 'react';
import {Check, Lock, ShieldCheck, X} from 'lucide-react';
import {EBOOK_AUTHORS, WHOP_TIERS, type TierId} from '../data/ebookData';

interface WhopCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedTierId: TierId;
  onSelectTier: (id: TierId) => void;
}

export function WhopCheckoutDrawer({
  isOpen,
  onClose,
  selectedTierId,
  onSelectTier,
}: WhopCheckoutDrawerProps) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'applepay'>('card');
  const [error, setError] = useState<string | null>(null);
  const [orderConfirmed, setOrderConfirmed] = useState<{
    orderId: string;
    email: string;
    total: number;
    tierName: string;
  } | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeTier =
    WHOP_TIERS.find((t) => t.id === selectedTierId) ?? WHOP_TIERS[0];

  const discountAmount = Number(
    (activeTier.originalPrice - activeTier.price).toFixed(2),
  );
  const finalTotal = activeTier.price;

  const handleSubmitOrder = (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name for your Whop access pass.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address for instant ebook delivery.');
      return;
    }

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setOrderConfirmed({
      orderId: `WHOP-${randomCode}`,
      email: email.trim(),
      total: finalTotal,
      tierName: activeTier.name,
    });
  };

  const handleDownloadSample = () => {
    const sampleContent = [
      'SCULPT & STRENGTH BLUEPRINT — CHAPTER 01 SAMPLE',
      `Created by: ${EBOOK_AUTHORS} (@tanjica.tatjana) · Ghetto Gym Bor, Serbia`,
      `Issued via Whop Pass: ${orderConfirmed?.orderId ?? 'PREVIEW'}`,
      '',
      'DAY 01 — GLUTES & POSTERIOR CHAIN (55 MIN)',
      '1. Barbell Hip Thrust (Pause Top): 4 x 8-10 reps | Rest 120s',
      '2. Dumbbell Romanian Deadlift: 4 x 10-12 reps | Rest 90s',
      '3. 45° Back Extension (Glute Bias): 3 x 12-15 reps | Rest 75s',
      '4. Seated Hip Abduction (Lean Forward): 3 x 15-20 reps | Rest 60s',
      '',
      `Thank you for training with ${EBOOK_AUTHORS} via Whop.`,
    ].join('\n');

    const blob = new Blob([sampleContent], {type: 'text/plain;charset=utf-8'});
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Tatjana-Sculpt-Strength-Whop-Guide.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141413]/55 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whop-checkout-title"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-[#F7F6F3] text-[#141413] shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between border-b border-[#141413]/10 bg-white px-6 py-4">
          <div>
            <p className="text-[11px] font-mono uppercase tracking-wider text-[#C8381B]">
              Whop Digital Checkout
            </p>
            <h2 id="whop-checkout-title" className="font-display text-2xl font-bold">
              Instant Access Pass
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close checkout"
            className="rounded-lg p-2 text-[#141413]/70 hover:bg-[#F7F6F3] hover:text-[#141413] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C8381B]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {orderConfirmed ? (
          <div className="flex-1 p-6 space-y-6">
            <div className="rounded-xl border border-[#141413]/12 bg-white p-6 space-y-4">
              <div className="flex items-center gap-3 text-emerald-700">
                <Check className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span className="text-sm font-semibold">
                  Order {orderConfirmed.orderId} Confirmed
                </span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#141413]">
                Your Whop Pass is ready.
              </h3>
              <p className="text-sm text-[#141413]/75 leading-relaxed">
                We’ve queued <strong>{orderConfirmed.tierName}</strong> for{' '}
                <span className="font-mono">{orderConfirmed.email}</span>. You can
                download the Chapter 01 quick-start sheet immediately below.
              </p>

              <div className="border-t border-[#141413]/10 pt-4 text-xs font-mono space-y-1.5 text-[#141413]/75 tabular-nums">
                <div className="flex justify-between">
                  <span>Whop Reference</span>
                  <span>{orderConfirmed.orderId}</span>
                </div>
                <div className="flex justify-between">
                  <span>Total Paid</span>
                  <span className="font-semibold text-[#141413]">
                    ${orderConfirmed.total.toFixed(2)} USD
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDownloadSample}
                className="w-full rounded-lg bg-[#141413] px-4 py-3 text-sm font-semibold text-white hover:bg-[#2a2a28] transition-colors cursor-pointer"
              >
                Download Quick-Start Split Sheet
              </button>
            </div>

            <button
              type="button"
              onClick={() => {
                setOrderConfirmed(null);
                onClose();
              }}
              className="w-full rounded-lg border border-[#141413]/20 py-2.5 text-sm font-semibold text-[#141413] hover:bg-white transition-colors cursor-pointer"
            >
              Return to Storefront
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="flex-1 p-6 space-y-6">
            {/* Edition Selector */}
            <div className="space-y-2.5">
              <span className="block text-xs font-semibold text-[#141413]">
                Select Whop Edition
              </span>
              {WHOP_TIERS.map((tier) => {
                const selected = tier.id === activeTier.id;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => onSelectTier(tier.id)}
                    className={`w-full rounded-xl border p-4 text-left transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#C8381B] bg-white'
                        : 'border-[#141413]/12 bg-white/60 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-[#141413]">
                        {tier.name}
                      </span>
                      <span className="flex items-center gap-2 font-mono text-sm tabular-nums">
                        <span className="text-xs line-through text-[#141413]/45">
                          ${tier.originalPrice.toFixed(2)}
                        </span>
                        <span className="font-semibold text-[#141413]">
                          ${tier.price.toFixed(2)}
                        </span>
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#141413]/65">{tier.subtitle}</p>
                  </button>
                );
              })}
            </div>

            <div className="rounded-lg border border-[#141413]/12 bg-white px-4 py-3 text-xs text-[#141413]/80 flex items-center justify-between gap-2">
              <span>20% ongoing discount applied</span>
              <span className="font-mono font-semibold text-emerald-700">
                No code needed
              </span>
            </div>

            {/* Delivery Details */}
            <div className="space-y-4">
              <div>
                <label
                  htmlFor="checkout-name"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="checkout-name"
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ana Jovanović"
                  className="w-full rounded-lg border border-[#141413]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C8381B] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="checkout-email"
                  className="block text-xs font-semibold text-[#141413] mb-1.5"
                >
                  Email for Instant Whop Delivery
                </label>
                <input
                  id="checkout-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="w-full rounded-lg border border-[#141413]/15 bg-white px-3.5 py-2.5 text-sm focus:border-[#C8381B] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-semibold text-[#141413] mb-1.5">
                  Payment Method
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`rounded-lg border py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      paymentMethod === 'card'
                        ? 'border-[#141413] bg-[#141413] text-white'
                        : 'border-[#141413]/15 bg-white text-[#141413]'
                    }`}
                  >
                    Debit / Credit Card
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('applepay')}
                    className={`rounded-lg border py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      paymentMethod === 'applepay'
                        ? 'border-[#141413] bg-[#141413] text-white'
                        : 'border-[#141413]/15 bg-white text-[#141413]'
                    }`}
                  >
                    Apple Pay / Express
                  </button>
                </div>
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs font-medium text-[#C8381B]">
                {error}
              </p>
            )}

            {/* Order Summary */}
            <div className="rounded-xl border border-[#141413]/12 bg-white p-4 space-y-2 text-sm">
              <div className="flex justify-between text-[#141413]/75">
                <span>{activeTier.name}</span>
                <span className="font-mono tabular-nums">${activeTier.originalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-emerald-700 text-xs">
                <span>20% Ongoing Discount (No code needed)</span>
                <span className="font-mono tabular-nums">-${discountAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between border-t border-[#141413]/10 pt-2 font-semibold text-[#141413]">
                <span>Total due today</span>
                <span className="font-mono tabular-nums">${finalTotal.toFixed(2)} USD</span>
              </div>
            </div>

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#C8381B] px-5 py-3.5 text-sm font-semibold text-white hover:bg-[#AE2F15] transition-colors cursor-pointer"
            >
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span className="tabular-nums">Complete Whop Order · ${finalTotal.toFixed(2)}</span>
            </button>

            <div className="flex items-center justify-center gap-2 text-xs text-[#141413]/60">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>Instant PDF + Whop Hub delivery · {activeTier.whopProductSlug}</span>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

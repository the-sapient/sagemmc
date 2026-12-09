import React, { useEffect } from 'react';
import { X, ShieldCheck, Lock, Landmark } from 'lucide-react';
import { Product } from '../types';
import { OPayPaymentCard } from './OPayPaymentCard';
import { PAYMENT_ACCOUNT } from '../config/site';

interface CheckoutModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ product, isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !product) return null;

  const currencySymbol = product.currencySymbol || '₦';
  const currencySuffix = product.currencySuffix ? ` ${product.currencySuffix}` : '';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-obsidian/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        className="relative w-full max-w-3xl max-h-[92vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl text-slate-100 grid grid-cols-1 md:grid-cols-12 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-slate-100 rounded-lg bg-slate-900/80 hover:bg-slate-800 transition-colors z-20 cursor-pointer"
          aria-label="Close payment modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Order Summary */}
        <div className="col-span-12 md:col-span-5 bg-slate-950 p-5 sm:p-6 md:p-8 border-b md:border-b-0 md:border-r border-slate-800 flex flex-col justify-between">
          <div>
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider bg-embergold/10 text-embergold border border-embergold/20 rounded-md inline-block">
              {product.badge}
            </span>
            <h4 id="checkout-modal-title" className="text-lg sm:text-xl font-bold text-white mt-3 mb-2 pr-8 md:pr-0">
              {product.name}
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed mb-5">
              {product.shortDescription}
            </p>

            <div className="space-y-3 py-4 border-y border-slate-800/80 text-xs">
              <div className="flex justify-between gap-2 text-slate-300">
                <span>Lifetime System Access</span>
                <span className="font-semibold text-white whitespace-nowrap">
                  {currencySymbol}{product.price.toLocaleString()}{currencySuffix}
                </span>
              </div>
              {product.originalPrice && product.originalPrice > product.price && (
                <div className="flex justify-between gap-2 text-slate-400">
                  <span>Instant Savings</span>
                  <span className="text-embergold font-medium whitespace-nowrap">
                    -{currencySymbol}{(product.originalPrice - product.price).toLocaleString()}{currencySuffix}
                  </span>
                </div>
              )}
              <div className="flex justify-between gap-2 text-slate-300">
                <span>Private Community Access</span>
                <span className="text-embergold font-medium">Included Free</span>
              </div>
            </div>
          </div>

          <div className="pt-5">
            <div className="flex justify-between items-baseline gap-2 mb-4">
              <span className="text-sm text-slate-300 font-semibold">Total Due</span>
              <div className="text-right">
                <span className="text-2xl font-bold text-embergold font-mono">
                  {currencySymbol}{product.price.toLocaleString()}{currencySuffix}
                </span>
                <span className="text-xs text-slate-500 block">One-time payment • Lifetime access</span>
              </div>
            </div>

            <div className="flex items-start gap-2 text-[11px] text-slate-400 bg-slate-900/80 p-3 rounded-xl border border-slate-800/80">
              <ShieldCheck className="w-4 h-4 text-embergold shrink-0 mt-0.5" />
              <span>Instant digital onboarding via WhatsApp confirmation after transfer.</span>
            </div>
          </div>
        </div>

        {/* Right Column: OPay Transfer Details & WhatsApp Confirmation */}
        <div className="col-span-12 md:col-span-7 p-5 sm:p-6 md:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pr-8 md:pr-6">
            <h4 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <Landmark className="w-5 h-5 text-embergold shrink-0" />
              {PAYMENT_ACCOUNT.bankName} Payment Instructions
            </h4>
            <span className="text-[11px] text-slate-400 flex items-center gap-1 font-mono">
              <Lock className="w-3.5 h-3.5 text-embergold" />
              Verified Account
            </span>
          </div>

          <OPayPaymentCard
            programmeName={product.name}
            amount={product.price}
            currencySymbol={product.currencySymbol}
            currencySuffix={product.currencySuffix}
            compact
          />
        </div>
      </div>
    </div>
  );
};

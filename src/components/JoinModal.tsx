import React, { useEffect, useState } from 'react';
import { X, Sparkles, Shield, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Product, ViewId } from '../types';
import { PRODUCTS_DATA, COMBINED_OFFER_PRODUCT } from '../data/products';

interface JoinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSwitchView: (view: ViewId) => void;
}

export const JoinModal: React.FC<JoinModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onSwitchView,
}) => {
  const [selectedKey, setSelectedKey] = useState<'combined' | 'mystery-mastery' | 'mysterious-psychology' | 'profit-playbook'>('combined');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const options = [
    {
      key: 'combined' as const,
      title: 'All Three Programmes (Combined Offer)',
      subtitle: 'Psyche Hub + Marketing & Copywriting + HTG',
      price: COMBINED_OFFER_PRODUCT.price,
      badge: 'Save ₦42,000',
      product: COMBINED_OFFER_PRODUCT,
      viewId: null as ViewId | null,
    },
    {
      key: 'mystery-mastery' as const,
      title: 'Marketing & Copywriting (MMC)',
      subtitle: 'Mysterious Marketers & Copywriters • Daily Mentorship',
      price: PRODUCTS_DATA['mystery-mastery'].price,
      badge: 'Flagship',
      product: PRODUCTS_DATA['mystery-mastery'],
      viewId: 'mystery-mastery' as ViewId,
    },
    {
      key: 'mysterious-psychology' as const,
      title: 'Psyche Hub (Mysterious Psychology)',
      subtitle: 'Human Behaviour, Influence & Persuasion (18+)',
      price: PRODUCTS_DATA['mysterious-psychology'].price,
      badge: '18+ Hub',
      product: PRODUCTS_DATA['mysterious-psychology'],
      viewId: 'mysterious-psychology' as ViewId,
    },
    {
      key: 'profit-playbook' as const,
      title: 'HTG Client Acquisition',
      subtitle: 'Honest To God Client Acquisition Strategy',
      price: PRODUCTS_DATA['profit-playbook'].price,
      badge: '3-Month Class',
      product: PRODUCTS_DATA['profit-playbook'],
      viewId: 'profit-playbook' as ViewId,
    },
  ];

  const activeOption = options.find((o) => o.key === selectedKey) || options[0];

  const handleProceedToPayment = () => {
    onClose();
    onSelectProduct(activeOption.product);
  };

  const handleExploreProgramme = () => {
    onClose();
    if (activeOption.viewId) {
      onSwitchView(activeOption.viewId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const el = document.getElementById('explore-paths');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-obsidian/80 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="join-modal-title"
    >
      <div
        className="relative w-full max-w-xl max-h-[92vh] overflow-y-auto bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl shadow-embergold/5 text-slate-100 my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 p-2.5 min-w-[40px] min-h-[40px] flex items-center justify-center text-slate-400 hover:text-slate-200 rounded-lg hover:bg-slate-800 transition-colors z-10 cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-5 sm:p-6 md:p-8">
          <div className="flex items-center gap-2 text-embergold text-xs sm:text-sm font-semibold tracking-wide uppercase mb-2 pr-8">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Mystery Mastery Community</span>
          </div>
          <h3 id="join-modal-title" className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight text-white mb-2">
            Choose Your Mastery Path
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm mb-5 leading-relaxed">
            Select an individual programme or unlock all three programmes together at the combined rate, then proceed to the OPay payment details.
          </p>

          <div className="space-y-3 mb-6">
            {options.map((opt) => {
              const isSelected = selectedKey === opt.key;
              return (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setSelectedKey(opt.key)}
                  className={`w-full text-left p-3.5 sm:p-4 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                    isSelected
                      ? 'bg-embergold/10 border-embergold text-white shadow-md shadow-embergold/10'
                      : 'bg-slate-950/70 border-slate-800 hover:border-slate-700 text-slate-200'
                  }`}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-embergold border-embergold text-obsidian'
                          : 'border-slate-600'
                      }`}
                    >
                      {isSelected && <CheckCircle2 className="w-3.5 h-3.5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-sm sm:text-base leading-snug">
                          {opt.title}
                        </span>
                        <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-embergold/15 text-embergold border border-embergold/25">
                          {opt.badge}
                        </span>
                      </div>
                      <span className="text-xs text-slate-400 block mt-0.5">
                        {opt.subtitle}
                      </span>
                    </div>
                  </div>
                  <span className="font-mono font-black text-sm sm:text-base text-embergold shrink-0">
                    ₦{opt.price.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <button
              type="button"
              onClick={handleProceedToPayment}
              className="w-full py-3.5 px-5 min-h-[48px] font-bold text-sm sm:text-base bg-embergold hover:bg-embergold/90 text-obsidian rounded-xl shadow-lg shadow-embergold/20 flex items-center justify-center gap-2 transition-all cursor-pointer active:scale-[0.99]"
            >
              <span>Proceed to Payment • ₦{activeOption.price.toLocaleString()}</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </button>

            <button
              type="button"
              onClick={handleExploreProgramme}
              className="w-full py-3 px-5 min-h-[44px] font-semibold text-xs sm:text-sm bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 rounded-xl transition-colors cursor-pointer"
            >
              {activeOption.viewId ? 'Read Full Programme Details First' : 'Compare All Three Paths on Home'}
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-500 pt-4 mt-4 border-t border-slate-800/80">
            <span className="flex items-center gap-1">
              <Shield className="w-3.5 h-3.5 text-embergold" />
              Lifetime Membership
            </span>
            <span className="flex items-center gap-1">
              <Lock className="w-3.5 h-3.5 text-embergold" />
              OPay Verified Transfer
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

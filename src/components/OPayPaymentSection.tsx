import React from 'react';
import { OPayPaymentCard } from './OPayPaymentCard';
import { PAYMENT_ACCOUNT } from '../config/site';

interface OPayPaymentSectionProps {
  programmeName: string;
  amount: number;
  currencySymbol?: string;
  currencySuffix?: string;
  accentTheme?: 'gold' | 'emerald';
}

export const OPayPaymentSection: React.FC<OPayPaymentSectionProps> = ({
  programmeName,
  amount,
  currencySymbol = '₦',
  currencySuffix = 'NGN',
  accentTheme = 'gold',
}) => {
  return (
    <section id="payment-section" className="py-16 sm:py-20 bg-slate-950 border-t border-slate-900">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-8 sm:mb-10">
          <span
            className={`font-mono text-xs font-bold uppercase tracking-widest block mb-2 ${
              accentTheme === 'emerald' ? 'text-emerald-400' : 'text-embergold'
            }`}
          >
            Direct Enrollment Payment
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Complete Your Payment via {PAYMENT_ACCOUNT.bankName}
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-2">
            Transfer to the verified {PAYMENT_ACCOUNT.bankName} account below, copy the account number with one tap, and confirm on WhatsApp to get instant access.
          </p>
        </div>

        <div className="bg-slate-900/50 border border-slate-800 rounded-3xl p-4 sm:p-8 shadow-2xl">
          <OPayPaymentCard
            programmeName={programmeName}
            amount={amount}
            currencySymbol={currencySymbol}
            currencySuffix={currencySuffix}
          />
        </div>
      </div>
    </section>
  );
};

import React, { useRef, useState } from 'react';
import { Copy, Check, MessageSquare, ShieldCheck, ArrowUpRight, Landmark } from 'lucide-react';
import { PAYMENT_ACCOUNT, SITE_CONFIG } from '../config/site';

interface OPayPaymentCardProps {
  programmeName: string;
  amount: number;
  currencySymbol?: string;
  currencySuffix?: string;
  compact?: boolean;
}

export const OPayPaymentCard: React.FC<OPayPaymentCardProps> = ({
  programmeName,
  amount,
  currencySymbol = '₦',
  currencySuffix = 'NGN',
  compact = false,
}) => {
  const [copied, setCopied] = useState(false);
  const [copyStatusText, setCopyStatusText] = useState<'idle' | 'copied' | 'selected'>('idle');
  const accountSpanRef = useRef<HTMLSpanElement>(null);

  const handleCopyAccount = async () => {
    const account = PAYMENT_ACCOUNT.accountNumber;
    let didCopy = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(account);
        didCopy = true;
      } catch {
        didCopy = false;
      }
    }

    if (!didCopy) {
      const textarea = document.createElement('textarea');
      textarea.value = account;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      textarea.setSelectionRange(0, account.length);
      try {
        didCopy = document.execCommand('copy');
      } catch {
        didCopy = false;
      }
      document.body.removeChild(textarea);
    }

    if (didCopy) {
      setCopied(true);
      setCopyStatusText('copied');
      setTimeout(() => {
        setCopied(false);
        setCopyStatusText('idle');
      }, 2500);
    } else if (accountSpanRef.current && window.getSelection) {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(accountSpanRef.current);
      selection?.removeAllRanges();
      selection?.addRange(range);
      setCopyStatusText('selected');
      setTimeout(() => setCopyStatusText('idle'), 3000);
    }
  };

  const formattedAmount = `${currencySymbol}${amount.toLocaleString()}${currencySuffix ? ` ${currencySuffix}` : ''}`;

  return (
    <div className="space-y-5">
      {/* Step 1: Transfer Instructions & OPay Details */}
      <div className={`bg-slate-950 border border-slate-800 rounded-2xl ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} space-y-4`}>
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-800/80">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <Landmark className="w-4 h-4" />
            </div>
            <div>
              <span className="text-[10px] font-mono uppercase tracking-wider text-embergold font-bold block">
                Step 1 • Direct Bank Transfer
              </span>
              <h4 className="text-sm sm:text-base font-bold text-white">
                Pay via {PAYMENT_ACCOUNT.bankName}
              </h4>
            </div>
          </div>
          <span className="font-mono text-xs sm:text-sm font-black text-embergold bg-embergold/10 border border-embergold/20 px-3 py-1 rounded-lg">
            {formattedAmount}
          </span>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
          Transfer exactly <strong className="text-white">{formattedAmount}</strong> for{' '}
          <strong className="text-white">{programmeName}</strong> to the {PAYMENT_ACCOUNT.bankName} account below:
        </p>

        {/* Account Details Grid */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4 space-y-3 font-mono text-xs sm:text-sm">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-400">Bank:</span>
            <span className="text-white font-bold">{PAYMENT_ACCOUNT.bankName}</span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 py-2 border-y border-slate-800/80">
            <span className="text-slate-400">Account Number:</span>
            <div className="flex items-center gap-2.5 flex-wrap">
              <span ref={accountSpanRef} className="text-embergold font-black text-base sm:text-lg tracking-wider select-all">
                {PAYMENT_ACCOUNT.accountNumber}
              </span>
              <button
                type="button"
                onClick={handleCopyAccount}
                className={`inline-flex items-center gap-1.5 px-3 py-2 min-h-[40px] rounded-lg text-xs font-sans font-bold transition-all cursor-pointer active:scale-95 ${
                  copied
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-embergold/15 hover:bg-embergold/25 text-embergold border border-embergold/30'
                }`}
                aria-label="Copy OPay account number"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied!
                  </>
                ) : copyStatusText === 'selected' ? (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Tap Copy
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Account
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-slate-400">Account Name:</span>
            <span className="text-white font-bold text-right">{PAYMENT_ACCOUNT.accountName}</span>
          </div>
        </div>
      </div>

      {/* Step 2: WhatsApp Payment Confirmation */}
      <div className={`bg-slate-950 border border-emerald-500/20 rounded-2xl ${compact ? 'p-4 sm:p-5' : 'p-5 sm:p-6'} space-y-4`}>
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-emerald-400 font-bold block mb-1">
            Step 2 • Confirm Payment &amp; Get Access
          </span>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            Once your {PAYMENT_ACCOUNT.bankName} transfer is completed, click below to send your payment receipt to{' '}
            <strong className="text-white">{SITE_CONFIG.ownerShortName}</strong> on WhatsApp to complete your enrolment.
          </p>
        </div>

        <a
          href={SITE_CONFIG.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-3.5 px-5 min-h-[48px] rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm shadow-lg shadow-emerald-900/30 flex items-center justify-center gap-2 transition-all active:scale-[0.99]"
        >
          <MessageSquare className="w-4 h-4 shrink-0" />
          <span>Confirm Payment on WhatsApp</span>
          <ArrowUpRight className="w-4 h-4 shrink-0" />
        </a>

        <div className="flex items-center justify-center gap-2 text-[11px] text-slate-400">
          <ShieldCheck className="w-3.5 h-3.5 text-embergold shrink-0" />
          <span>Direct verification &amp; onboarding with {SITE_CONFIG.ownerName}</span>
        </div>
      </div>
    </div>
  );
};

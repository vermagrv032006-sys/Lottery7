import { Check, Copy, Gift, KeyRound } from 'lucide-react';
import { useState } from 'react';

interface CopyCodeBoxProps {
  label: string;
  code: string;
  variant?: 'gift' | 'invite';
  helperText?: string;
}

export function CopyCodeBox({
  label,
  code,
  variant = 'gift',
  helperText,
}: CopyCodeBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = code;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const isGift = variant === 'gift';

  return (
    <div
      className={`rounded-xl border p-4 transition-colors ${
        isGift
          ? 'border-amber-300/80 bg-amber-50/70'
          : 'border-red-200 bg-red-50/60'
      }`}
    >
      <div className="mb-2 flex items-center justify-center gap-2 text-sm font-semibold text-gray-900">
        {isGift ? (
          <Gift className="h-4 w-4 text-amber-600 shrink-0" aria-hidden="true" />
        ) : (
          <KeyRound className="h-4 w-4 text-brand shrink-0" aria-hidden="true" />
        )}
        <span>{label}</span>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 rounded-lg border border-dashed border-gray-300 bg-white p-2 pl-3">
        <code className="flex-1 truncate font-mono text-xs sm:text-sm font-semibold tracking-wide text-gray-900 text-center sm:text-left select-all tabular-nums">
          {code}
        </code>
        <button
          type="button"
          onClick={handleCopy}
          className={`inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2 text-xs font-semibold text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
            copied
              ? 'bg-emerald-600 focus-visible:outline-emerald-600'
              : isGift
              ? 'bg-brand-dark hover:bg-brand-deep focus-visible:outline-brand-dark'
              : 'bg-gray-900 hover:bg-gray-800 focus-visible:outline-gray-900'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              Copy Code
            </>
          )}
        </button>
      </div>

      {helperText && (
        <p className="mt-2 text-center text-xs text-gray-600">{helperText}</p>
      )}
    </div>
  );
}

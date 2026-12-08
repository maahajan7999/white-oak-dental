import React, { useEffect, useState } from 'react';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { CLINIC_DETAILS, WHATSAPP_PREFILL_TEXT } from '../data/clinicData';

interface WhatsAppModalProps {
  open: boolean;
  onClose: () => void;
}

export const WhatsAppModal: React.FC<WhatsAppModalProps> = ({ open, onClose }) => {
  const [message, setMessage] = useState(WHATSAPP_PREFILL_TEXT);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const waHref = `https://wa.me/?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0E0F10]/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="whatsapp-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-[28px] bg-[#F6F6F3] text-[#0E0F10] border border-[rgba(14,15,16,0.12)] p-6 sm:p-8 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#A9CDBF] text-[#0E0F10]">
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
            </span>
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-[0.12em] text-[#4D4F4D]">
                WhatsApp Enquiry
              </p>
              <h2
                id="whatsapp-modal-title"
                className="text-[20px] font-medium tracking-[-0.02em] text-[#0E0F10]"
              >
                Message White Oak Dental
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close WhatsApp modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[rgba(14,15,16,0.16)] text-[#0E0F10] hover:border-[#0E0F10] transition-colors cursor-pointer focus-sage"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl bg-[#E3E5E3]/75 px-4 py-3 text-[13px] text-[#353736]">
          <p className="font-medium text-[#0E0F10] tabular-nums">
            WhatsApp: {CLINIC_DETAILS.whatsapp}
          </p>
          <p className="mt-1 text-[#4D4F4D]">
            {CLINIC_DETAILS.demoNotice}. Review or edit the prefilled enquiry message below before
            opening WhatsApp.
          </p>
        </div>

        <div className="mt-5">
          <label
            htmlFor="whatsapp-prefill"
            className="block text-[13px] font-medium text-[#0E0F10] mb-2"
          >
            Prefilled Enquiry Message
          </label>
          <textarea
            id="whatsapp-prefill"
            rows={3}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-xl bg-white border border-[rgba(14,15,16,0.16)] p-3.5 text-[14px] leading-relaxed text-[#0E0F10] focus-sage"
          />
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-2 h-11 px-5 rounded-full border border-[rgba(14,15,16,0.2)] text-[13px] font-medium text-[#0E0F10] hover:border-[#0E0F10] transition-colors cursor-pointer focus-sage"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Message Copied' : 'Copy Message'}</span>
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-[#A9CDBF] text-[#0E0F10] text-[13px] font-medium hover:bg-[#96BFAF] transition-colors focus-sage"
          >
            <span>Open WhatsApp</span>
            <ExternalLink className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
};

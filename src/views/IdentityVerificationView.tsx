import React, { useState } from 'react';

interface IdentityVerificationViewProps {
  onBack: () => void;
  onVerifyComplete: () => void;
}

export const IdentityVerificationView: React.FC<IdentityVerificationViewProps> = ({
  onBack,
  onVerifyComplete,
}) => {
  const [docType, setDocType] = useState<'passport' | 'id_card' | 'license'>('passport');
  const [fileName, setFileName] = useState<string | null>('passport_sterling_alexander.pdf');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        onVerifyComplete();
      }, 1000);
    }, 1200);
  };

  return (
    <div className="pt-20 pb-28 px-4 sm:px-6 max-w-xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4 py-2 border-b border-white/5">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-[#181c22] hover:bg-[#353940] flex items-center justify-center text-[#dfe2eb] transition-colors"
        >
          <span className="material-symbols-outlined text-xl">arrow_back</span>
        </button>
        <div>
          <h1 className="font-['Playfair_Display'] font-semibold text-2xl text-[#f2ca50]">
            Identity Verification (KYC)
          </h1>
          <p className="font-['Inter'] text-xs text-[#d0c5af]">
            Verify identity to unlock unlimited high-roller withdrawal limits
          </p>
        </div>
      </div>

      {/* Verification Status Card */}
      <div className="glass-panel rounded-2xl p-5 border border-[#25a55a]/30 bg-[#25a55a]/10 flex items-center gap-4">
        <span className="material-symbols-outlined text-[#66dd8b] text-3xl">verified</span>
        <div>
          <h3 className="font-['Inter'] font-semibold text-sm text-[#dfe2eb]">KYC Level 2 Verified</h3>
          <p className="font-['Inter'] text-xs text-[#d0c5af]">Daily Withdrawal Limit: $500,000.00 USD</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Document Type selection */}
        <div className="space-y-2">
          <label className="block font-['Inter'] font-semibold text-xs text-[#d0c5af]">
            Select Document Type
          </label>
          <div className="grid grid-cols-3 gap-3">
            <button
              type="button"
              onClick={() => setDocType('passport')}
              className={`p-3 rounded-xl border font-['Inter'] text-xs font-semibold flex flex-col items-center gap-2 transition-all ${
                docType === 'passport'
                  ? 'border-[#f2ca50] bg-[#f2ca50]/15 text-[#f2ca50]'
                  : 'border-[#31353c] text-[#d0c5af] hover:border-[#f2ca50]/40'
              }`}
            >
              <span className="material-symbols-outlined text-xl">badge</span>
              Passport
            </button>
            <button
              type="button"
              onClick={() => setDocType('id_card')}
              className={`p-3 rounded-xl border font-['Inter'] text-xs font-semibold flex flex-col items-center gap-2 transition-all ${
                docType === 'id_card'
                  ? 'border-[#f2ca50] bg-[#f2ca50]/15 text-[#f2ca50]'
                  : 'border-[#31353c] text-[#d0c5af] hover:border-[#f2ca50]/40'
              }`}
            >
              <span className="material-symbols-outlined text-xl">id_card</span>
              ID Card
            </button>
            <button
              type="button"
              onClick={() => setDocType('license')}
              className={`p-3 rounded-xl border font-['Inter'] text-xs font-semibold flex flex-col items-center gap-2 transition-all ${
                docType === 'license'
                  ? 'border-[#f2ca50] bg-[#f2ca50]/15 text-[#f2ca50]'
                  : 'border-[#31353c] text-[#d0c5af] hover:border-[#f2ca50]/40'
              }`}
            >
              <span className="material-symbols-outlined text-xl">directions_car</span>
              Driver License
            </button>
          </div>
        </div>

        {/* File Drag and Drop */}
        <div className="space-y-2">
          <label className="block font-['Inter'] font-semibold text-xs text-[#d0c5af]">
            Upload Document Scan
          </label>
          <label className="border-2 border-dashed border-[#4d4635] hover:border-[#d4af37] rounded-2xl p-6 flex flex-col items-center justify-center cursor-pointer transition-colors bg-[#0a0e14]">
            <span className="material-symbols-outlined text-3xl text-[#d4af37] mb-2">cloud_upload</span>
            <p className="font-['Inter'] text-sm font-semibold text-[#dfe2eb]">
              {fileName || 'Click or drag document to upload'}
            </p>
            <p className="font-['Inter'] text-xs text-[#d0c5af] mt-1">Supports PNG, JPG, PDF up to 15MB</p>
            <input type="file" accept="image/*,.pdf" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || isSuccess}
          className={`w-full py-3.5 rounded-xl font-['Inter'] font-bold text-sm transition-all active:scale-95 ${
            isSuccess
              ? 'bg-[#25a55a] text-[#003115]'
              : 'bg-[#d4af37] text-[#554300] hover:bg-[#ffe088] btn-gold-glow'
          }`}
        >
          {isSubmitting ? 'Uploading & Validating...' : isSuccess ? 'Verification Complete ✓' : 'Update Verification Document'}
        </button>
      </form>
    </div>
  );
};

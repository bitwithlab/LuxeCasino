import React, { useState, useRef } from 'react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccessLogin: (email: string) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccessLogin }) => {
  const [step, setStep] = useState<'login' | '2fa'>('login');
  const [identifier, setIdentifier] = useState('alexander.sterling@luxe.com');
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [code, setCode] = useState<string[]>(['8', '4', '9', '2', '0', '1']);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifySuccess, setIsVerifySuccess] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  if (!isOpen) return null;

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('2fa');
    setTimeout(() => {
      inputRefs.current[0]?.focus();
    }, 100);
  };

  const handleCodeChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;
    const newCode = [...code];
    newCode[index] = value.slice(-1);
    setCode(newCode);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handle2FASubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsVerifying(true);
    setTimeout(() => {
      setIsVerifying(false);
      setIsVerifySuccess(true);
      setTimeout(() => {
        setIsVerifySuccess(false);
        onSuccessLogin(identifier);
        onClose();
      }, 1200);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity">
      {/* Container */}
      <div className="relative w-full max-w-md bg-[#0a0e14] border border-[#d4af37]/30 rounded-2xl p-6 sm:p-8 shadow-2xl overflow-hidden glass-panel">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-[#d0c5af] hover:text-[#dfe2eb] p-1.5 rounded-full hover:bg-white/10 transition-colors"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Brand Header */}
        <div className="text-center mb-6">
          <h1 className="font-['Playfair_Display'] font-bold text-3xl text-[#f2ca50] tracking-tight">
            LuxeCasino
          </h1>
          <p className="font-['Inter'] font-semibold text-xs text-[#d4af37]/70 tracking-widest uppercase mt-1">
            Private Access
          </p>
        </div>

        {step === 'login' ? (
          <div className="transition-all duration-300">
            <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#dfe2eb] mb-6">
              Welcome Back
            </h3>
            <form onSubmit={handleLoginSubmit} className="space-y-5">
              {/* Email / Phone Input */}
              <div className="space-y-1.5">
                <label className="block font-['Inter'] font-semibold text-xs text-[#d0c5af]" htmlFor="identifier">
                  Email or Phone Number
                </label>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#d0c5af] text-xl">
                    person
                  </span>
                  <input
                    id="identifier"
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder="Enter your details"
                    className="w-full bg-[#0a0e14] border border-[#4d4635] rounded-xl py-3 pl-11 pr-4 font-['Inter'] text-sm text-[#dfe2eb] placeholder-[#d0c5af]/50 focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-1.5">
                <div className="flex justify-between items-center">
                  <label className="block font-['Inter'] font-semibold text-xs text-[#d0c5af]" htmlFor="password">
                    Password
                  </label>
                  <a href="#forgot" onClick={(e) => e.preventDefault()} className="font-['Inter'] text-xs text-[#25a55a] hover:text-[#66dd8b] transition-colors">
                    Forgot Password?
                  </a>
                </div>
                <div className="relative">
                  <span className="material-symbols-outlined absolute left-3.5 top-1/2 -translate-y-1/2 text-[#d0c5af] text-xl">
                    lock
                  </span>
                  <input
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full bg-[#0a0e14] border border-[#4d4635] rounded-xl py-3 pl-11 pr-11 font-['Inter'] text-sm text-[#dfe2eb] placeholder-[#d0c5af]/50 focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#d0c5af] hover:text-[#dfe2eb] transition-colors"
                  >
                    <span className="material-symbols-outlined text-xl">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Checkbox */}
              <div className="flex items-center space-x-2.5 pt-1">
                <input
                  id="remember"
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 rounded bg-[#0a0e14] border-[#4d4635] text-[#25a55a] focus:ring-[#d4af37]"
                />
                <label htmlFor="remember" className="font-['Inter'] text-xs text-[#d0c5af] cursor-pointer select-none">
                  Keep me signed in securely
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                className="w-full mt-2 bg-[#d4af37] text-[#554300] font-['Inter'] font-semibold text-sm py-3.5 rounded-xl flex items-center justify-center space-x-2 btn-gold-glow transition-all active:scale-[0.98]"
              >
                <span>Secure Login</span>
                <span className="material-symbols-outlined text-lg">arrow_forward</span>
              </button>
            </form>

            <div className="mt-6 text-center border-t border-white/10 pt-4">
              <p className="font-['Inter'] text-xs text-[#d0c5af]">
                Don't have an account?{' '}
                <a href="#register" onClick={(e) => e.preventDefault()} className="font-semibold text-[#25a55a] hover:text-[#66dd8b] transition-colors ml-1">
                  Register Now
                </a>
              </p>
            </div>
          </div>
        ) : (
          <div className="transition-all duration-300">
            <button
              type="button"
              onClick={() => setStep('login')}
              className="flex items-center text-[#d0c5af] hover:text-[#dfe2eb] mb-4 group text-xs font-semibold"
            >
              <span className="material-symbols-outlined text-base mr-1 group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              <span>Back</span>
            </button>

            <h3 className="font-['Playfair_Display'] font-semibold text-2xl text-[#dfe2eb] mb-1">
              Two-Factor Authentication
            </h3>
            <p className="font-['Inter'] text-xs text-[#d0c5af] mb-6">
              To protect your assets, please enter the 6-digit code sent to your registered device.
            </p>

            <form onSubmit={handle2FASubmit} className="space-y-6">
              <div className="flex justify-between gap-2">
                {[0, 1, 2, 3, 4, 5].map((idx) => (
                  <input
                    key={idx}
                    ref={(el) => { inputRefs.current[idx] = el; }}
                    type="text"
                    maxLength={1}
                    value={code[idx]}
                    onChange={(e) => handleCodeChange(idx, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(idx, e)}
                    className="w-11 h-13 bg-[#0a0e14] border border-[#4d4635] rounded-xl text-center font-['Playfair_Display'] font-bold text-xl text-[#d4af37] focus:outline-none focus:border-[#d4af37] focus:ring-1 focus:ring-[#d4af37] transition-all"
                  />
                ))}
              </div>

              <button
                type="submit"
                disabled={isVerifying || verifySuccess}
                className={`w-full py-3.5 rounded-xl font-['Inter'] font-semibold text-sm flex items-center justify-center space-x-2 transition-all ${
                  verifySuccess
                    ? 'bg-[#25a55a] text-[#003115]'
                    : 'bg-[#d4af37] text-[#554300] btn-gold-glow'
                }`}
              >
                {isVerifying ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-lg">progress_activity</span>
                    <span>Verifying Code...</span>
                  </>
                ) : verifySuccess ? (
                  <>
                    <span className="material-symbols-outlined text-lg">check_circle</span>
                    <span>Access Granted</span>
                  </>
                ) : (
                  <>
                    <span>Verify Identity</span>
                    <span className="material-symbols-outlined text-lg">verified_user</span>
                  </>
                )}
              </button>
            </form>

            <div className="mt-4 text-center">
              <button
                type="button"
                onClick={() => alert('Verification code resent to your phone/email.')}
                className="font-['Inter'] text-xs font-semibold text-[#25a55a] hover:text-[#66dd8b] transition-colors"
              >
                Resend Code
              </button>
            </div>
          </div>
        )}

        {/* Footer info */}
        <div className="mt-6 flex items-center justify-center space-x-1.5 text-[#d0c5af]/60 text-[11px]">
          <span className="material-symbols-outlined text-sm">lock</span>
          <span>End-to-End Encrypted Access</span>
        </div>
      </div>
    </div>
  );
};

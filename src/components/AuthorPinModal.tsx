import { FormEvent, useEffect, useRef, useState } from 'react';
import { Eye, EyeOff, Lock, ShieldAlert, X } from 'lucide-react';

interface AuthorPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const DEFAULT_AUTHOR_PIN = '2027';

export function AuthorPinModal({
  isOpen,
  onClose,
  onSuccess,
}: AuthorPinModalProps) {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!isOpen) {
      setPin('');
      setShowPin(false);
      setErrorMsg('');
      return;
    }

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 60);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pin.trim() === DEFAULT_AUTHOR_PIN) {
      setPin('');
      setErrorMsg('');
      onSuccess();
      return;
    }
    setErrorMsg('PIN salah. Akses ke Author Tools ditolak.');
    setPin('');
    inputRef.current?.focus();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="author-pin-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#193653]/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl bg-[#F5F2E8] border border-[#193653]/15 p-6 sm:p-8 shadow-[0_28px_70px_-20px_rgba(25,54,83,0.45)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup dialog PIN"
          className="absolute right-4 top-4 p-2 rounded-xl text-[#315B75] hover:text-[#193653] hover:bg-[#193653]/8 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3.5 mb-5">
          <div className="w-12 h-12 rounded-2xl bg-[#193653] text-[#D7EF78] flex items-center justify-center shrink-0">
            <Lock className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-[#6AA99A]">
              Akses Terbatas Panitia
            </p>
            <h2
              id="author-pin-title"
              className="font-display font-extrabold text-xl text-[#193653]"
            >
              Verifikasi PIN Author Tools
            </h2>
          </div>
        </div>

        <p className="text-sm text-[#315B75] leading-relaxed mb-6">
          Masukkan PIN akses panitia untuk membuka dashboard pengelolaan
          agenda, pembicara, dan data pendaftar EDUNATION 2027.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="author-pin-input"
              className="block text-sm font-semibold text-[#193653]"
            >
              PIN Akses Panitia
            </label>
            <div className="relative">
              <input
                ref={inputRef}
                id="author-pin-input"
                type={showPin ? 'text' : 'password'}
                inputMode="numeric"
                autoComplete="off"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (errorMsg) setErrorMsg('');
                }}
                placeholder="Masukkan PIN akses..."
                className={`w-full pl-4 pr-11 py-3.5 rounded-xl bg-white border text-base font-semibold tracking-widest text-[#193653] placeholder:tracking-normal placeholder:font-normal focus:outline-none focus:ring-2 ${
                  errorMsg
                    ? 'border-red-500 focus:border-red-500 focus:ring-red-200'
                    : 'border-[#193653]/20 focus:border-[#6AA99A] focus:ring-[#6AA99A]/25'
                }`}
              />
              <button
                type="button"
                onClick={() => setShowPin((prev) => !prev)}
                aria-label={showPin ? 'Sembunyikan PIN' : 'Tampilkan PIN'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[#315B75] hover:text-[#193653] cursor-pointer"
              >
                {showPin ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="flex items-center gap-2 rounded-xl bg-red-50 border border-red-200 px-3.5 py-2.5 text-xs font-semibold text-red-700"
            >
              <ShieldAlert className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex items-center justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl border border-[#193653]/20 text-sm font-semibold text-[#315B75] hover:text-[#193653] hover:bg-white cursor-pointer transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#D7EF78] hover:bg-[#cbe660] text-[#193653] font-bold text-sm border border-[#193653]/15 cursor-pointer transition-colors"
            >
              Masuk Author Tools
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

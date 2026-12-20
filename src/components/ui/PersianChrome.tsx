import React from 'react';

export const FloatingPetals: React.FC<{ enabled: boolean }> = ({ enabled }) => {
  if (!enabled) return null;
  const petals = [
    { left: '8%', delay: '0s', duration: '14s', size: 11, color: '#f9a8d4' },
    { left: '26%', delay: '3.5s', duration: '17s', size: 9, color: '#fde047' },
    { left: '54%', delay: '1.8s', duration: '15s', size: 10, color: '#fbcfe8' },
    { left: '76%', delay: '5.2s', duration: '18s', size: 12, color: '#f9a8d4' },
    { left: '90%', delay: '2.4s', duration: '16s', size: 8, color: '#fef08a' },
  ];
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-[5]" aria-hidden="true">
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="absolute -top-6 rounded-full animate-petal opacity-70"
          style={{
            left: p.left,
            width: p.size,
            height: p.size * 0.72,
            backgroundColor: p.color,
            animationDelay: p.delay,
            animationDuration: p.duration,
            boxShadow: '0 0 6px rgba(255,255,255,0.45)',
          }}
        />
      ))}
    </div>
  );
};

interface SwitchProps {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}

export const PersianSwitch: React.FC<SwitchProps> = ({ checked, onChange, label }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    aria-label={label}
    onClick={() => onChange(!checked)}
    className={`relative w-14 h-8 rounded-full border-2 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yellow-300 shrink-0 ${
      checked
        ? 'bg-gradient-to-b from-emerald-400 to-emerald-600 border-yellow-200'
        : 'bg-gradient-to-b from-slate-600 to-slate-800 border-amber-500/60'
    }`}
  >
    <span
      className={`absolute top-0.5 w-6 h-6 rounded-full bg-gradient-to-b from-white to-amber-100 shadow-md transition-transform duration-200 ${
        checked ? 'left-0.5' : 'left-[calc(100%-1.625rem)]'
      }`}
    />
  </button>
);

export interface ToastMessage {
  id: number;
  text: string;
  tone: 'success' | 'bonus' | 'error' | 'info';
}

export const GameToast: React.FC<{ toast: ToastMessage | null }> = ({ toast }) => {
  if (!toast) return null;
  const styles: Record<ToastMessage['tone'], string> = {
    success: 'from-emerald-600 to-emerald-800 border-yellow-200 text-amber-50',
    bonus: 'from-amber-500 to-orange-700 border-yellow-100 text-white',
    error: 'from-rose-700 to-red-900 border-rose-200 text-rose-50',
    info: 'from-cyan-700 to-teal-900 border-amber-300 text-amber-50',
  };
  return (
    <div
      role="status"
      aria-live="polite"
      className={`pointer-events-none absolute top-3 left-1/2 z-[60] px-4 py-1.5 rounded-2xl border-2 bg-gradient-to-b shadow-[0_10px_25px_rgba(0,0,0,0.6)] font-bold text-xs sm:text-sm whitespace-nowrap animate-toast-in ${styles[toast.tone]}`}
    >
      {toast.text}
    </div>
  );
};

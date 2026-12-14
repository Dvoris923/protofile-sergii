
import React, { useEffect } from 'react';

export interface ToastProps {
  message: string;
  type: 'success' | 'error';
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type,
  onClose,
}) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const isSuccess = type === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-6 left-1/2 z-[9999] w-[calc(100%-32px)] max-w-md -translate-x-1/2 animate-in slide-in-from-bottom-5 fade-in duration-300"
    >
      <div className="flex items-center gap-4 rounded-2xl border border-[#d8c7a8] bg-[#f4f1e9] px-5 py-4 shadow-[0_15px_45px_rgba(30,28,23,0.18)]">

        {/* Іконка */}
        <div
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border ${
            isSuccess
              ? 'border-[#c9b28b] text-[#92784e]'
              : 'border-[#c58b7e] text-[#a45f53]'
          }`}
        >
          {isSuccess ? (
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M5 13l4 4L19 7"
              />
            </svg>
          ) : (
            <svg
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
          )}
        </div>

        {/* Текст */}
        <div className="min-w-0 flex-1">
          <p
            className={`mb-1 text-[9px] font-medium uppercase tracking-[0.2em] ${
              isSuccess ? 'text-[#92784e]' : 'text-[#a45f53]'
            }`}
          >
            {isSuccess ? 'УСПІШНО' : 'УВАГА'}
          </p>

          <p className="text-sm font-light leading-relaxed text-[#494238]">
            {message}
          </p>
        </div>

        {/* Закриття */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Закрити повідомлення"
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[#9b907e] transition-colors hover:bg-[#e8e1d5] hover:text-[#38342e]"
        >
          <svg
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="1.5"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Індикатор часу */}
      <div className="mx-5 h-[2px] overflow-hidden rounded-full bg-[#e2d9ca]">
        <div
          className={`h-full origin-left animate-[toast-progress_4s_linear_forwards] ${
            isSuccess ? 'bg-[#b69b6c]' : 'bg-[#b7796c]'
          }`}
        />
      </div>

      <style>{`
        @keyframes toast-progress {
          from { transform: scaleX(1); }
          to { transform: scaleX(0); }
        }
      `}</style>
    </div>
  );
};

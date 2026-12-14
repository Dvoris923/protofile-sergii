
'use client';

import React, { useEffect, useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import { Cormorant_Garamond } from 'next/font/google';
import { Toast } from '@/templates/Toast';

const cormorant = Cormorant_Garamond({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
});

// SUPABASE
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

export interface Review {
  id: number;
  name: string;
  text: string;
  image_url?: string;
}

const COOLDOWN_MINUTES = 10;
const COOLDOWN_MS = COOLDOWN_MINUTES * 60 * 1000;

// =====================================================
// КАРТКА ВІДГУКУ
// =====================================================

const ReviewCard: React.FC<{ review: Review; index: number }> = ({
  review,
  index,
}) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <article
      className="group relative mb-5 break-inside-avoid overflow-hidden rounded-[20px] border border-[#ded7ca] bg-[#f8f6f0] shadow-[0_12px_35px_rgba(39,37,32,0.06)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_18px_45px_rgba(39,37,32,0.12)] sm:mb-7 sm:rounded-[24px]"
    >
      {review.image_url && (
        <div className="relative w-full overflow-hidden bg-[#e8e3d9]">
          {!loaded && !error && (
            <div className="aspect-[4/5] w-full animate-pulse bg-[#e8e3d9]" />
          )}

          {error ? (
            <div className="flex aspect-[4/5] items-center justify-center text-sm text-[#898175]">
              Фото недоступне
            </div>
          ) : (
            <img
              src={review.image_url}
              alt={`Відгук від ${review.name}`}
              loading="lazy"
              decoding="async"
              onLoad={() => setLoaded(true)}
              onError={() => setError(true)}
              className={`block h-auto w-full object-cover transition-all duration-700 group-hover:scale-[1.03] ${
                loaded ? 'opacity-100' : 'absolute inset-0 opacity-0'
              }`}
            />
          )}
        </div>
      )}

      <div className="relative px-6 py-7 text-center sm:px-8 sm:py-9">

        {/* Номер відгуку */}
        <span className="absolute right-6 top-5 font-sans text-[9px] tracking-[0.2em] text-[#b7a88e]">
          {String(index + 1).padStart(2, '0')}
        </span>

        {/* Декоративні лапки */}
        <div className={`${cormorant.className} mb-2 text-5xl leading-none text-[#c9b28b]`}>
          “
        </div>

        {/* Текст */}
        <p className="whitespace-pre-wrap text-[13px] leading-[1.9] font-light text-[#615b52] sm:text-sm">
          {review.text}
        </p>

        {/* Розділювач */}
        <div className="mx-auto mt-7 h-px w-10 bg-[#c9b28b] transition-all duration-500 group-hover:w-16" />

        {/* Ім'я */}
        <h3
          className={`${cormorant.className} mt-5 text-2xl font-medium tracking-wide text-[#38342e] sm:text-[27px]`}
        >
          {review.name}
        </h3>

        <p className="mt-2 text-[8px] font-medium uppercase tracking-[0.25em] text-[#a0937e]">
          ВІДГУК КЛІЄНТА
        </p>
      </div>
    </article>
  );
};

// =====================================================
// МОДАЛЬНЕ ВІКНО ДОДАВАННЯ ВІДГУКУ
// =====================================================

interface AddReviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onReviewAdded: () => void;
  onShowToast: (message: string, type: 'success' | 'error') => void;
}

const AddReviewModal: React.FC<AddReviewModalProps> = ({
  isOpen,
  onClose,
  onReviewAdded,
  onShowToast,
}) => {
  const [name, setName] = useState('');
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !loading) onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, loading, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!supabase) {
      onShowToast('Помилка підключення до бази даних.', 'error');
      return;
    }

    const cleanName = name.trim();
    const cleanText = text.trim();

    if (!cleanName || !cleanText) {
      onShowToast('Заповніть усі поля.', 'error');
      return;
    }

    const lastReviewTime = localStorage.getItem('lastReviewTimestamp');

    if (lastReviewTime) {
      const timeSinceLastReview =
        Date.now() - parseInt(lastReviewTime, 10);

      if (
        Number.isFinite(timeSinceLastReview) &&
        timeSinceLastReview >= 0 &&
        timeSinceLastReview < COOLDOWN_MS
      ) {
        const minutesLeft = Math.ceil(
          (COOLDOWN_MS - timeSinceLastReview) / 60000
        );

        onShowToast(
          `Зачекайте ${minutesLeft} хв. перед відправкою нового відгуку.`,
          'error'
        );
        return;
      }
    }

    setLoading(true);

    try {
      const { error } = await supabase.from('reviews').insert([
        {
          name: cleanName,
          text: cleanText,
          is_approved: false,
        },
      ]);

      if (error) throw error;

      localStorage.setItem(
        'lastReviewTimestamp',
        Date.now().toString()
      );

      onShowToast(
        'Дякуємо! Ваш відгук відправлено на перевірку.',
        'success'
      );

      setName('');
      setText('');
      onClose();
      onReviewAdded();
    } catch (err) {
      console.error('Помилка Supabase:', err);

      onShowToast(
        'Не вдалося відправити відгук. Спробуйте пізніше.',
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-[#171714]/70 p-4 backdrop-blur-sm"
      onClick={() => !loading && onClose()}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="review-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-[24px] border border-[#d8cbb5] bg-[#f4f1e9] p-7 shadow-2xl sm:p-10"
      >
        <button
          type="button"
          onClick={onClose}
          disabled={loading}
          aria-label="Закрити"
          className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-[#ded5c7] text-2xl font-light text-[#827969] transition-colors hover:bg-[#e9e2d6] disabled:opacity-50"
        >
          ×
        </button>

        <div className="mb-8 text-center">
          <p className="mb-3 text-[9px] font-medium uppercase tracking-[0.28em] text-[#9d8967]">
            ВАША ІСТОРІЯ
          </p>

          <h2
            id="review-modal-title"
            className={`${cormorant.className} text-4xl text-[#38342e] sm:text-5xl`}
          >
            Залишити відгук
          </h2>

          <div className="mx-auto mt-5 h-px w-12 bg-[#c9b28b]" />

          <p className="mt-5 text-xs leading-6 text-[#82796c]">
            Поділіться своїми враженнями.
            <br />
            Ваша думка дуже важлива для мене.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          <div>
            <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-[#82796c]">
              Ваше ім'я
            </label>

            <input
              type="text"
              placeholder="Як до вас звертатися?"
              required
              maxLength={80}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-[#ded5c7] bg-white/60 px-4 py-3.5 text-sm text-[#38342e] outline-none transition-colors placeholder:text-[#b0a89c] focus:border-[#b59b70]"
            />
          </div>

          <div>
            <label className="mb-2 block text-[9px] uppercase tracking-[0.2em] text-[#82796c]">
              Ваші враження
            </label>

            <textarea
              placeholder="Напишіть декілька слів..."
              required
              maxLength={3000}
              rows={5}
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="w-full resize-none rounded-xl border border-[#ded5c7] bg-white/60 px-4 py-3.5 text-sm leading-relaxed text-[#38342e] outline-none transition-colors placeholder:text-[#b0a89c] focus:border-[#b59b70]"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-2 w-full rounded-xl border border-[#bda77f] bg-[#c9b28b] px-6 py-4 text-[10px] font-medium uppercase tracking-[0.2em] text-[#302b23] shadow-sm transition-all duration-300 hover:bg-[#b69c70] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? 'Відправлення...' : 'Надіслати відгук'}
          </button>

          <p className="text-center text-[9px] tracking-wide text-[#a39a8d]">
            Відгук з'явиться на сайті після перевірки.
          </p>
        </form>
      </div>
    </div>
  );
};

// =====================================================
// ГОЛОВНИЙ КОМПОНЕНТ
// =====================================================

export const ReviewsSection: React.FC = () => {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [toast, setToast] = useState<{
    message: string;
    type: 'success' | 'error';
  } | null>(null);

  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const fetchReviews = async () => {
    if (!supabase) {
      setLoadError('Не налаштовано підключення до Supabase.');
      setIsLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('reviews')
        .select('id, name, text, image_url')
        .eq('is_approved', true)
        .order('id', { ascending: false });

      if (error) throw error;

      setReviews((data || []) as Review[]);
      setLoadError(null);
    } catch (err) {
      console.error('Помилка завантаження відгуків:', err);

      setLoadError('Не вдалося завантажити відгуки.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchReviews();
  }, []);

  const handleShowToast = (
    message: string,
    type: 'success' | 'error'
  ) => {
    setToast({ message, type });
  };

  return (
    <section className="min-h-screen bg-[#f4f1e9] px-5 pb-24 pt-20 text-[#252621] sm:px-8 sm:pt-24 lg:px-10">

      <div className="mx-auto w-full max-w-[1320px]">

        {/* ЗАГОЛОВОК */}
        <div className="mb-12 text-center sm:mb-16">

          

          <h1
            className={`${cormorant.className} text-5xl font-normal tracking-tight text-[#38342e] sm:text-6xl lg:text-7xl`}
          >
            Відгуки
          </h1>

          <div className="mx-auto mt-6 h-px w-16 bg-[#c9b28b]" />

        

          {/* КНОПКА */}
          <button
            type="button"
            onClick={() => setIsModalOpen(true)}
            className="group mt-9 inline-flex items-center gap-4 rounded-full border border-[#c9b28b] bg-transparent px-7 py-3.5 text-[9px] font-medium uppercase tracking-[0.2em] text-[#776344] transition-all duration-300 hover:bg-[#c9b28b] hover:text-[#29251f]"
          >
            Залишити відгук

            <span className="text-lg transition-transform duration-300 group-hover:translate-x-1">
              →
            </span>
          </button>
        </div>

        {/* ЗАВАНТАЖЕННЯ */}
        {isLoading ? (
          <div className="py-24 text-center">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-2 border-[#d8cbb5] border-t-[#9d8967]" />

            <p className="mt-5 text-xs tracking-widest text-[#82796c]">
              ЗАВАНТАЖЕННЯ ВІДГУКІВ...
            </p>
          </div>
        ) : loadError ? (
          <div className="py-20 text-center">
            <p className="text-sm text-[#9b665e]">{loadError}</p>

            <button
              type="button"
              onClick={() => {
                setIsLoading(true);
                void fetchReviews();
              }}
              className="mt-5 border-b border-[#c9b28b] pb-1 text-xs text-[#806b4d]"
            >
              Спробувати ще раз
            </button>
          </div>
        ) : reviews.length > 0 ? (
          <>
            {/* DESKTOP: 3 КОЛОНКИ */}
            <div className="hidden items-start gap-6 lg:grid lg:grid-cols-3">
              {[0, 1, 2].map((columnIndex) => (
                <div key={columnIndex} className="min-w-0">
                  {reviews
                    .filter((_, index) => index % 3 === columnIndex)
                    .map((review, index) => (
                      <ReviewCard
                        key={review.id}
                        review={review}
                        index={columnIndex + index * 3}
                      />
                    ))}
                </div>
              ))}
            </div>

            {/* MOBILE / TABLET: 2 КОЛОНКИ */}
            <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2 sm:gap-5 lg:hidden">
              {[0, 1].map((columnIndex) => (
                <div key={columnIndex} className="min-w-0">
                  {reviews
                    .filter((_, index) => index % 2 === columnIndex)
                    .map((review, index) => (
                      <ReviewCard
                        key={review.id}
                        review={review}
                        index={columnIndex + index * 2}
                      />
                    ))}
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="py-24 text-center">

            <div className={`${cormorant.className} text-5xl text-[#c9b28b]`}>
              “
            </div>

            <h3
              className={`${cormorant.className} mt-3 text-3xl text-[#51483b]`}
            >
              Тут народжуються теплі історії
            </h3>

            <p className="mt-4 text-xs text-[#82796c]">
              Поки що відгуків немає. Будьте першими!
            </p>
          </div>
        )}

        {/* НИЖНІЙ ДЕКОР */}
        {reviews.length > 0 && !isLoading && (
          <div className="mt-16 text-center sm:mt-24">
            <div className="mx-auto h-px w-12 bg-[#c9b28b]" />

            <p
              className={`${cormorant.className} mt-6 text-2xl italic text-[#8d806c]`}
            >
              Дякую за довіру
            </p>
          </div>
        )}
      </div>

      {/* МОДАЛЬНЕ ВІКНО */}
      <AddReviewModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onReviewAdded={fetchReviews}
        onShowToast={handleShowToast}
      />

      {/* TOAST */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </section>
  );
};

export { ReviewsSection as Reviews };

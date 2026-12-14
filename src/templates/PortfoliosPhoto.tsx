'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { Cormorant_Garamond } from 'next/font/google';
import { createClient } from '@supabase/supabase-js';

const cormorant = Cormorant_Garamond({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
});

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase =
  supabaseUrl && supabaseAnonKey
    ? createClient(supabaseUrl, supabaseAnonKey)
    : null;

type PortfolioCategory =
  | 'Весілля та обряди'
  | 'Персональні зйомки та події'
  | 'Сімейні історії'
  | 'Садочки'
  | 'Школа';

interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  image: string;
  isCover: boolean;
}

interface PortfolioRow {
  id: number;
  title: string | null;
  section: string | null;
  category: string | null;
  image_url: string | null;
  is_cover: boolean | null;
  created_at: string | null;
}

const MAIN_CATEGORIES: PortfolioCategory[] = [
  'Весілля та обряди',
  'Персональні зйомки та події',
  'Сімейні історії',
  'Садочки',
  'Школа',
];

const CATEGORY_DETAILS: Record<PortfolioCategory, string> = {
  'Весілля та обряди': 'РАНОК · ЦЕРЕМОНІЯ · ПРОГУЛЯНКА',
  'Персональні зйомки та події': 'ПОРТРЕТ · СТУДІЯ · ПРИРОДНЕ СВІТЛО',
  'Сімейні історії': 'ВДОМА · НА ПРИРОДІ',
  Садочки: 'ДИТЯЧІ СПОГАДИ · СВЯТА',
  Школа: 'ВИПУСКНІ · ШКІЛЬНІ ІСТОРІЇ',
};

function normalizeCategory(value: string): PortfolioCategory | null {
  const category = value.toLowerCase().trim();

  if (
    category.includes('весіл') ||
    category.includes('обряд') ||
    category.includes('церемон')
  ) {
    return 'Весілля та обряди';
  }

  if (
    category.includes('персональ') ||
    category.includes('портрет') ||
    category.includes('індивідуаль') ||
    category.includes('студійн') ||
    category.includes('поді')
  ) {
    return 'Персональні зйомки та події';
  }

  if (
    category.includes('сімейн') ||
    category.includes("сім'я") ||
    category.includes('родин')
  ) {
    return 'Сімейні історії';
  }

  if (category.includes('садоч') || category.includes('садок')) {
    return 'Садочки';
  }

  if (
    category.includes('школ') ||
    category.includes('випуск') ||
    category.includes('4 клас') ||
    category.includes('9-11')
  ) {
    return 'Школа';
  }

  return null;
}

const PortfolioPhotoCard: React.FC<{
  item: PortfolioItem;
  onClick: () => void;
}> = ({ item, onClick }) => {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Переглянути ${item.title}`}
      className="group relative mb-4 block w-full overflow-hidden rounded-xl bg-[#e8e3d9] text-left sm:mb-6"
    >
      {!loaded && !error && (
        <div className="aspect-[4/5] w-full animate-pulse bg-[#e8e3d9]" />
      )}
      {error ? (
        <div className="flex aspect-[4/5] items-center justify-center text-sm text-[#78746c]">
          Фото недоступне
        </div>
      ) : (
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setError(true)}
          className={`block h-auto w-full object-cover transition-all duration-700 ease-out group-hover:scale-[1.04] ${
            loaded ? 'opacity-100' : 'absolute inset-0 opacity-0'
          }`}
        />
      )}
    </button>
  );
};

export const PortfoliosPhoto: React.FC = () => {
  const [activeCategory, setActiveCategory] =
    useState<PortfolioCategory | null>(null);
  const [selectedImage, setSelectedImage] =
    useState<PortfolioItem | null>(null);
  const [dbItems, setDbItems] = useState<PortfolioItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchPortfolio() {
      if (!supabase) {
        setLoadError('Не налаштовано підключення до Supabase.');
        setIsLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('portfolio')
          .select(
            'id, title, section, category, image_url, is_cover, created_at'
          )
          .eq('section', 'Портфоліо')
          .not('image_url', 'is', null)
          .order('is_cover', { ascending: false })
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (cancelled) return;

        const formattedData: PortfolioItem[] = ((data || []) as PortfolioRow[])
          .map((row) => {
            const category = normalizeCategory(row.category || '');
            const image = row.image_url?.trim();

            if (!category || !image) return null;

            return {
              id: String(row.id),
              title: row.title || `Фото ${row.id}`,
              category,
              image,
              isCover: row.is_cover === true,
            };
          })
          .filter((item): item is PortfolioItem => item !== null);

        setDbItems(formattedData);
      } catch (error) {
        console.error('Помилка Supabase:', error);
        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : 'Не вдалося завантажити фотографії.'
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    }

    void fetchPortfolio();

    return () => {
      cancelled = true;
    };
  }, []);

  const categoryStats = useMemo(
    () =>
      MAIN_CATEGORIES.map((category) => {
        const items = dbItems.filter((item) => item.category === category);
        const cover = items.find((item) => item.isCover) || items[0];

        return {
          title: category,
          count: items.length,
          coverImage: cover?.image || null,
        };
      }),
    [dbItems]
  );

  const filteredItems = useMemo(
    () =>
      activeCategory
        ? dbItems.filter((item) => item.category === activeCategory)
        : [],
    [dbItems, activeCategory]
  );

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedImage(null);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedImage]);

  const renderCategoryCard = (
    category: (typeof categoryStats)[number],
    index: number
  ) => {
    const number = String(index + 1).padStart(2, '0');

    return (
      <button
        key={category.title}
        type="button"
        onClick={() => setActiveCategory(category.title)}
        className={`group relative isolate block aspect-[3/4] w-full overflow-hidden rounded-[22px] border border-[#d8d1c5]/70 bg-[#77766f] text-left shadow-[0_18px_45px_rgba(39,37,32,0.12)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(39,37,32,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6ad83] focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f1e9] sm:rounded-[24px] ${
          index === 3
            ? 'lg:col-span-4 lg:col-start-3'
            : index === 4
              ? 'lg:col-span-4 lg:col-start-7'
              : 'lg:col-span-4'
        }`} 
      >
        {category.coverImage && (
          <img
            src={category.coverImage}
            alt={category.title}
            loading="lazy"
            decoding="async"
            onError={(event) => {
              event.currentTarget.style.display = 'none';
            }}
            className="absolute inset-0 z-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
          />
        )}

        <div className="absolute inset-0 z-10 bg-[#242521]/[0.18] transition-colors duration-500 group-hover:bg-[#242521]/[0.08]" />
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#171916]/85 via-[#272923]/15 to-[#292b27]/10" />
        <div className="absolute inset-0 z-10 ring-1 ring-inset ring-white/10 transition-all duration-500 group-hover:ring-white/30" />

        <span className="absolute left-6 top-6 z-20 font-sans text-[10px] font-medium tracking-[0.28em] text-[#f3eee3]/90 sm:left-7 sm:top-7">
          {number}
        </span>

        <span className="absolute right-6 top-6 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#f3eee3]/55 bg-white/[0.04] text-[17px] font-light text-[#f8f5ee] backdrop-blur-[2px] transition-all duration-500 group-hover:rotate-45 group-hover:border-[#c9b28b] group-hover:bg-[#c9b28b] group-hover:text-[#252621] sm:right-7 sm:top-7 sm:h-12 sm:w-12">
          ↗
        </span>

        <div className="absolute bottom-0 left-0 right-0 z-20 p-6 sm:p-7 lg:p-8">
          <p className="mb-3 font-sans text-[8px] font-medium uppercase tracking-[0.24em] text-[#d7c6a5] sm:text-[9px]">
            {CATEGORY_DETAILS[category.title]}
          </p>
          <h3
            className={`${cormorant.className} max-w-[95%] text-[30px] font-normal leading-[1.02] tracking-[-0.025em] text-[#f8f5ee] sm:text-[34px] lg:text-[32px] xl:text-[36px]`}
          >
            {category.title}
          </h3>
          <div className="mt-4 h-px w-8 bg-[#c9b28b] transition-all duration-500 group-hover:w-16" />
          <span className="sr-only">
            {isLoading ? 'Завантаження' : `${category.count} фото`}
          </span>
        </div>
      </button>
    );
  };

  return (
    <section className="min-h-screen bg-[#f4f1e9] px-5 pb-20 pt-20 text-[#252621] sm:px-8 sm:pb-24 sm:pt-20 lg:px-10 lg:pb-28 lg:pt-[88px]">
      <div className="mx-auto w-full max-w-[1320px]">
        {!activeCategory ? (
          <>
            {loadError && (
              <p className="mb-5 text-sm text-red-600">{loadError}</p>
            )}

            <div className="grid grid-cols-1 items-start gap-5 sm:grid-cols-2 sm:gap-5 lg:grid-cols-12 lg:gap-x-[22px] lg:gap-y-6">
              {categoryStats.map((category, index) =>
                renderCategoryCard(category, index)
              )}
            </div>

            {!isLoading && !loadError && dbItems.length === 0 && (
              <p className="mt-8 text-center text-sm text-[#78746c]">
                У базі даних поки немає фотографій портфоліо.
              </p>
            )}
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={() => {
                setActiveCategory(null);
                setSelectedImage(null);
              }}
              className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#e2ddd5] bg-white px-5 py-2.5 text-sm font-medium text-[#1c1b19] shadow-sm transition-colors hover:bg-[#1c1b19] hover:text-white"
            >
              <span>←</span>
              Назад до категорій
            </button>

            <div className="mb-10 text-center sm:mb-14">
              <p className="mb-2 text-[10px] uppercase tracking-[0.22em] text-[#8b8275]">
                КАТЕГОРІЯ ПОРТФОЛІО
              </p>
              <h2
                className={`${cormorant.className} text-4xl font-normal sm:text-5xl lg:text-6xl`}
              >
                {activeCategory}
              </h2>
              <p className="mt-3 text-sm text-[#777168]">
                {filteredItems.length} фотографій
              </p>
            </div>

            {isLoading ? (
              <div className="py-24 text-center text-sm text-[#78746c]">
                Завантаження фотографій...
              </div>
            ) : loadError ? (
              <div className="py-24 text-center text-sm text-red-600">
                Помилка завантаження: {loadError}
              </div>
            ) : filteredItems.length > 0 ? (
              <>
                <div className="hidden items-start gap-6 lg:grid lg:grid-cols-3">
                  {[0, 1, 2].map((columnIndex) => (
                    <div key={columnIndex} className="min-w-0">
                      {filteredItems
                        .filter((_, index) => index % 3 === columnIndex)
                        .map((item) => (
                          <PortfolioPhotoCard
                            key={item.id}
                            item={item}
                            onClick={() => setSelectedImage(item)}
                          />
                        ))}
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 items-start gap-3 lg:hidden sm:gap-5">
                  {[0, 1].map((columnIndex) => (
                    <div key={columnIndex} className="min-w-0">
                      {filteredItems
                        .filter((_, index) => index % 2 === columnIndex)
                        .map((item) => (
                          <PortfolioPhotoCard
                            key={item.id}
                            item={item}
                            onClick={() => setSelectedImage(item)}
                          />
                        ))}
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="py-24 text-center text-[#78746c]">
                У цій категорії поки немає робіт.
              </div>
            )}
          </>
        )}
      </div>

      {selectedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Перегляд фотографії"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-3 backdrop-blur-md sm:p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            type="button"
            onClick={() => setSelectedImage(null)}
            aria-label="Закрити фотографію"
            className="absolute right-5 top-5 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/10 text-xl text-white transition-colors hover:bg-white/20"
          >
            ✕
          </button>
          <div
            className="flex max-h-[90vh] max-w-6xl flex-col items-center"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[82vh] max-w-full rounded-xl object-contain shadow-2xl"
            />
            <p className="mt-4 text-center text-xs uppercase tracking-[0.18em] text-white/80">
              {selectedImage.category}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfoliosPhoto;

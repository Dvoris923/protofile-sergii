'use client';

import React, { useState, useMemo } from 'react';
import { Cormorant_Garamond } from 'next/font/google';

const cormorant = Cormorant_Garamond({
  subsets: ['cyrillic', 'latin'],
  weight: ['400', '500', '600'],
});

export interface PortfolioItem {
  id: string;
  title: string;
  category:
    | 'Весілля та обряди'
    | 'Персональні зйомки та події'
    | 'Сімейні історії'
    | 'Садочки'
    | 'Школа';
  gradeGroup?: '4 класи' | '9-11 класи';
  image: string;
}

const MAIN_CATEGORIES = [
  'Весілля та обряди',
  'Персональні зйомки та події',
  'Сімейні історії',
  'Садочки',
  'Школа',
] as const;

const getDistributedColumns = (items: PortfolioItem[], columnCount: number) => {
  const columns: PortfolioItem[][] = Array.from({ length: columnCount }, () => []);
  items.forEach((item, index) => {
    columns[index % columnCount].push(item);
  });
  return columns;
};

const PortfolioPhotoCard: React.FC<{ item: PortfolioItem; onClick: () => void }> = ({
  item,
  onClick,
}) => {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      onClick={onClick}
      className="group relative overflow-hidden rounded-2xl bg-[#EFECE6] cursor-pointer break-inside-avoid mb-4 sm:mb-6"
    >
      {!isLoaded && <div className="w-full aspect-[3/4] bg-[#E8E3D9] animate-pulse" />}
      <img
        src={item.image}
        alt={item.title}
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        className={`w-full h-auto object-cover rounded-2xl transition-transform duration-700 group-hover:scale-105 ${
          isLoaded ? 'opacity-100 block' : 'opacity-0 absolute inset-0'
        }`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5 pointer-events-none rounded-2xl">
        <span className="text-xs uppercase tracking-wider text-[#E5B85C] font-medium">
          {item.gradeGroup ? `${item.category} • ${item.gradeGroup}` : item.category}
        </span>
      </div>
    </div>
  );
};

export  const PortfoliosPhoto: React.FC<{ initialLocalItems?: PortfolioItem[] }> = ({
  initialLocalItems = [],
}) => {
  const [activeCategory, setActiveCategory] = useState<(typeof MAIN_CATEGORIES)[number] | null>(
    null
  );
  const [gradeGroup, setGradeGroup] = useState<'Всі класи' | '4 класи' | '9-11 класи'>('Всі класи');
  const [selectedImage, setSelectedImage] = useState<PortfolioItem | null>(null);

  const allItems = useMemo(() => initialLocalItems, [initialLocalItems]);

  const categoryStats = useMemo(() => {
    return MAIN_CATEGORIES.map((cat) => {
      const items = allItems.filter((item) => item.category === cat);
      return {
        title: cat,
        count: items.length,
        coverImage: items.length > 0 ? items[0].image : null,
      };
    });
  }, [allItems]);

  const filteredItems = useMemo(() => {
    if (!activeCategory) return [];
    return allItems.filter((item) => {
      if (item.category !== activeCategory) return false;
      if (activeCategory === 'Школа' && gradeGroup !== 'Всі класи') {
        if (item.gradeGroup !== gradeGroup) return false;
      }
      return true;
    });
  }, [allItems, activeCategory, gradeGroup]);

  return (
    <section className="min-h-screen bg-[#F9F7F3] text-[#1C1B19] py-16 sm:py-24 px-4 sm:px-8">
      <div className="max-w-6xl mx-auto">
        {!activeCategory ? (
          <div>
            <div className="mb-10 sm:mb-12">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#78746C] font-medium mb-2">
                ФОТОГРАФІЯ — ЦЕ ІСТОРІЯ
              </p>
              <div className="flex items-center gap-6">
                <h2
                  className={`${cormorant.className} text-5xl sm:text-6xl font-normal tracking-tight text-[#1C1B19]`}
                >
                  Портфоліо
                </h2>
                <div className="hidden sm:block h-[1px] bg-[#E2DDD5] w-64 mt-3" />
              </div>
              <p className="text-sm text-[#6E6A63] mt-3 max-w-xs leading-relaxed">
                Виберіть категорію, щоб переглянути найкращі роботи
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
              {categoryStats.map((cat, index) => {
                const isFeatured = index === 0;
                const isSchool = cat.title === 'Школа';

                return (
                  <div
                    key={cat.title}
                    onClick={() => {
                      setActiveCategory(cat.title);
                      setGradeGroup('Всі класи');
                    }}
                    className={`group relative overflow-hidden rounded-2xl cursor-pointer bg-[#2A2622] shadow-sm hover:shadow-xl transition-all duration-500 ${
                      isFeatured
                        ? 'md:row-span-2 h-[340px] md:h-[460px]'
                        : 'h-[220px] md:h-[220px]'
                    }`}
                  >
                    {cat.coverImage ? (
                      <img
                        src={cat.coverImage}
                        alt={cat.title}
                        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-[#3A352F] to-[#1F1C18]" />
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent transition-opacity duration-300" />

                    {isSchool && (
                      <div className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm text-[#1C1B19] text-xs font-medium px-3 py-1 rounded-full shadow-sm">
                        2 підкатегорії
                      </div>
                    )}

                    <div className="absolute bottom-0 left-0 right-0 p-6 z-10 flex flex-col justify-end">
                      <h3
                        className={`${cormorant.className} ${
                          isFeatured ? 'text-2xl sm:text-3xl' : 'text-xl sm:text-2xl'
                        } text-white font-medium tracking-wide mb-1.5`}
                      >
                        {cat.title}
                      </h3>

                      <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#E5B85C] font-medium">
                        <span>{cat.count} фото</span>
                        {isSchool ? (
                          <>
                            <span className="text-white/60 mx-0.5">•</span>
                            <span>обрати клас</span>
                            <span className="transition-transform duration-300 group-hover:translate-y-0.5">
                              ⌄
                            </span>
                          </>
                        ) : (
                          <span className="transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div>
            <button
              onClick={() => setActiveCategory(null)}
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-[#1C1B19] bg-white border border-[#E2DDD5] hover:bg-[#1C1B19] hover:text-white transition-colors px-5 py-2.5 rounded-full shadow-sm"
            >
              <span>←</span> Назад до категорій
            </button>

            <div className="text-center mb-10">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#78746C] mb-2">
                КАТЕГОРІЯ ПОРТФОЛІО
              </p>
              <h2
                className={`${cormorant.className} text-4xl sm:text-5xl font-normal text-[#1C1B19]`}
              >
                {activeCategory}
              </h2>
            </div>

            {activeCategory === 'Школа' && (
              <div className="flex justify-center gap-1.5 mb-10 bg-white border border-[#E2DDD5] rounded-full w-fit mx-auto p-1.5 shadow-sm">
                {(['Всі класи', '4 класи', '9-11 класи'] as const).map((grade) => (
                  <button
                    key={grade}
                    onClick={() => setGradeGroup(grade)}
                    className={`px-5 sm:px-7 py-2 rounded-full text-xs sm:text-sm font-medium transition-all ${
                      gradeGroup === grade
                        ? 'bg-[#1C1B19] text-white shadow-sm'
                        : 'text-[#6E6A63] hover:text-[#1C1B19]'
                    }`}
                  >
                    {grade}
                  </button>
                ))}
              </div>
            )}

            {filteredItems.length > 0 ? (
              <>
                <div className="hidden lg:grid grid-cols-3 gap-6 items-start">
                  {getDistributedColumns(filteredItems, 3).map((colItems, colIndex) => (
                    <div key={colIndex} className="flex flex-col">
                      {colItems.map((item) => (
                        <PortfolioPhotoCard
                          key={item.id}
                          item={item}
                          onClick={() => setSelectedImage(item)}
                        />
                      ))}
                    </div>
                  ))}
                </div>

                <div className="grid lg:hidden grid-cols-2 gap-4 items-start">
                  {getDistributedColumns(filteredItems, 2).map((colItems, colIndex) => (
                    <div key={colIndex} className="flex flex-col">
                      {colItems.map((item) => (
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
              <div className="text-center py-20 text-[#78746C]">
                У цій категорії поки немає робіт.
              </div>
            )}
          </div>
        )}
      </div>

      {/* Модальне вікно перегляду (Lightbox) */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 transition-opacity duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-5xl max-h-[90vh] transition-transform duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              aria-label="Закрити"
              className="absolute -top-10 right-0 text-white/80 hover:text-white text-xl px-2 py-1"
            >
              ✕
            </button>
            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="max-h-[82vh] w-auto object-contain rounded-xl shadow-2xl"
            />
            <div className="mt-3 text-center">
              <span className="text-xs uppercase tracking-widest text-[#E5B85C] font-medium">
                {selectedImage.gradeGroup
                  ? `${selectedImage.category} • ${selectedImage.gradeGroup}`
                  : selectedImage.category}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
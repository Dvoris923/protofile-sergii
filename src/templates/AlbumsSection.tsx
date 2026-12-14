
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createClient } from '@supabase/supabase-js';
import { ALBUM_CATEGORIES, CategoryData } from '@/data/albumData';
import { AlbumGallery } from './AlbumGallery';

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const supabase =
  SUPABASE_URL && SUPABASE_ANON_KEY
    ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
    : null;

type AlbumCategory = CategoryData & {
  count?: number;
  galleryImages?: string[];
  coverImage?: string;
};

const CATEGORY_DETAILS: Record<string, string> = {
  Весілля: 'ВЕСІЛЬНІ АЛЬБОМИ · ЦЕРЕМОНІЯ',
  'Випускні альбоми': 'ШКОЛА · ВИПУСКНІ · СПОГАДИ',
  'Дитячі альбоми': 'ДИТИНСТВО · САДОЧОК · РОДИНА',
  Сімейні: 'СІМЕЙНІ ІСТОРІЇ · ТЕПЛІ МОМЕНТИ',
  default: 'ІСТОРІЇ · МОМЕНТИ · СПОГАДИ',
};

const getCategoryDescription = (title: string) =>
  CATEGORY_DETAILS[title] ?? CATEGORY_DETAILS.default;

export const AlbumsSection: React.FC = () => {
  const [categories, setCategories] = useState<AlbumCategory[]>(
    ALBUM_CATEGORIES as AlbumCategory[],
  );

  const [selectedCategory, setSelectedCategory] =
    useState<CategoryData | null>(null);

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const router = useRouter();

  useEffect(() => {
    let cancelled = false;

    const fetchAlbumImages = async () => {
      if (!supabase) {
        setLoadError('Не налаштовано підключення до Supabase.');
        setLoading(false);
        return;
      }

      try {
        const { data, error } = await supabase
          .from('portfolio')
          .select('id, title, category, image_url, is_cover, created_at')
          .eq('section', 'Альбоми')
          .not('image_url', 'is', null)
          .order('is_cover', { ascending: false })
          .order('created_at', { ascending: false });

        if (error) throw error;
        if (cancelled) return;

        const updatedCategories = ALBUM_CATEGORIES.map((category) => {
          const matchedRows = (data ?? []).filter(
            (item) => item.category?.trim() === category.title,
          );

          const images = matchedRows
            .map((item) => item.image_url?.trim())
            .filter((image): image is string => Boolean(image));

          const coverRow =
            matchedRows.find((item) => item.is_cover) ?? matchedRows[0];

          return {
            ...category,
            galleryImages: images.length
              ? images
              : (category.galleryImages ?? []),
            coverImage:
              coverRow?.image_url?.trim() ||
              images[0] ||
              category.coverImage,
            count: images.length || category.galleryImages?.length || 0,
          };
        }) as AlbumCategory[];

        setCategories(updatedCategories);
      } catch (error) {
        console.error('Помилка завантаження альбомів:', error);

        if (!cancelled) {
          setLoadError(
            error instanceof Error
              ? error.message
              : 'Не вдалося завантажити альбоми.',
          );
        }
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    void fetchAlbumImages();

    return () => {
      cancelled = true;
    };
  }, []);

  if (selectedCategory) {
    return (
      <AlbumGallery
        category={selectedCategory}
        onBack={() => setSelectedCategory(null)}
        onOpenCalculator={() => router.push('/calculator')}
      />
    );
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#f4f1e9]">
        <p className="font-sans text-[10px] uppercase tracking-[0.24em] text-[#827866]">
          Завантаження альбомів...
        </p>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#f4f1e9] px-5 pb-20 pt-24 text-[#252621] sm:px-8 sm:pb-24 lg:px-10 lg:pt-28">

      <div className="mx-auto w-full max-w-[1500px]">

        {/* Заголовок */}
       
        {loadError && (
          <p className="mb-6 text-sm text-red-700">
            {loadError}
          </p>
        )}

        {/* Горизонтальні категорії */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

          {categories.map((category, index) => {
            const number = String(index + 1).padStart(2, '0');

            const count =
              category.count ?? category.galleryImages?.length ?? 0;

            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedCategory(category)}
                aria-label={`Відкрити альбом: ${category.title}`}
                className="group relative flex aspect-[1.45/1] w-full overflow-hidden rounded-[20px] border border-[#d8d1c5]/70 bg-[#77766f] text-left shadow-[0_14px_35px_rgba(39,37,32,0.10)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_22px_45px_rgba(39,37,32,0.18)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#c6ad83] sm:aspect-[1.35/1] lg:rounded-[24px]"
              >

                {/* Обкладинка */}
                {category.coverImage && (
                  <img
                    src={category.coverImage}
                    alt={category.title}
                    loading="lazy"
                    decoding="async"
                    onError={(event) => {
                      console.error(
                        'Не вдалося завантажити обкладинку:',
                        category.title,
                        category.coverImage,
                      );
                      event.currentTarget.style.display = 'none';
                    }}
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.06]"
                  />
                )}

                {/* Затемнення */}
                <div className="absolute inset-0 bg-[#242521]/20 transition-colors duration-500 group-hover:bg-[#242521]/10" />

                <div className="absolute inset-0 bg-gradient-to-t from-[#171916]/85 via-[#272923]/20 to-[#292b27]/10" />

                {/* Номер */}
                <span className="absolute left-5 top-5 z-10 font-sans text-[9px] tracking-[0.28em] text-white/90 sm:left-6 sm:top-6">
                  {number}
                </span>

                {/* Стрілка */}
                <span className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/60 bg-white/[0.05] text-base font-light text-white backdrop-blur-sm transition-all duration-500 group-hover:rotate-45 group-hover:border-[#c9b28b] group-hover:bg-[#c9b28b] group-hover:text-[#252621] sm:right-6 sm:top-6 sm:h-11 sm:w-11">
                  ↗
                </span>

                {/* Текст */}
                <div className="absolute bottom-0 left-0 right-0 z-10 p-5 sm:p-6 lg:p-7">

                  <p className="mb-2 font-sans text-[8px] font-medium uppercase tracking-[0.22em] text-[#d7c6a5] sm:text-[9px]">
                    {getCategoryDescription(category.title)}
                  </p>

                  <h3 className="max-w-[95%] font-serif text-[27px] font-normal leading-[1.08] tracking-[-0.02em] text-[#f8f5ee] sm:text-[30px] lg:text-[32px]">
                    {category.title}
                  </h3>

                  <div className="mt-4 flex items-center gap-3">

                    <span className="font-sans text-[9px] font-medium tracking-[0.22em] text-[#e4d4b5]">
                      {count} ФОТО
                    </span>

                    <span className="h-px w-8 bg-[#c9b28b]/80 transition-all duration-500 group-hover:w-14" />

                    <span className="font-sans text-[9px] uppercase tracking-[0.14em] text-white/70 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                      Переглянути
                    </span>

                  </div>
                </div>

              </button>
            );
          })}

        </div>

        {/* Калькулятор */}
        <div className="mt-16 flex flex-col items-center border-t border-[#b9ad99]/45 pt-10 sm:mt-20">

         

          <Link
            href="/calculator"
            className="border border-[#8f826d] px-8 py-4 font-sans text-[10px] font-medium uppercase tracking-[0.2em] text-[#292a25] transition-all duration-300 hover:border-[#292a25] hover:bg-[#292a25] hover:text-[#f8f5ee] sm:px-10"
          >
            Розрахувати вартість альбому
          </Link>

        </div>

      </div>
    </section>
  );
};

export default AlbumsSection;

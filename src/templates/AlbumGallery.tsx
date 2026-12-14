
import React, { useState, useEffect } from 'react';
import { CategoryData } from '@/data/albumData';

interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  category: string;
}

interface AlbumGalleryProps {
  category: CategoryData & { galleryImages?: string[] };
  onBack: () => void;
  onOpenCalculator: () => void;
}

interface PortfolioLightboxProps {
  selectedImage: PortfolioItem | null;
  images: string[];
  onClose: () => void;
  onChange: (image: string, index: number) => void;
}

const PortfolioLightbox: React.FC<PortfolioLightboxProps> = ({
  selectedImage,
  images,
  onClose,
  onChange,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (selectedImage) {
      const index = images.indexOf(selectedImage.image);
      setCurrentIndex(index >= 0 ? index : 0);
    }
  }, [selectedImage, images]);

  useEffect(() => {
    if (!selectedImage) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();

      if (event.key === 'ArrowRight') {
        showNext();
      }

      if (event.key === 'ArrowLeft') {
        showPrevious();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedImage, currentIndex]);

  if (!selectedImage) return null;

  const showNext = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    setCurrentIndex(nextIndex);
    onChange(images[nextIndex], nextIndex);
  };

  const showPrevious = () => {
    const previousIndex =
      (currentIndex - 1 + images.length) % images.length;

    setCurrentIndex(previousIndex);
    onChange(images[previousIndex], previousIndex);
  };

  return (
    <div
      className="fixed inset-0 z-[9999] bg-black/95 flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Закрити"
        className="absolute top-5 right-5 z-20 text-white/80 hover:text-white text-4xl transition-colors"
      >
        ×
      </button>

      {/* Previous */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            showPrevious();
          }}
          aria-label="Попереднє фото"
          className="absolute left-3 sm:left-8 z-20 text-white/70 hover:text-white text-5xl transition-colors"
        >
          ‹
        </button>
      )}

      {/* Image */}
      <div
        className="relative max-w-6xl w-full h-full flex flex-col items-center justify-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={images[currentIndex] || selectedImage.image}
          alt={selectedImage.title}
          className="max-w-full max-h-[85vh] object-contain"
        />

        <div className="text-white/80 text-sm mt-5 tracking-wider">
          {selectedImage.title}
        </div>

        {images.length > 1 && (
          <div className="text-white/50 text-xs mt-2">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Next */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            showNext();
          }}
          aria-label="Наступне фото"
          className="absolute right-3 sm:right-8 z-20 text-white/70 hover:text-white text-5xl transition-colors"
        >
          ›
        </button>
      )}
    </div>
  );
};

export const AlbumGallery: React.FC<AlbumGalleryProps> = ({
  category,
  onBack,
  onOpenCalculator,
}) => {
  const [selectedImage, setSelectedImage] =
    useState<PortfolioItem | null>(null);

  const [failedImages, setFailedImages] = useState<string[]>([]);

  const images = category.galleryImages ?? [];

  const availableImages = images.filter(
    (image) => !failedImages.includes(image)
  );

  const handleImageError = (image: string) => {
    setFailedImages((prev) => [...prev, image]);
  };

  const handleImageClick = (image: string) => {
    setSelectedImage({
      id: `album-${images.indexOf(image)}`,
      title: category.title,
      image,
      category: category.title,
    });
  };

  const handleLightboxChange = (image: string) => {
    setSelectedImage({
      id: `album-${images.indexOf(image)}`,
      title: category.title,
      image,
      category: category.title,
    });
  };

  return (
    <>
      <section className="bg-[#f4f1e9] min-h-screen py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <button
            onClick={onBack}
            className="mb-8 text-[#9b805b] hover:text-[#6f5739] transition-colors"
          >
            ← Назад до альбомів
          </button>

          <div className="text-center mb-12">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#4b4035]">
              {category.title}
            </h2>

            <div className="w-16 h-px bg-[#c9b28b] mx-auto mt-5" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {availableImages.map((image, index) => (
              <button
                key={image}
                type="button"
                onClick={() => handleImageClick(image)}
                className="group relative overflow-hidden aspect-[4/5] bg-[#e8e1d5]"
              >
                <img
                  src={image}
                  alt={`${category.title} — фото ${index + 1}`}
                  onError={() => handleImageError(image)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </button>
            ))}
          </div>

          {availableImages.length === 0 && (
            <p className="text-center text-[#8b8175] py-12">
              У цьому альбомі поки немає фотографій.
            </p>
          )}

        </div>
      </section>

      <PortfolioLightbox
        selectedImage={selectedImage}
        images={availableImages}
        onClose={() => setSelectedImage(null)}
        onChange={handleLightboxChange}
      />
    </>
  );
};

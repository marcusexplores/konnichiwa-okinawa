'use client';

import { useCallback, useEffect, useState } from 'react';
import NextImage, { type StaticImageData } from 'next/image';
import { Button, Dialog, Modal, ModalOverlay } from 'react-aria-components';
import { cn } from 'tailwind-variants';

interface ImageGridProps {
  images: StaticImageData[];
  maxVisible?: number;
  classNames?: {
    root?: string;
    thumbnails?: string[];
  };
}

export const ImageGrid = ({
  images,
  maxVisible,
  classNames,
}: ImageGridProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const hasOverflow =
    maxVisible !== undefined && images.length > maxVisible + 1;
  const visibleImages =
    maxVisible !== undefined ? images.slice(0, maxVisible + 1) : images;
  const remainingCount = hasOverflow ? images.length - maxVisible : 0;

  const selectedImage =
    selectedIndex !== null ? images[selectedIndex] : undefined;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev - 1 + images.length) % images.length,
    );
  }, [images.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % images.length,
    );
  }, [images.length]);

  useEffect(() => {
    if (selectedIndex === null || images.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        showPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        showNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, images.length, showPrev, showNext]);

  return (
    <>
      <div className={cn('mx-auto grid w-full gap-1', classNames?.root)}>
        {visibleImages.map((image, index) => {
          const isLastSlot = index === visibleImages.length - 1;
          const showOverflow = isLastSlot && hasOverflow;

          return (
            <div
              key={image.src || index}
              className={cn(
                'relative overflow-hidden',
                classNames?.thumbnails?.[index],
              )}
            >
              <Button
                aria-label={
                  showOverflow
                    ? `View ${remainingCount} more images`
                    : `View image ${index + 1}`
                }
                onPress={() => setSelectedIndex(index)}
                className="group relative block size-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                <NextImage
                  src={image}
                  alt=""
                  width={0}
                  height={0}
                  className="size-full object-cover transition-transform duration-200 group-hover:scale-105"
                />

                {showOverflow && (
                  <span className="absolute inset-0 flex items-center justify-center bg-black/60 text-xl font-semibold text-white transition-colors group-hover:bg-black/70 sm:text-3xl md:text-4xl lg:text-5xl">
                    +{remainingCount}
                  </span>
                )}
              </Button>
            </div>
          );
        })}
      </div>

      <ModalOverlay
        isOpen={selectedIndex !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setSelectedIndex(null);
        }}
        isDismissable
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-xs"
      >
        <Modal className="relative flex max-h-[95vh] max-w-[95vw] items-center justify-center outline-none">
          <Dialog
            aria-label="Full size image preview"
            className="relative flex flex-col items-center justify-center outline-none"
          >
            {({ close }) => (
              <>
                <div className="mb-2 flex w-full items-center justify-between text-sm text-white/80">
                  <span>
                    {selectedIndex !== null ? selectedIndex + 1 : 0} /{' '}
                    {images.length}
                  </span>

                  <Button
                    onPress={close}
                    aria-label="Close modal"
                    className="cursor-pointer rounded-md px-2 py-1 font-medium text-white/80 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
                  >
                    Close ✕
                  </Button>
                </div>

                <div className="relative flex items-center justify-center">
                  {images.length > 1 && (
                    <Button
                      onPress={showPrev}
                      aria-label="Previous image"
                      className="fixed left-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-xl text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-white sm:size-12"
                    >
                      ‹
                    </Button>
                  )}

                  {selectedImage && (
                    <NextImage
                      src={selectedImage}
                      alt=""
                      width={selectedImage.width}
                      height={selectedImage.height}
                      className="max-h-[82vh] w-auto rounded-md object-contain select-none"
                    />
                  )}

                  {images.length > 1 && (
                    <Button
                      onPress={showNext}
                      aria-label="Next image"
                      className="fixed right-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-xl text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-white sm:size-12"
                    >
                      ›
                    </Button>
                  )}
                </div>
              </>
            )}
          </Dialog>
        </Modal>
      </ModalOverlay>
    </>
  );
};

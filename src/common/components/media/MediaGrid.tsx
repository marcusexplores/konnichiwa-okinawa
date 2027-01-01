'use client';

import { useCallback, useEffect, useState } from 'react';
import NextImage, { type StaticImageData } from 'next/image';
import { Button, Dialog, Modal, ModalOverlay } from 'react-aria-components';
import { PiPlayFill } from 'react-icons/pi';
import { cn } from 'tailwind-variants';
import { Video } from './Video';
import type { ImageMedia, MediaItem, VideoMedia } from './types';

interface MediaGridProps {
  items: MediaItem[];
  maxVisible?: number;
  classNames?: {
    root?: string;
    thumbnails?: string[];
  };
}

type NormalizedMediaItem = ImageMedia | VideoMedia;

const normalizeItem = (item: MediaItem): NormalizedMediaItem => {
  if ('type' in item) {
    return item;
  }

  return { type: 'image', src: item as StaticImageData };
};

const getItemKey = (item: NormalizedMediaItem, index: number) => {
  if (item.type === 'video') {
    return `video-${item.src}-${index}`;
  }

  return item.src.src || `image-${index}`;
};

export const MediaGrid = ({
  items,
  maxVisible,
  classNames,
}: MediaGridProps) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const normalizedItems = items.map(normalizeItem);
  const hasOverflow =
    maxVisible !== undefined && normalizedItems.length > maxVisible + 1;
  const visibleItems =
    maxVisible !== undefined
      ? normalizedItems.slice(0, maxVisible + 1)
      : normalizedItems;
  const remainingCount = hasOverflow ? normalizedItems.length - maxVisible : 0;

  const selectedItem =
    selectedIndex !== null ? normalizedItems[selectedIndex] : undefined;

  const showPrev = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + normalizedItems.length) % normalizedItems.length,
    );
  }, [normalizedItems.length]);

  const showNext = useCallback(() => {
    setSelectedIndex((prev) =>
      prev === null ? null : (prev + 1) % normalizedItems.length,
    );
  }, [normalizedItems.length]);

  useEffect(() => {
    if (selectedIndex === null || normalizedItems.length <= 1) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLVideoElement) return;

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
  }, [selectedIndex, normalizedItems.length, showPrev, showNext]);

  return (
    <>
      <div className={cn('mx-auto grid w-full gap-1', classNames?.root)}>
        {visibleItems.map((item, index) => {
          const isLastSlot = index === visibleItems.length - 1;
          const showOverflow = isLastSlot && hasOverflow;
          const isVideo = item.type === 'video';
          const thumbnailImage = item.type === 'image' ? item.src : item.poster;

          return (
            <div
              key={getItemKey(item, index)}
              className={cn(
                'relative overflow-hidden',
                classNames?.thumbnails?.[index],
              )}
            >
              <Button
                aria-label={
                  showOverflow
                    ? `View ${remainingCount} more items`
                    : `View ${isVideo ? 'video' : 'image'} ${index + 1}`
                }
                onPress={() => setSelectedIndex(index)}
                className="group relative block size-full cursor-pointer focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white"
              >
                {thumbnailImage ? (
                  <NextImage
                    src={thumbnailImage}
                    alt={item.alt ?? ''}
                    width={0}
                    height={0}
                    className="size-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                ) : (
                  item.type === 'video' && (
                    <Video
                      src={`${item.src}#t=0.001`}
                      type={item.videoType}
                      autoPlay={false}
                      loop={false}
                      muted
                      playsInline
                      preload="metadata"
                      aria-hidden="true"
                      tabIndex={-1}
                      className="pointer-events-none size-full bg-black/10 object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  )
                )}

                {isVideo && !showOverflow && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex size-12 items-center justify-center rounded-full bg-black/60 text-white shadow-md backdrop-blur-xs transition-transform duration-200 group-hover:scale-110 group-hover:bg-black/75 sm:size-14">
                      <PiPlayFill className="ml-0.5 size-5 sm:size-6" />
                    </span>
                  </span>
                )}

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
            aria-label="Media preview"
            className="relative flex flex-col items-center justify-center outline-none"
          >
            {({ close }) => (
              <>
                <div className="mb-2 flex w-full items-center justify-between text-sm text-white/80">
                  <span>
                    {selectedIndex !== null ? selectedIndex + 1 : 0} /{' '}
                    {normalizedItems.length}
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
                  {normalizedItems.length > 1 && (
                    <Button
                      onPress={showPrev}
                      aria-label="Previous item"
                      className="fixed left-4 z-10 flex size-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-xl text-white transition-colors hover:bg-black/80 focus-visible:outline-2 focus-visible:outline-white sm:size-12"
                    >
                      ‹
                    </Button>
                  )}

                  {selectedItem?.type === 'image' && (
                    <NextImage
                      src={selectedItem.src}
                      alt={selectedItem.alt ?? ''}
                      width={selectedItem.src.width}
                      height={selectedItem.src.height}
                      className="max-h-[82vh] w-auto rounded-md object-contain select-none"
                    />
                  )}

                  {selectedItem?.type === 'video' && (
                    <Video
                      src={selectedItem.src}
                      type={selectedItem.videoType}
                      poster={selectedItem.poster?.src}
                      autoPlay
                      muted={false}
                      loop={false}
                      controls
                      playsInline
                      preload="metadata"
                      className="max-h-[82vh] w-auto max-w-full rounded-md object-contain"
                    />
                  )}

                  {normalizedItems.length > 1 && (
                    <Button
                      onPress={showNext}
                      aria-label="Next item"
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

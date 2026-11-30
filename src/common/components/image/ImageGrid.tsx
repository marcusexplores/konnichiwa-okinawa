import NextImage, { type StaticImageData } from 'next/image';
import { Button } from 'react-aria-components';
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
  const hasOverflow =
    maxVisible !== undefined && images.length > maxVisible + 1;
  const visibleImages =
    maxVisible !== undefined ? images.slice(0, maxVisible + 1) : images;
  const remainingCount = hasOverflow ? images.length - maxVisible : 0;

  return (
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
            <NextImage
              src={image}
              alt=""
              width={0}
              height={0}
              className="size-full object-cover"
            />

            {showOverflow && (
              <Button
                aria-label={`View ${remainingCount} more images`}
                className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/60 text-xl font-semibold text-white transition-colors hover:bg-black/70 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white sm:text-3xl md:text-4xl lg:text-5xl"
              >
                +{remainingCount}
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
};

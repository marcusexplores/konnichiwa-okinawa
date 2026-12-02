'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import EntranceCrowdPhoto from '@/public/photos/day-2-entrance-crowd.webp';
import EntranceGatePhoto from '@/public/photos/day-2-entrance-gate.webp';
import EntranceInsidePhoto from '@/public/photos/day-2-entrance-inside.webp';
import NintendoQueuePhoto from '@/public/photos/day-2-nintendo-queue.webp';
import NintendoShowdownEntrancePhoto from '@/public/photos/day-2-nintendo-showdown-entrance.webp';
import NintendoShowdownInsidePhoto from '@/public/photos/day-2-nintendo-showdown-inside.webp';
import NintendoWatchPhoto from '@/public/photos/day-2-nintendo-watch.webp';

export const ItineraryDay2 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="02"
          date="17 November 2026"
          title="Full Speed at USJ"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[EntranceCrowdPhoto, EntranceGatePhoto, EntranceInsidePhoto]}
          classNames={{ root: 'flex' }}
          maxVisible={1}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NintendoQueuePhoto,
            NintendoWatchPhoto,
            { type: 'video', src: 'day-2-nintendo-overview.mp4' },
            { type: 'video', src: 'day-2-nintendo-flower.mp4' },
            { type: 'video', src: 'day-2-nintendo-coin.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-9',
            thumbnails: ['col-span-5', 'col-span-4'],
          }}
          maxVisible={1}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NintendoShowdownEntrancePhoto,
            { type: 'video', src: 'day-2-nintendo-showdown.mp4' },
            NintendoShowdownInsidePhoto,
          ]}
          classNames={{
            root: 'grid-cols-8 md:w-3/4',
            thumbnails: ['col-span-5', 'col-span-3 row-span-2', 'col-span-5'],
          }}
        />
      </PageSection>
    </div>
  );
};

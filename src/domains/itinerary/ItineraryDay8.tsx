'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import BreakfastFood1Photo from '@/public/photos/day-8-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-8-breakfast-food-2.webp';
import FindDinoPhoto from '@/public/photos/day-8-find-dino.webp';
import FindDinoListPhoto from '@/public/photos/day-8-find-dino-list.webp';
import FindDinoMapPhoto from '@/public/photos/day-8-find-dino-map.webp';
import FindDinoQueuePhoto from '@/public/photos/day-8-find-dino-queue.webp';
import JungliaBalloonPhoto from '@/public/photos/day-8-junglia-balloon.webp';
import JungliaBusPhoto from '@/public/photos/day-8-junglia-bus.webp';
import JungliaCarparkPhoto from '@/public/photos/day-8-junglia-carpark.webp';
import JungliaEntrancePhoto from '@/public/photos/day-8-junglia-entrance.webp';
import JungliaLiftPhoto from '@/public/photos/day-8-junglia-lift.webp';
import JungliaPanoramaPhoto from '@/public/photos/day-8-junglia-panorama.webp';
import JungliaStaircasePhoto from '@/public/photos/day-8-junglia-staircaase.webp';
import SafariAnkylosaurusPhoto from '@/public/photos/day-8-safari-ankylosaurus.webp';
import SafariBrachiosaurusPhoto from '@/public/photos/day-8-safari-brachiosaurus.webp';
import SafariBrachiosaurusMiniPhoto from '@/public/photos/day-8-safari-brachiosaurus-mini.webp';
import SafariFoodPhoto from '@/public/photos/day-8-safari-food.webp';
import SafariFoodTruckPhoto from '@/public/photos/day-8-safari-food-truck.webp';
import SafariRidePhoto from '@/public/photos/day-8-safari-ride.webp';
import SafariWefiePhoto from '@/public/photos/day-8-safari-ride-wefie.webp';
import SafariSignboardPhoto from '@/public/photos/day-8-safari-signboard.webp';
import SafariStegosaurusPhoto from '@/public/photos/day-8-safari-stegosaurus.webp';
import SafariTrexFrontPhoto from '@/public/photos/day-8-safari-trex-front.webp';
import SafariTrexSidePhoto from '@/public/photos/day-8-safari-trex-side.webp';
import SafariTrexWefiePhoto from '@/public/photos/day-8-safari-trex-wefie.webp';
import SafariTruckPhoto from '@/public/photos/day-8-safari-truck.webp';

export const ItineraryDay8 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="08"
          date="23 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[BreakfastFood1Photo, BreakfastFood2Photo]}
          classNames={{
            root: 'grid-cols-7 md:w-4/5',
            thumbnails: ['col-span-4', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[JungliaBusPhoto, JungliaLiftPhoto, JungliaCarparkPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            JungliaEntrancePhoto,
            JungliaStaircasePhoto,
            JungliaPanoramaPhoto,
          ]}
          classNames={{
            root: 'grid-cols-2 md:w-4/5',
            thumbnails: ['col-span-1', 'col-span-1', 'col-span-full'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[JungliaBalloonPhoto]}
          classNames={{ root: 'w-1/2 sm:w-1/3' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SafariSignboardPhoto,
            SafariTruckPhoto,
            SafariWefiePhoto,
            SafariRidePhoto,
          ]}
          classNames={{
            root: 'grid-cols-20 md:w-6/7',
            thumbnails: [
              'col-span-8',
              'col-span-8 row-start-2',
              'col-span-7 row-span-2',
              'col-span-5 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SafariAnkylosaurusPhoto,
            SafariStegosaurusPhoto,
            SafariBrachiosaurusMiniPhoto,
          ]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SafariBrachiosaurusPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SafariTrexWefiePhoto,
            SafariTrexSidePhoto,
            SafariTrexFrontPhoto,
          ]}
          classNames={{
            root: 'grid-cols-15 md:w-6/7',
            thumbnails: ['col-span-9 row-span-2', 'col-span-6', 'col-span-6'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SafariFoodTruckPhoto, SafariFoodPhoto]}
          classNames={{
            root: 'grid-cols-10 md:w-6/7',
            thumbnails: ['col-span-7', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            FindDinoPhoto,
            FindDinoQueuePhoto,
            FindDinoListPhoto,
            FindDinoMapPhoto,
          ]}
          classNames={{
            root: 'grid-cols-17',
            thumbnails: [
              'col-span-5',
              'col-span-5 row-start-2',
              'col-span-3 row-span-2',
              'col-span-9 row-span-2',
            ],
          }}
        />
      </PageSection>
    </div>
  );
};

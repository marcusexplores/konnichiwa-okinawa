'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import BreakfastFood1Photo from '@/public/photos/day-8-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-8-breakfast-food-2.webp';
import JungliaBalloonPhoto from '@/public/photos/day-8-junglia-balloon.webp';
import JungliaBusPhoto from '@/public/photos/day-8-junglia-bus.webp';
import JungliaCarparkPhoto from '@/public/photos/day-8-junglia-carpark.webp';
import JungliaEntrancePhoto from '@/public/photos/day-8-junglia-entrance.webp';
import JungliaLiftPhoto from '@/public/photos/day-8-junglia-lift.webp';
import JungliaPanoramaPhoto from '@/public/photos/day-8-junglia-panorama.webp';
import JungliaStaircasePhoto from '@/public/photos/day-8-junglia-staircaase.webp';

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
    </div>
  );
};

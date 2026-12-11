'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import HamikumaPhoto from '@/public/photos/day-12-hamikuma.webp';
import HamikumaSeparatePhoto from '@/public/photos/day-12-hamikuma-separate.webp';
import HamikumaTogetherPhoto from '@/public/photos/day-12-hamikuma-together.webp';
import RailPhoto from '@/public/photos/day-12-rail.webp';

export const ItineraryDay12 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="12"
          date="27 November 2026"
          title="Home Sweet Home"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HamikumaPhoto, HamikumaTogetherPhoto, HamikumaSeparatePhoto]}
          classNames={{
            root: 'grid-cols-9 md:w-7/10',
            thumbnails: ['col-span-5', 'col-span-4 row-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[RailPhoto]} classNames={{ root: 'md:w-2/3' }} />
      </PageSection>
    </div>
  );
};

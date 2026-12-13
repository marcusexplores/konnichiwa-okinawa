'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import BreakfastFood1Photo from '@/public/photos/day-10-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-10-breakfast-food-2.webp';

export const ItineraryDay10 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="10"
          date="25 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[BreakfastFood1Photo, BreakfastFood2Photo]}
          classNames={{
            root: 'flex md:w-6/7',
          }}
        />
      </PageSection>
    </div>
  );
};

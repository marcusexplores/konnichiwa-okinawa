'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import PlanePhoto from '@/public/images/photo-day-1-plane.webp';

export const ItineraryDay3 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="03"
          date="18 November 2026"
          title="Gear Up, Cycle Out"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[PlanePhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>
    </div>
  );
};

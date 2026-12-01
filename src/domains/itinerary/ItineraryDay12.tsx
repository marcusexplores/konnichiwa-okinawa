'use client';

import { ImageGrid } from '@/src/common/components/image';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import PlanePhoto from '@/public/images/photo-day-1-plane.webp';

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
        <ImageGrid images={[PlanePhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>
    </div>
  );
};

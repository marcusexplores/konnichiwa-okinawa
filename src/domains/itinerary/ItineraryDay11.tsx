'use client';

import { PageSection } from '@/src/common/components/layout';
import { MediaGrid } from '@/src/common/components/media';
import PlanePhoto from '@/public/photos/day-1-plane.webp';

export const ItineraryDay11 = () => {
  return (
    <>
      <PageSection>
        <MediaGrid items={[PlanePhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>
    </>
  );
};

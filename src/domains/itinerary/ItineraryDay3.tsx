'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import KansaiCycleBazookaPhoto from '@/public/photos/day-3-cycle-bazooka.webp';
import KansaiCycleBicyclePhoto from '@/public/photos/day-3-cycle-bicycle.webp';
import KansaiCycleCoasterPhoto from '@/public/photos/day-3-cycle-coaster.webp';
import KansaiCycleCoasterCoursePhoto from '@/public/photos/day-3-cycle-coaster-course.webp';
import KansaiCycleEntrancePhoto from '@/public/photos/day-3-cycle-entrance.webp';
import KansaiCycleEntranceCliffPhoto from '@/public/photos/day-3-cycle-entrance-cliff.webp';
import KansaiCycleEntranceHutPhoto from '@/public/photos/day-3-cycle-entrance-hut.webp';
import KansaiCycleLugePhoto from '@/public/photos/day-3-cycle-luge.webp';
import KansaiCycleLugeCoursePhoto from '@/public/photos/day-3-cycle-luge-course.webp';
import KansaiCycleSantaPhoto from '@/public/photos/day-3-cycle-santa.webp';
import KansaiCycleSnsBernardPhoto from '@/public/photos/day-3-cycle-sns-bernard.webp';
import KansaiCycleSnsMarcusPhoto from '@/public/photos/day-3-cycle-sns-marcus.webp';
import KansaiCycleSnsWefiePhoto from '@/public/photos/day-3-cycle-sns-wefie.webp';
import TanbayaPhoto from '@/public/photos/day-3-tanbaya.webp';
import ZetteriaPhoto from '@/public/photos/day-3-zetteria.webp';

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
        <MediaGrid
          items={[TanbayaPhoto, ZetteriaPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleEntrancePhoto,
            KansaiCycleEntranceHutPhoto,
            KansaiCycleEntranceCliffPhoto,
            KansaiCycleSantaPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'grid-cols-10 lg:w-3/4',
            thumbnails: ['col-span-7', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleLugeCoursePhoto, KansaiCycleLugePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleBazookaPhoto]}
          classNames={{ root: 'sm:w-3/4 lg:w-3/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleCoasterPhoto, KansaiCycleCoasterCoursePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleBicyclePhoto]}
          classNames={{ root: 'sm:w-3/4 lg:w-3/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleEntrancePhoto,
            KansaiCycleEntranceHutPhoto,
            KansaiCycleEntranceCliffPhoto,
            KansaiCycleSantaPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'grid-cols-10 lg:w-3/4',
            thumbnails: ['col-span-7', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleSnsWefiePhoto,
            KansaiCycleSnsBernardPhoto,
            KansaiCycleSnsMarcusPhoto,
          ]}
          classNames={{
            root: 'grid-cols-4 lg:w-3/4',
            thumbnails: ['col-span-2'],
          }}
        />
      </PageSection>
    </div>
  );
};

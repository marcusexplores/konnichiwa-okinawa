'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import AnimateInsidePhoto from '@/public/photos/day-9-animate-inside.webp';
import AnimateOutsidePhoto from '@/public/photos/day-9-animate-outside.webp';
import AnimateSignboardPhoto from '@/public/photos/day-9-animate-signboard.webp';
import BreakfastFood1Photo from '@/public/photos/day-9-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-9-breakfast-food-2.webp';
import BreakfastFood3Photo from '@/public/photos/day-9-breakfast-food-3.webp';
import CapsulePhoto from '@/public/photos/day-9-capsule.webp';
import CapsuleEntrancePhoto from '@/public/photos/day-9-capsule-entrance.webp';
import CapsuleEscalatorPhoto from '@/public/photos/day-9-capsule-escalator.webp';
import DonkiPhoto from '@/public/photos/day-9-donki.webp';
import DonkiDonpenPhoto from '@/public/photos/day-9-donki-donpen.webp';
import KokusaiJunctionPhoto from '@/public/photos/day-9-kokusai-junction.webp';
import MikuStorePhoto from '@/public/photos/day-9-miku-store.webp';
import SteakhousePhoto from '@/public/photos/day-9-steakhouse.webp';
import SteakhouseComplementPhoto from '@/public/photos/day-9-steakhouse-complement.webp';
import SteakhouseInteriorPhoto from '@/public/photos/day-9-steakhouse-interior.webp';
import SteakhouseMeatPhoto from '@/public/photos/day-9-steakhouse-meat.webp';
import SteakhouseMikuPhoto from '@/public/photos/day-9-steakhouse-miku.webp';
import SteakhouseSetPhoto from '@/public/photos/day-9-steakhouse-set.webp';

export const ItineraryDay9 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="09"
          date="24 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            BreakfastFood1Photo,
            BreakfastFood2Photo,
            BreakfastFood3Photo,
          ]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[DonkiPhoto, DonkiDonpenPhoto]}
          classNames={{
            root: 'flex md:w-4/5',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KokusaiJunctionPhoto,
            MikuStorePhoto,
            AnimateSignboardPhoto,
            AnimateOutsidePhoto,
            AnimateInsidePhoto,
          ]}
          classNames={{
            root: 'grid-cols-17 md:w-4/5',
            thumbnails: [
              'col-span-7',
              'col-span-7 row-start-2',
              'col-span-4 row-span-2 row-start-1',
              'col-span-7',
              'col-span-7 row-start-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[CapsuleEntrancePhoto, CapsuleEscalatorPhoto, CapsulePhoto]}
          classNames={{
            root: 'grid-cols-14 md:w-4/5',
            thumbnails: ['col-span-9 row-span-2', 'col-span-5', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SteakhousePhoto,
            SteakhouseComplementPhoto,
            SteakhouseInteriorPhoto,
            SteakhouseMeatPhoto,
            SteakhouseSetPhoto,
            SteakhouseMikuPhoto,
          ]}
          classNames={{
            root: 'grid-cols-8 md:w-4/5',
            thumbnails: [
              'col-span-2',
              'col-span-2',
              'col-span-2',
              'col-span-3',
              'col-span-3',
              'col-span-2 col-start-7 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>
    </div>
  );
};

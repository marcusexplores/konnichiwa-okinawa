'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import BreakfastFood1Photo from '@/public/photos/day-10-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-10-breakfast-food-2.webp';
import ChinenBackBenchPhoto from '@/public/photos/day-10-chinen-back-bench.webp';
import ChinenBackSeaPhoto from '@/public/photos/day-10-chinen-back-sea.webp';
import ChinenFlowerPhoto from '@/public/photos/day-10-chinen-flower.webp';
import ChinenHappyEnglishPhoto from '@/public/photos/day-10-chinen-happy-english.webp';
import ChinenHappyJapanesePhoto from '@/public/photos/day-10-chinen-happy-japanese.webp';
import ChinenHeartDoublePhoto from '@/public/photos/day-10-chinen-heart-double.webp';
import ChinenHeartFlowerPhoto from '@/public/photos/day-10-chinen-heart-flower.webp';
import ChinenMisakiPhoto from '@/public/photos/day-10-chinen-misaki.webp';
import ChinenRoadPhoto from '@/public/photos/day-10-chinen-road.webp';
import ChinenStairsPhoto from '@/public/photos/day-10-chinen-stairs.webp';
import ChinenStonePhoto from '@/public/photos/day-10-chinen-stone.webp';
import ChinenStrongPhoto from '@/public/photos/day-10-chinen-strong.webp';
import ChinenTopviewPhoto from '@/public/photos/day-10-chinen-topview.webp';
import ChinenWaterPhoto from '@/public/photos/day-10-chinen-water.webp';
import MibaruBeachPhoto from '@/public/photos/day-10-mibaru-beach.webp';
import MibaruBoatPhoto from '@/public/photos/day-10-mibaru-boat.webp';
import MibaruBoatInteriorPhoto from '@/public/photos/day-10-mibaru-boat-interior.webp';
import MibaruBoatWefiePhoto from '@/public/photos/day-10-mibaru-boat-wefie.webp';
import MibaruOkinawaPhoto from '@/public/photos/day-10-mibaru-okinawa.webp';
import MibaruOkinawaTogetherPhoto from '@/public/photos/day-10-mibaru-okinawa-together.webp';
import MibaruRockPhoto from '@/public/photos/day-10-mibaru-rock.webp';
import WorldEntrancePhoto from '@/public/photos/day-10-world-entrance.webp';
import WorldMapPhoto from '@/public/photos/day-10-world-map.webp';
import WorldShisaPhoto from '@/public/photos/day-10-world-shisa.webp';
import WorldWelcomePhoto from '@/public/photos/day-10-world-welcome.webp';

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

      <PageSection>
        <MediaGrid
          items={[
            ChinenRoadPhoto,
            ChinenMisakiPhoto,
            ChinenTopviewPhoto,
            ChinenWaterPhoto,
            ChinenStonePhoto,
          ]}
          classNames={{
            root: 'grid-cols-11',
            thumbnails: [
              'col-span-4',
              'col-span-4',
              'col-span-4 row-start-2',
              'col-span-4 row-start-2',
              'col-span-3 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ChinenHappyJapanesePhoto,
            ChinenHappyEnglishPhoto,
            ChinenStrongPhoto,
            ChinenFlowerPhoto,
            ChinenHeartDoublePhoto,
            ChinenHeartFlowerPhoto,
            ChinenStairsPhoto,
          ]}
          maxVisible={3}
          classNames={{
            root: 'grid-cols-24',
            thumbnails: [
              'col-span-8 row-span-2',
              'col-span-7 row-span-2',
              'col-span-9',
              'col-span-9',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ChinenBackSeaPhoto, ChinenBackBenchPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MibaruOkinawaPhoto,
            MibaruOkinawaTogetherPhoto,
            MibaruBeachPhoto,
            MibaruRockPhoto,
            MibaruBoatPhoto,
          ]}
          classNames={{
            root: 'grid-cols-24 md:w-4/5',
            thumbnails: [
              'col-span-13 row-span-3',
              'col-span-13 col-start-1 row-span-3',
              'col-span-11 col-start-14 row-span-2 row-start-1',
              'col-span-11 col-start-14 row-span-2 row-start-3',
              'col-span-11 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MibaruBoatInteriorPhoto,
            MibaruBoatWefiePhoto,
            { type: 'video', src: 'day-10-mibaru-fish.mp4' },
            { type: 'video', src: 'day-10-mibaru-turtle.mp4' },
            { type: 'video', src: 'day-10-mibaru-depth.mp4' },
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-13',
            thumbnails: ['col-span-3', 'col-span-7', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            WorldWelcomePhoto,
            WorldEntrancePhoto,
            WorldShisaPhoto,
            WorldMapPhoto,
          ]}
          classNames={{
            root: 'grid-cols-13 md:w-4/5',
            thumbnails: [
              'col-span-7 row-span-2',
              'col-span-7 row-span-2 row-start-3',
              'col-span-6 row-span-3',
              'col-span-6',
            ],
          }}
        />
      </PageSection>
    </div>
  );
};

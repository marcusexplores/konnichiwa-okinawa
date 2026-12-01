'use client';

import { ImageGrid } from '@/src/common/components/image';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { Tipbox } from '@/src/common/components/tipbox';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import DeparturePhoto from '@/public/images/photo-day-0-departure.webp';
import PlanePhoto from '@/public/images/photo-day-0-plane.webp';
import SatsBreadPhoto from '@/public/images/photo-day-0-sats-bread.webp';
import SatsCakesPhoto from '@/public/images/photo-day-0-sats-cakes.webp';
import SatsCerealPhoto from '@/public/images/photo-day-0-sats-cereal.webp';
import SatsCongeePhoto from '@/public/images/photo-day-0-sats-congee.webp';
import SatsDrinksPhoto from '@/public/images/photo-day-0-sats-drink.webp';
import SatsEntrancePhoto from '@/public/images/photo-day-0-sats-entrance.webp';
import SatsFishPhoto from '@/public/images/photo-day-0-sats-fish.webp';
import SatsFridgePhoto from '@/public/images/photo-day-0-sats-fridge.webp';
import SatsLaksaBoyPhoto from '@/public/images/photo-day-0-sats-laksa-boy.webp';
import SatsLaksaPhoto from '@/public/images/photo-day-0-sats-laksa-done.webp';
import SatsLaksaRawPhoto from '@/public/images/photo-day-0-sats-laksa-raw.webp';
import SatsLaksaSoupPhoto from '@/public/images/photo-day-0-sats-laksa-soup.webp';
import SatsLoungePhoto from '@/public/images/photo-day-0-sats-lounge.webp';
import SatsMeeSiamPhoto from '@/public/images/photo-day-0-sats-meesiam.webp';
import SatsOverviewPhoto from '@/public/images/photo-day-0-sats-overview.webp';
import SatsRicePhoto from '@/public/images/photo-day-0-sats-rice.webp';
import SatsSaladPhoto from '@/public/images/photo-day-0-sats-salad.webp';
import SatsShowerPhoto from '@/public/images/photo-day-0-sats-shower.webp';
import SatsToiletPhoto from '@/public/images/photo-day-0-sats-toilet.webp';
import SatsToppingPhoto from '@/public/images/photo-day-0-sats-topping.webp';

export const ItineraryDay0 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="0"
          date="15 November 2026"
          title="And So It Begins..."
          descriptions={[
            'シンガポールの街を背に',
            '高鳴る胸は雲を抜け',
            '日本の空が出迎えて',
            '未知の冒険いま始まる',
          ]}
        />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[DeparturePhoto]}
          classNames={{ root: 'sm:w-3/4 lg:w-1/2' }}
        />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[
            SatsEntrancePhoto,
            SatsOverviewPhoto,
            SatsToppingPhoto,
            SatsSaladPhoto,
            SatsCerealPhoto,
            SatsCakesPhoto,
            SatsBreadPhoto,
            SatsFridgePhoto,
            SatsDrinksPhoto,
            SatsCongeePhoto,
            SatsMeeSiamPhoto,
            SatsRicePhoto,
            SatsFishPhoto,
          ]}
          maxVisible={4}
          classNames={{
            root: 'grid-cols-6',
            thumbnails: [
              'col-span-3',
              'col-span-3',
              'col-span-2',
              'col-span-2',
              'col-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[
            SatsLaksaBoyPhoto,
            SatsLaksaSoupPhoto,
            SatsLaksaRawPhoto,
            SatsLaksaPhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-2 sm:w-3/4 lg:w-1/2',
            thumbnails: ['row-span-2', 'row-span-1', 'row-span-1'],
          }}
        />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[SatsLoungePhoto, SatsShowerPhoto, SatsToiletPhoto]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-2 sm:w-3/4 lg:w-1/2',
            thumbnails: ['col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <ImageGrid images={[PlanePhoto]} classNames={{ root: 'lg:w-3/4' }} />
      </PageSection>

      <PageSection>
        <div className="flex flex-col gap-y-4">
          <div>Lorem ipsum</div>
          <div className="mt-4">
            <Tipbox />
          </div>
        </div>
      </PageSection>

      <PageSection>
        <div className="flex flex-col">
          <div>Lorem ipsum</div>
          <div>Lorem ipsum</div>
          <div>Lorem ipsum</div>
          <div>Lorem ipsum</div>
          <div>Lorem ipsum</div>
        </div>
      </PageSection>
    </div>
  );
};

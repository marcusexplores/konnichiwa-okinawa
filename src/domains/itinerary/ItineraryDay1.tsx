'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import AirportPhoto from '@/public/images/photo-day-1-airport.webp';
import AirportShuttlePhoto from '@/public/images/photo-day-1-airport-shuttle.webp';
import AvancerStallPhoto from '@/public/images/photo-day-1-avancer.webp';
import AvancerKatsuPhoto from '@/public/images/photo-day-1-avancer-katsu.webp';
import BlueBoxPhoto from '@/public/images/photo-day-1-bluebox.webp';
import DaifukuPhoto from '@/public/images/photo-day-1-daifuku.webp';
import DenDenTownPhoto from '@/public/images/photo-day-1-denden.webp';
import EbisuBashiSujiPhoto from '@/public/images/photo-day-1-ebisu.webp';
import FruitSandwichPhoto from '@/public/images/photo-day-1-fruit-sandwich.webp';
import HotelPhoto from '@/public/images/photo-day-1-hotel.webp';
import NambaStationPhoto from '@/public/images/photo-day-1-namba-station.webp';
import PlanePhoto from '@/public/images/photo-day-1-plane.webp';
import TakoFoodPhoto from '@/public/images/photo-day-1-tako-food.webp';
import TakoStallPhoto from '@/public/images/photo-day-1-tako-stall.webp';
import TrainMapPhoto from '@/public/images/photo-day-1-train-map.webp';
import YakitoriPhoto from '@/public/images/photo-day-1-yakitori.webp';

export const ItineraryDay1 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="01"
          date="16 November 2026"
          title="Ready, Set, Osaka"
          descriptions={[
            'やっと大阪に帰ってきたよ',
            '憧れのお宝が僕らを待っている',
            'お財布の中身を全部使い切ろう',
            '今日は倒れるまで買いまくるぞ',
          ]}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[PlanePhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[AirportPhoto, AirportShuttlePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[TrainMapPhoto]} />
      </PageSection>

      <PageSection>
        <MediaGrid items={[DaifukuPhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[EbisuBashiSujiPhoto, TakoStallPhoto, TakoFoodPhoto]}
          classNames={{
            root: 'grid-cols-3 sm:w-3/4',
            thumbnails: ['col-span-2 row-span-1', 'row-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NambaStationPhoto,
            FruitSandwichPhoto,
            YakitoriPhoto,
            AvancerStallPhoto,
            AvancerKatsuPhoto,
          ]}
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
        <MediaGrid items={[HotelPhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            DenDenTownPhoto,
            BlueBoxPhoto,
            { type: 'video', src: 'day-1-gachapon.mp4' },
          ]}
          classNames={{ root: 'flex' }}
          maxVisible={1}
        />
      </PageSection>
    </div>
  );
};

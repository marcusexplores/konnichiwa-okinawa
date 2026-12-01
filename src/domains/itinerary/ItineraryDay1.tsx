'use client';

import { ImageGrid } from '@/src/common/components/image';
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
        <ImageGrid images={[PlanePhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[AirportPhoto, AirportShuttlePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <ImageGrid images={[TrainMapPhoto]} />
      </PageSection>

      <PageSection>
        <ImageGrid images={[DaifukuPhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[EbisuBashiSujiPhoto, TakoStallPhoto, TakoFoodPhoto]}
          classNames={{
            root: 'grid-cols-3 sm:w-3/4',
            thumbnails: ['col-span-2 row-span-1', 'row-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[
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
        <ImageGrid images={[HotelPhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>

      <PageSection className="flex gap-1">
        <ImageGrid
          images={[DenDenTownPhoto, BlueBoxPhoto]}
          classNames={{ root: 'flex' }}
        />
        {/* <video
          src={'/videos/day-1-gachapon.mp4'}
          // poster={poster}
          controls
          playsInline
          preload="metadata"
          className="aspect-video object-cover"
        >
          <p className="p-4 text-white">
            Your browser does not support the video tag.
          </p>
        </video> */}
      </PageSection>
    </div>
  );
};

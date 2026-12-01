'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import AirportPhoto from '@/public/images/photo-day-1-airport.webp';
import AirportShuttlePhoto from '@/public/images/photo-day-1-airport-shuttle.webp';
import AnimateGachaponPhoto from '@/public/images/photo-day-1-animate-gachapon.webp';
import WuwaGachaponAemeathPhoto from '@/public/images/photo-day-1-animate-wuwa-aemeath.webp';
import WuwaGachaponChisaPhoto from '@/public/images/photo-day-1-animate-wuwa-chisa.webp';
import WuwaGachaponHiyukiPhoto from '@/public/images/photo-day-1-animate-wuwa-hiyuki.webp';
import AvancerStallPhoto from '@/public/images/photo-day-1-avancer.webp';
import AvancerKatsuPhoto from '@/public/images/photo-day-1-avancer-katsu.webp';
import BlueBoxPhoto from '@/public/images/photo-day-1-bluebox.webp';
import StMarcCafePhoto from '@/public/images/photo-day-1-cafe.webp';
import GodivaPhoto from '@/public/images/photo-day-1-cafe-godiva.webp';
import DaifukuPhoto from '@/public/images/photo-day-1-daifuku.webp';
import DenDenTownPhoto from '@/public/images/photo-day-1-denden.webp';
import EbisuBashiSujiPhoto from '@/public/images/photo-day-1-ebisu.webp';
import FruitSandwichPhoto from '@/public/images/photo-day-1-fruit-sandwich.webp';
import HotelPhoto from '@/public/images/photo-day-1-hotel.webp';
import HotelBedPhoto from '@/public/images/photo-day-1-hotel-bed.webp';
import HotelCabinetPhoto from '@/public/images/photo-day-1-hotel-cabinet.webp';
import HotelDoorPhoto from '@/public/images/photo-day-1-hotel-door.webp';
import HotelShowerPhoto from '@/public/images/photo-day-1-hotel-shower.webp';
import HotelSinkPhoto from '@/public/images/photo-day-1-hotel-sink.webp';
import HotelToiletPhoto from '@/public/images/photo-day-1-hotel-toilet.webp';
import NambaStationPhoto from '@/public/images/photo-day-1-namba-station.webp';
import PlanePhoto from '@/public/images/photo-day-1-plane.webp';
import TakoFoodPhoto from '@/public/images/photo-day-1-tako-food.webp';
import TakoStallPhoto from '@/public/images/photo-day-1-tako-stall.webp';
import TrainMapPhoto from '@/public/images/photo-day-1-train-map.webp';
import YakitoriPhoto from '@/public/images/photo-day-1-yakitori.webp';
import IzumoDoorPhoto from '@/public/photos/day-1-izumo-door.webp';
import IzumoDrinkPhoto from '@/public/photos/day-1-izumo-drink.webp';
import IzumoDrumPhoto from '@/public/photos/day-1-izumo-drum.webp';
import IzumoEntrancePhoto from '@/public/photos/day-1-izumo-entrance.webp';
import IzumoFoodPhoto from '@/public/photos/day-1-izumo-food.webp';
import IzumoInteriorPhoto from '@/public/photos/day-1-izumo-interior.webp';
import IzumoMomento from '@/public/photos/day-1-izumo-momento.webp';
import IzumoWefiePhoto from '@/public/photos/day-1-izumo-wefie.webp';
import Round1Photo from '@/public/photos/day-1-round1.webp';
import Round1DarkEscapePhoto from '@/public/photos/day-1-round1-dark-escape.webp';
import Round1GashaaaanPhoto from '@/public/photos/day-1-round1-gashaaaan.webp';
import Round1GashaaaanResultPhoto from '@/public/photos/day-1-round1-gashaaaan-result.webp';
import Round1PunchPhoto from '@/public/photos/day-1-round1-punch.webp';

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
            root: 'grid-cols-8 md:w-3/4',
            thumbnails: ['col-span-5', 'col-span-3 row-span-2', 'col-span-5'],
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
          maxVisible={1}
          classNames={{
            root: 'grid-cols-7 lg:w-3/4',
            thumbnails: ['col-span-5', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[StMarcCafePhoto, GodivaPhoto]}
          classNames={{
            root: 'grid-cols-7 lg:w-3/4',
            thumbnails: ['col-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            AnimateGachaponPhoto,
            WuwaGachaponAemeathPhoto,
            WuwaGachaponChisaPhoto,
            WuwaGachaponHiyukiPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'flex sm:w-3/4 lg:w-3/5',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HotelDoorPhoto,
            HotelBedPhoto,
            HotelShowerPhoto,
            HotelSinkPhoto,
            HotelToiletPhoto,
            HotelCabinetPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'flex sm:w-3/4 lg:w-1/2',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            IzumoEntrancePhoto,
            IzumoDoorPhoto,
            IzumoMomento,
            IzumoWefiePhoto,
            IzumoInteriorPhoto,
            IzumoDrumPhoto,
            IzumoFoodPhoto,
            IzumoDrinkPhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-11 md:w-3/4',
            thumbnails: ['col-span-5 row-span-2', 'col-span-6', 'col-span-6'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            Round1Photo,
            Round1PunchPhoto,
            Round1GashaaaanPhoto,
            Round1GashaaaanResultPhoto,
            Round1DarkEscapePhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'grid-cols-7 lg:w-3/4',
            thumbnails: ['col-span-5', 'col-span-2'],
          }}
        />
      </PageSection>
    </div>
  );
};

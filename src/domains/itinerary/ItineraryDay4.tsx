'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import BalconyPosePhoto from '@/public/photos/day-4-balcony-pose.webp';
import BalconyViewPhoto from '@/public/photos/day-4-balcony-view.webp';
import CanelePhoto from '@/public/photos/day-4-canele.webp';
import CaneleStorePhoto from '@/public/photos/day-4-canele-store.webp';
import ChinumanPhoto from '@/public/photos/day-4-chinuman.webp';
import FoodDirectoryPhoto from '@/public/photos/day-4-food-directory.webp';
import FoodMapPhoto from '@/public/photos/day-4-food-map.webp';
import JetstarPhoto from '@/public/photos/day-4-jetstar.webp';
import JetstarFoodPhoto from '@/public/photos/day-4-jetstar-food.webp';
import JetstarMenuPhoto from '@/public/photos/day-4-jetstar-menu.webp';
import LimosinePhoto from '@/public/photos/day-4-limosine.webp';
import NahaAiGuidePhoto from '@/public/photos/day-4-naha-ai-guide.webp';
import NahaAirportPhoto from '@/public/photos/day-4-naha-airport.webp';
import NahaAirportFlowerPhoto from '@/public/photos/day-4-naha-airport-flower.webp';
import NahaBakeryPhoto from '@/public/photos/day-4-naha-bakery.webp';
import NahaConbiniPhoto from '@/public/photos/day-4-naha-conbini.webp';
import NahaMensorePhoto from '@/public/photos/day-4-naha-mensore.webp';
import NahaFishTankPhoto from '@/public/photos/day-4-naha-tank.webp';
import OsakaSukiyaPhoto from '@/public/photos/day-4-osaka-sukiya.webp';
import OsakaTransitPhoto from '@/public/photos/day-4-osaka-transit.webp';
import HotelRoomBalconyPhoto from '@/public/photos/day-4-room-balcony.webp';
import HotelRoomBedPhoto from '@/public/photos/day-4-room-bed.webp';
import HotelRoomEntrancePhoto from '@/public/photos/day-4-room-entrance.webp';
import HotelRoomMirrorPhoto from '@/public/photos/day-4-room-mirror.webp';
import HotelRoomPathHangerPhoto from '@/public/photos/day-4-room-path-hanger.webp';
import HotelRoomPathMirrorPhoto from '@/public/photos/day-4-room-path-mirror.webp';
import HotelRoomShowerPhoto from '@/public/photos/day-4-room-shower.webp';
import HotelRoomToiletPhoto from '@/public/photos/day-4-room-toilet.webp';
import HotelRoomTvPhoto from '@/public/photos/day-4-room-tv.webp';
import SensesPorkPhoto from '@/public/photos/day-4-senses-pork.webp';
import SensesSalmonPhoto from '@/public/photos/day-4-senses-salmon.webp';
import SheratonPhoto from '@/public/photos/day-4-sheraton.webp';
import SheratonBackPhoto from '@/public/photos/day-4-sheraton-back.webp';
import SheratonDrinkPhoto from '@/public/photos/day-4-sheraton-drink.webp';
import SheratonEntrancePhoto from '@/public/photos/day-4-sheraton-entrance.webp';
import SheratonNightPhoto from '@/public/photos/day-4-sheraton-night.webp';
import StrollAnchorPhoto from '@/public/photos/day-4-stroll-anchor.webp';
import StrollChapelPhoto from '@/public/photos/day-4-stroll-chapel.webp';
import StrollGamePhoto from '@/public/photos/day-4-stroll-game.webp';
import StrollSeaPhoto from '@/public/photos/day-4-stroll-sea.webp';
import StrollSheratonPhoto from '@/public/photos/day-4-stroll-sheraton.webp';
import TanukiPhoto from '@/public/photos/day-4-tanuki.webp';
import TanukiSobaPhoto from '@/public/photos/day-4-tanuki-soba.webp';
import TanukiUdonPhoto from '@/public/photos/day-4-tanuki-udon.webp';

export const ItineraryDay4 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="04"
          date="19 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[OsakaSukiyaPhoto, OsakaTransitPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[JetstarPhoto, JetstarMenuPhoto, JetstarFoodPhoto]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: ['col-span-6', 'col-span-5 row-span-2', 'col-span-6'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaMensorePhoto, NahaFishTankPhoto, NahaConbiniPhoto]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-9 md:w-5/7',
            thumbnails: [
              'col-span-5',
              'col-span-5 row-start-2',
              'col-span-4 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaAiGuidePhoto]}
          classNames={{ root: 'w-1/2 md:w-1/3' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaBakeryPhoto]}
          classNames={{ root: 'md:w-4/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaAirportFlowerPhoto, NahaAirportPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[TanukiPhoto, TanukiSobaPhoto, TanukiUdonPhoto]}
          classNames={{
            root: 'grid-cols-2 md:w-5/7',
            thumbnails: ['row-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[CaneleStorePhoto, CanelePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[LimosinePhoto]} classNames={{ root: 'md:w-4/5' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SheratonPhoto,
            SheratonEntrancePhoto,
            SheratonDrinkPhoto,
            SheratonBackPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'grid-cols-4 lg:w-4/5',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HotelRoomEntrancePhoto,
            HotelRoomBalconyPhoto,
            HotelRoomTvPhoto,
            HotelRoomBedPhoto,
            HotelRoomPathMirrorPhoto,
            HotelRoomPathHangerPhoto,
            HotelRoomShowerPhoto,
            HotelRoomMirrorPhoto,
            HotelRoomToiletPhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-5 md:w-5/7',
            thumbnails: ['col-span-2 row-span-2', 'col-span-3', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[BalconyViewPhoto, BalconyPosePhoto]}
          maxVisible={1}
          classNames={{
            root: 'grid-cols-10 md:w-4/5',
            thumbnails: ['col-span-7', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            StrollSeaPhoto,
            StrollSheratonPhoto,
            StrollGamePhoto,
            StrollChapelPhoto,
            StrollAnchorPhoto,
          ]}
          maxVisible={2}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[FoodDirectoryPhoto, FoodMapPhoto, ChinumanPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SensesSalmonPhoto, SensesPorkPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SheratonNightPhoto]}
          classNames={{ root: 'w-1/2 md:w-3/5' }}
        />
      </PageSection>
    </div>
  );
};

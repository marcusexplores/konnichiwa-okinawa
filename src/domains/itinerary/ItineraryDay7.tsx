'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import LycorisRecoilImage from '@/public/images/lycoris-recoil.webp';
import AquariumCalendarPhoto from '@/public/photos/day-7-aquarium-calendar.webp';
import AquariumCrabPhoto from '@/public/photos/day-7-aquarium-crab.webp';
import AquariumCrabAreaPhoto from '@/public/photos/day-7-aquarium-crab-area.webp';
import AquariumInohPhoto from '@/public/photos/day-7-aquarium-inoh.webp';
import AquariumInohPondPhoto from '@/public/photos/day-7-aquarium-inoh-pond.webp';
import AquariumLobbyPhoto from '@/public/photos/day-7-aquarium-lobby.webp';
import AquariumLycorisPhoto from '@/public/photos/day-7-aquarium-lycoris.webp';
import AquariumStarfishPhoto from '@/public/photos/day-7-aquarium-starfish.webp';
import AquariumTicketPhoto from '@/public/photos/day-7-aquarium-ticket.webp';
import BreakfastBuffetPhoto from '@/public/photos/day-7-breakfast-buffet.webp';
import BreakfastFood1Photo from '@/public/photos/day-7-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-7-breakfast-food-2.webp';
import BreakfastSeaweedPhoto from '@/public/photos/day-7-breakfast-seaweed.webp';
import BreakfastSoupPhoto from '@/public/photos/day-7-breakfast-soup.webp';
import BreakfastTofuPhoto from '@/public/photos/day-7-breakfast-tofu.webp';
import AquariumEntrancePhoto from '@/public/photos/day-7-churaumi-aquarium-entrance.webp';
import ChuraumiBusPhoto from '@/public/photos/day-7-churaumi-bus.webp';
import ChuraumiParkPhoto from '@/public/photos/day-7-churaumi-park.webp';
import ChuraumiParkWefiePhoto from '@/public/photos/day-7-churaumi-park-wefie.webp';
import ChuraumiPlazaPhoto from '@/public/photos/day-7-churaumi-plaza.webp';
import ChuraumiStatueDolphinPhoto from '@/public/photos/day-7-churaumi-statue-dolphin.webp';
import ChuraumiStatusDolphinPolePhoto from '@/public/photos/day-7-churaumi-statue-dolphin-pole.webp';
import ChuraumiStatueFrogPhoto from '@/public/photos/day-7-churaumi-statue-frog.webp';
import ChuraumiStatueMantaPhoto from '@/public/photos/day-7-churaumi-statue-manta.webp';
import ChuraumiStatueSharkPhoto from '@/public/photos/day-7-churaumi-statue-shark.webp';
import ChuraumiStatueTurtlePhoto from '@/public/photos/day-7-churaumi-statue-turtle.webp';
import HanPhoto from '@/public/photos/day-7-han.webp';
import HanFoodPhoto from '@/public/photos/day-7-han-food.webp';
import HanInteriorPhoto from '@/public/photos/day-7-han-interior.webp';
import IejimaPhoto from '@/public/photos/day-7-iejima.webp';
import KlookBusPhoto from '@/public/photos/day-7-klook-bus.webp';
import KlookMeetupPhoto from '@/public/photos/day-7-klook-meet.webp';
import KouriPhoto from '@/public/photos/day-7-kouri.webp';
import KouriBridgePhoto from '@/public/photos/day-7-kouri-bridge.webp';
import ChuratenPhoto from '@/public/photos/day-7-kouri-churaten.webp';
import ChuratenDonutPhoto from '@/public/photos/day-7-kouri-churaten-donut.webp';
import ChuratenDonutMixPhoto from '@/public/photos/day-7-kouri-churaten-donut-mix.webp';
import KouriCoralPhoto from '@/public/photos/day-7-kouri-coral.webp';
import KourDiningPhoto from '@/public/photos/day-7-kouri-dining.webp';
import KouriRopePhoto from '@/public/photos/day-7-kouri-rope.webp';
import KouriSandPhoto from '@/public/photos/day-7-kouri-sand.webp';
import KouriSideBeachPhoto from '@/public/photos/day-7-kouri-side-beach.webp';
import KouriSideGrassPhoto from '@/public/photos/day-7-kouri-side-grass.webp';
import KouriToiletPhoto from '@/public/photos/day-7-kouri-toilet.webp';
import KouriWefiePhoto from '@/public/photos/day-7-kouri-wefie.webp';
import ManateePoolPhoto from '@/public/photos/day-7-manatee-pool.webp';
import ManateeSkeletonPhoto from '@/public/photos/day-7-manatee-skeleton.webp';
import ManateeTailPhoto from '@/public/photos/day-7-manatee-tail.webp';
import ManzamoPhoto from '@/public/photos/day-7-manzamo.webp';
import ManzamoCardPhoto from '@/public/photos/day-7-manzamo-card.webp';
import ManzamoCheckinPhoto from '@/public/photos/day-7-manzamo-checkin.webp';
import ManzamoCheckoutPhoto from '@/public/photos/day-7-manzamo-checkout.webp';
import ManzamoEntrancePhoto from '@/public/photos/day-7-manzamo-entrance.webp';
import ManzamoInteriorPhoto from '@/public/photos/day-7-manzamo-interior.webp';
import ManzamoLorePhoto from '@/public/photos/day-7-manzamo-lore.webp';
import ManzamoMonumentPhoto from '@/public/photos/day-7-manzamo-monument.webp';
import ManzamoPathPhoto from '@/public/photos/day-7-manzamo-path.webp';
import ManzamoRockPhoto from '@/public/photos/day-7-manzamo-rock.webp';
import ManzamoShopPhoto from '@/public/photos/day-7-manzamo-shop.webp';
import ManzamoSidePhoto from '@/public/photos/day-7-manzamo-side.webp';
import ManzamoTicketPhoto from '@/public/photos/day-7-manzamo-ticket.webp';
import ManzamoWefiePhoto from '@/public/photos/day-7-manzamo-wefie.webp';
import OkichanLunchPhoto from '@/public/photos/day-7-okichan-lunch.webp';
import OkichanTheatrePhoto from '@/public/photos/day-7-okichan-theatre.webp';
import SunsetDarkPhoto from '@/public/photos/day-7-sunset-dark.webp';
import SunsetLightPhoto from '@/public/photos/day-7-sunset-light.webp';
import TurtleFlyPhoto from '@/public/photos/day-7-turtle-fly.webp';
import TurtleLookPhoto from '@/public/photos/day-7-turtle-look.webp';
import TurtleLorePhoto from '@/public/photos/day-7-turtle-lore.webp';
import TurtlePoolPhoto from '@/public/photos/day-7-turtle-pool.webp';
import VillageBazaarPhoto from '@/public/photos/day-7-village-bazaar.webp';
import VillageBridgePhoto from '@/public/photos/day-7-village-bridge.webp';
import VillageCarparkPhoto from '@/public/photos/day-7-village-carpark.webp';
import VillageChristmasLandPhoto from '@/public/photos/day-7-village-christmas-land.webp';
import VillageDepotGatePhoto from '@/public/photos/day-7-village-depot.webp';
import VillageDepotStairsPhoto from '@/public/photos/day-7-village-depot-stairs.webp';
import VillageDropoffPhoto from '@/public/photos/day-7-village-dropoff.webp';
import VillageElpasoPhoto from '@/public/photos/day-7-village-elpaso.jpg';
import VillageKebabPhoto from '@/public/photos/day-7-village-kebab.webp';
import VillageKebabTruckPhoto from '@/public/photos/day-7-village-kebab-truck.webp';
import VillageRachelPhoto from '@/public/photos/day-7-village-rachel.jpg';
import VillageResortPhoto from '@/public/photos/day-7-village-resort.jpg';
import VillageSantaPhoto from '@/public/photos/day-7-village-santa.jpg';
import VillageSeasidePhoto from '@/public/photos/day-7-village-seaside.webp';
import VillageSeasideFramePhoto from '@/public/photos/day-7-village-seaside-frame.webp';
import VillageSecondBasePhoto from '@/public/photos/day-7-village-second-base.webp';
import VillageSnowmanPhoto from '@/public/photos/day-7-village-snowman.jpg';

export const ItineraryDay7 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="07"
          date="22 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            BreakfastBuffetPhoto,
            BreakfastTofuPhoto,
            BreakfastSeaweedPhoto,
            BreakfastFood1Photo,
            BreakfastFood2Photo,
            BreakfastSoupPhoto,
          ]}
          maxVisible={1}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KlookMeetupPhoto, KlookBusPhoto]}
          maxVisible={1}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ManzamoEntrancePhoto, ManzamoInteriorPhoto, ManzamoShopPhoto]}
          classNames={{
            root: 'grid-cols-2 md:w-7/10 lg:flex lg:w-full',
            thumbnails: ['col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ManzamoLorePhoto,
            ManzamoWefiePhoto,
            ManzamoPhoto,
            ManzamoMonumentPhoto,
            ManzamoRockPhoto,
            ManzamoPathPhoto,
            ManzamoSidePhoto,
            ManzamoTicketPhoto,
          ]}
          maxVisible={4}
          classNames={{
            root: 'grid-cols-9 md:w-4/5',
            thumbnails: [
              'col-span-5',
              'col-span-4',
              'col-span-3',
              'col-span-3',
              'col-span-3',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ManzamoCheckinPhoto, ManzamoCheckoutPhoto, ManzamoCardPhoto]}
          classNames={{
            root: 'grid-cols-2 md:w-7/10',
            thumbnails: ['col-span-1', 'row-start-2', 'row-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KouriToiletPhoto,
            KouriPhoto,
            KouriSandPhoto,
            KouriWefiePhoto,
            KouriBridgePhoto,
            KouriRopePhoto,
            KouriCoralPhoto,
          ]}
          maxVisible={4}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: [
              'col-span-4',
              'col-span-4',
              'col-span-3 row-span-2',
              'col-span-4',
              'col-span-4',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KourDiningPhoto,
            ChuratenPhoto,
            ChuratenDonutPhoto,
            ChuratenDonutMixPhoto,
          ]}
          classNames={{
            root: 'grid-cols-19',
            thumbnails: [
              'col-span-10 row-span-2',
              'col-span-4 row-span-2',
              'col-span-5',
              'col-span-5',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KouriSideBeachPhoto, KouriSideGrassPhoto]}
          maxVisible={1}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ChuraumiPlazaPhoto,
            ChuraumiStatueFrogPhoto,
            ChuraumiStatusDolphinPolePhoto,
            ChuraumiStatueSharkPhoto,
          ]}
          classNames={{ root: 'grid-cols-2 md:w-4/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            AquariumEntrancePhoto,
            ChuraumiParkWefiePhoto,
            ChuraumiParkPhoto,
            IejimaPhoto,
            ChuraumiStatueDolphinPhoto,
            ChuraumiStatueTurtlePhoto,
            ChuraumiStatueMantaPhoto,
            ChuraumiBusPhoto,
          ]}
          maxVisible={3}
          classNames={{ root: 'grid-cols-2 md:w-4/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[OkichanTheatrePhoto, OkichanLunchPhoto]}
          classNames={{
            root: 'grid-cols-8 md:w-7/10',
            thumbnails: ['col-span-5', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            TurtleLorePhoto,
            TurtlePoolPhoto,
            TurtleLookPhoto,
            TurtleFlyPhoto,
          ]}
          classNames={{ root: 'grid-cols-2 md:w-4/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ManateeSkeletonPhoto, ManateePoolPhoto, ManateeTailPhoto]}
          classNames={{
            root: 'grid-cols-2 md:w-4/5',
            thumbnails: ['col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            AquariumTicketPhoto,
            AquariumCrabAreaPhoto,
            AquariumInohPhoto,
            { type: 'video', src: 'day-7-aquarium-pufferfish.mp4' },
            AquariumInohPondPhoto,
            AquariumStarfishPhoto,
            AquariumCrabPhoto,
          ]}
          maxVisible={3}
          classNames={{
            root: 'grid-cols-14',
            thumbnails: [
              'col-span-4 row-span-2',
              'col-span-6',
              'col-span-6',
              'col-span-4 col-start-11 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[AquariumLycorisPhoto, LycorisRecoilImage]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[AquariumLobbyPhoto, AquariumCalendarPhoto]}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: ['col-span-8', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[VillageDropoffPhoto, VillageCarparkPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SunsetLightPhoto,
            SunsetDarkPhoto,
            VillageDepotGatePhoto,
            VillageSeasideFramePhoto,
            VillageSeasidePhoto,
            VillageDepotStairsPhoto,
            VillageBridgePhoto,
          ]}
          maxVisible={2}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[VillageBazaarPhoto]}
          classNames={{ root: 'md:w-4/5 lg:w-3/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[VillageKebabTruckPhoto, VillageKebabPhoto]}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: ['col-span-8', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            VillageSantaPhoto,
            VillageSnowmanPhoto,
            VillageChristmasLandPhoto,
            VillageSecondBasePhoto,
            VillageElpasoPhoto,
            VillageRachelPhoto,
            VillageResortPhoto,
          ]}
          maxVisible={3}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: [
              'col-span-3 row-span-2',
              'col-span-3 row-span-2',
              'col-span-5',
              'col-span-5',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HanPhoto, HanInteriorPhoto, HanFoodPhoto]}
          maxVisible={3}
          classNames={{
            root: 'grid-cols-13 md:w-4/5',
            thumbnails: [
              'col-span-7',
              'col-span-7 row-start-2',
              'col-span-6 row-span-2',
            ],
          }}
        />
      </PageSection>
    </div>
  );
};

'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import FrierenCafeEatPhoto from '@/public/photos/day-2-cafe-frieren.webp';
import FrierenCafeCosplayPhoto from '@/public/photos/day-2-cafe-frieren-cosplay.webp';
import FrierenCafeEntrancePhoto from '@/public/photos/day-2-cafe-frieren-entrance.webp';
import FrierenCafeWefiePhoto from '@/public/photos/day-2-cafe-frieren-wefie.webp';
import ZoroPhoto from '@/public/photos/day-2-cafe-zoro.webp';
import EntranceCrowdPhoto from '@/public/photos/day-2-entrance-crowd.webp';
import EntranceGatePhoto from '@/public/photos/day-2-entrance-gate.webp';
import EntranceInsidePhoto from '@/public/photos/day-2-entrance-inside.webp';
import FrierenBeerPhoto from '@/public/photos/day-2-frieren-beer.webp';
import FrierenChestPhoto from '@/public/photos/day-2-frieren-chest.webp';
import FrierenEntrancePhoto from '@/public/photos/day-2-frieren-entrance.webp';
import FrierenScriptPhoto from '@/public/photos/day-2-frieren-script.webp';
import FrierenStreetPhoto from '@/public/photos/day-2-frieren-street.webp';
import HarryPotterCastlePhoto from '@/public/photos/day-2-harry-castle.webp';
import HarryPotterCastleLightPhoto from '@/public/photos/day-2-harry-castle-light.webp';
import HarryPotterTownPhoto from '@/public/photos/day-2-harry-town.webp';
import HarryPotterTrainPhoto from '@/public/photos/day-2-harry-train.webp';
import HotdogPhoto from '@/public/photos/day-2-hotdog.webp';
import MinionPhoto from '@/public/photos/day-2-minion.webp';
import MinionEntrancePhoto from '@/public/photos/day-2-minion-entrance.webp';
import MinionMayhemPhoto from '@/public/photos/day-2-minion-mayhem.webp';
import MarioKartBowserPhoto from '@/public/photos/day-2-nintendo-kart-bowser.webp';
import MarioKartEnemyPhoto from '@/public/photos/day-2-nintendo-kart-enemy.webp';
import MarioKartFlowerPhoto from '@/public/photos/day-2-nintendo-kart-flower.webp';
import MarioKartQueuePhoto from '@/public/photos/day-2-nintendo-kart-queue.webp';
import MarioKartRidePhoto from '@/public/photos/day-2-nintendo-kart-ride.webp';
import MarioKartRoomPhoto from '@/public/photos/day-2-nintendo-kart-room.webp';
import MarioKartRulePhoto from '@/public/photos/day-2-nintendo-kart-rule.webp';
import MarioKartSelfiePhoto from '@/public/photos/day-2-nintendo-kart-selfie.webp';
import MarioKartVanPhoto from '@/public/photos/day-2-nintendo-kart-van.webp';
import MarioKartWefiePhoto from '@/public/photos/day-2-nintendo-kart-wefie.webp';
import DonkeyKongAreaPhoto from '@/public/photos/day-2-nintendo-kong-area.webp';
import DonkeyKongCartPhoto from '@/public/photos/day-2-nintendo-kong-cart.webp';
import DonkeyKongHotdogPhoto from '@/public/photos/day-2-nintendo-kong-hotdog.webp';
import DonkeyKongStagePhoto from '@/public/photos/day-2-nintendo-kong-stage.webp';
import NintendoQueuePhoto from '@/public/photos/day-2-nintendo-queue.webp';
import NintendoShowdownEntrancePhoto from '@/public/photos/day-2-nintendo-showdown-entrance.webp';
import NintendoShowdownInsidePhoto from '@/public/photos/day-2-nintendo-showdown-inside.webp';
import NintendoWatchPhoto from '@/public/photos/day-2-nintendo-watch.webp';
import HamikumaPopcornPhoto from '@/public/photos/day-2-popcorn.webp';
import RamenDryPhoto from '@/public/photos/day-2-ramen-dry.webp';
import RamenShopPhoto from '@/public/photos/day-2-ramen-shop.webp';
import RamenSoupPhoto from '@/public/photos/day-2-ramen-soup.webp';
import SadakoPhoto from '@/public/photos/day-2-sadako.webp';

export const ItineraryDay2 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="02"
          date="17 November 2026"
          title="Full Speed at USJ"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[EntranceCrowdPhoto, EntranceGatePhoto, EntranceInsidePhoto]}
          classNames={{
            root: 'grid-cols-3 lg:flex',
            thumbnails: ['col-span-1', 'row-start-2', 'col-span-2 row-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NintendoQueuePhoto,
            NintendoWatchPhoto,
            { type: 'video', src: 'day-2-nintendo-overview.mp4' },
            { type: 'video', src: 'day-2-nintendo-flower.mp4' },
            { type: 'video', src: 'day-2-nintendo-coin.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-15',
            thumbnails: [
              'col-span-6',
              'col-span-5',
              'col-span-6 row-start-2',
              'col-span-5 row-start-2',
              'col-span-4 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NintendoShowdownEntrancePhoto,
            NintendoShowdownInsidePhoto,
            { type: 'video', src: 'day-2-nintendo-showdown.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-8 md:w-3/4',
            thumbnails: [
              'col-span-5',
              'col-span-5 row-start-2',
              'col-span-3 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MarioKartSelfiePhoto,
            MarioKartWefiePhoto,
            MarioKartRidePhoto,
            MarioKartQueuePhoto,
            MarioKartVanPhoto,
            MarioKartRoomPhoto,
            MarioKartRulePhoto,
            MarioKartBowserPhoto,
            MarioKartFlowerPhoto,
            MarioKartEnemyPhoto,
            { type: 'video', src: 'day-2-nintendo-kart-boo.mp4' },
            { type: 'video', src: 'day-2-nintendo-kart-podoboo.mp4' },
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-12 md:w-3/4',
            thumbnails: ['col-span-5 row-span-2', 'col-span-7', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            DonkeyKongHotdogPhoto,
            DonkeyKongAreaPhoto,
            DonkeyKongStagePhoto,
            DonkeyKongCartPhoto,
          ]}
          classNames={{
            root: 'grid-cols-14 lg:grid-cols-21',
            thumbnails: [
              'col-span-4 lg:row-span-2',
              'col-span-10 lg:row-span-2',
              'col-span-7',
              'col-span-7',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Frieren: Beyond Journey&apos;s End Story Walk -- Echoes of Adventure
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            FrierenScriptPhoto,
            FrierenEntrancePhoto,
            FrierenStreetPhoto,
            FrierenBeerPhoto,
            FrierenChestPhoto,
          ]}
          classNames={{
            root: 'grid-cols-13',
            thumbnails: [
              'col-span-5 row-span-3',
              'col-span-4',
              'col-span-4',
              'col-span-4',
              'col-span-4 col-start-10 row-span-3 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HamikumaPopcornPhoto, SadakoPhoto, HotdogPhoto]}
          classNames={{
            root: 'grid-cols-9 md:w-3/4',
            thumbnails: ['col-span-5', 'col-span-4 row-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>Speed run Minion World</PageSection>

      <PageSection>
        <MediaGrid
          items={[MinionEntrancePhoto, MinionPhoto, MinionMayhemPhoto]}
          classNames={{
            root: 'grid-cols-8 md:w-3/4',
            thumbnails: [
              'col-span-5',
              'col-span-5 row-start-2',
              'col-span-3 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[ZoroPhoto]} classNames={{ root: 'md:w-4/5' }} />
      </PageSection>

      <PageSection>
        After eating, then realised there was a Frieren cafe. Went in to take
        some photos. Regretably, unable to eat another round
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[FrierenCafeEntrancePhoto, FrierenCafeEatPhoto]}
          classNames={{
            root: 'grid-cols-2 md:w-4/5',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HarryPotterTrainPhoto,
            HarryPotterCastlePhoto,
            HarryPotterCastleLightPhoto,
            HarryPotterTownPhoto,
            { type: 'video', src: 'day-2-harry-mandrake.mp4' },
            { type: 'video', src: 'day-2-harry-hedwig.mp4' },
          ]}
          maxVisible={1}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[FrierenCafeCosplayPhoto, FrierenCafeWefiePhoto]}
          classNames={{
            root: 'grid-cols-10 lg:w-4/5',
            thumbnails: ['col-span-3', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>Resident Evil Requiem: The Dive</PageSection>

      <PageSection>
        <MediaGrid
          items={[{ type: 'video', src: 'day-2-resident-evil.mp4' }]}
          classNames={{ root: 'md:w-4/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[RamenShopPhoto, RamenSoupPhoto, RamenDryPhoto]}
          classNames={{
            root: 'grid-cols-9 md:w-3/5',
            thumbnails: ['col-span-5 row-span-2', 'col-span-4', 'col-span-4'],
          }}
        />
      </PageSection>
    </div>
  );
};

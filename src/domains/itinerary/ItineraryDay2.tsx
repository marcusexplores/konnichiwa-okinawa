'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import EntranceCrowdPhoto from '@/public/photos/day-2-entrance-crowd.webp';
import EntranceGatePhoto from '@/public/photos/day-2-entrance-gate.webp';
import EntranceInsidePhoto from '@/public/photos/day-2-entrance-inside.webp';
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
          maxVisible={1}
          classNames={{ root: 'flex' }}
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
          maxVisible={1}
          classNames={{
            root: 'grid-cols-9',
            thumbnails: ['col-span-5', 'col-span-4'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NintendoShowdownEntrancePhoto,
            { type: 'video', src: 'day-2-nintendo-showdown.mp4' },
            NintendoShowdownInsidePhoto,
          ]}
          classNames={{
            root: 'grid-cols-8 md:w-3/4',
            thumbnails: ['col-span-5', 'col-span-3 row-span-2', 'col-span-5'],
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
          maxVisible={1}
          classNames={{
            root: 'grid-cols-7 lg:w-3/4',
            thumbnails: ['col-span-2', 'col-span-5'],
          }}
        />
      </PageSection>
    </div>
  );
};

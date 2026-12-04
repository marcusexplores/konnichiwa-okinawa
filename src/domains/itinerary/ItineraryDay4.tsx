'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import JetstarPhoto from '@/public/photos/day-4-jetstar.webp';
import JetstarFoodPhoto from '@/public/photos/day-4-jetstar-food.webp';
import JetstarMenuPhoto from '@/public/photos/day-4-jetstar-menu.webp';
import NahaAiGuidePhoto from '@/public/photos/day-4-naha-ai-guide.webp';
import NahaAirportPhoto from '@/public/photos/day-4-naha-airport.webp';
import NahaAirportFlowerPhoto from '@/public/photos/day-4-naha-airport-flower.webp';
import NahaBakeryPhoto from '@/public/photos/day-4-naha-bakery.webp';
import NahaConbiniPhoto from '@/public/photos/day-4-naha-conbini.webp';
import NahaMensorePhoto from '@/public/photos/day-4-naha-mensore.webp';
import NahaFishTankPhoto from '@/public/photos/day-4-naha-tank.webp';
import OsakaSukiyaPhoto from '@/public/photos/day-4-osaka-sukiya.webp';
import OsakaTransitPhoto from '@/public/photos/day-4-osaka-transit.webp';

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
            root: 'grid-cols-9 md:w-4/5',
            thumbnails: ['col-span-5', 'col-span-4 row-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaMensorePhoto, NahaFishTankPhoto, NahaConbiniPhoto]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-9 md:w-3/4',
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
    </div>
  );
};

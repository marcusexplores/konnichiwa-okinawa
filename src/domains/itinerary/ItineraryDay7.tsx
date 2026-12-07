'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import BreakfastBuffetPhoto from '@/public/photos/day-7-breakfast-buffet.webp';
import BreakfastFood1Photo from '@/public/photos/day-7-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-7-breakfast-food-2.webp';
import BreakfastSeaweedPhoto from '@/public/photos/day-7-breakfast-seaweed.webp';
import BreakfastSoupPhoto from '@/public/photos/day-7-breakfast-soup.webp';
import BreakfastTofuPhoto from '@/public/photos/day-7-breakfast-tofu.webp';
import KlookBusPhoto from '@/public/photos/day-7-klook-bus.webp';
import KlookMeetupPhoto from '@/public/photos/day-7-klook-meet.webp';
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
          classNames={{ root: 'flex' }}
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
            root: 'grid-cols-2 md:w-3/5',
            thumbnails: ['col-span-1', 'row-start-2', 'row-span-2'],
          }}
        />
      </PageSection>
    </div>
  );
};

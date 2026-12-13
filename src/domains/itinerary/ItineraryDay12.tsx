'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import FoodcourtPhoto from '@/public/photos/day-12-foodcourt.webp';
import FoodcourtFoodPhoto from '@/public/photos/day-12-foodcourt-food.webp';
import GrowlithePhoto from '@/public/photos/day-12-growlithe.webp';
import HamikumaPhoto from '@/public/photos/day-12-hamikuma.webp';
import HamikumaSeparatePhoto from '@/public/photos/day-12-hamikuma-separate.webp';
import HamikumaTogetherPhoto from '@/public/photos/day-12-hamikuma-together.webp';
import KaffaPhoto from '@/public/photos/day-12-kaffa.webp';
import KaffaToastPhoto from '@/public/photos/day-12-kaffa-toast.webp';
import LoungeBeerPhoto from '@/public/photos/day-12-lounge-beer.webp';
import LoungeBreadPhoto from '@/public/photos/day-12-lounge-bread.webp';
import LoungeCerealPhoto from '@/public/photos/day-12-lounge-cereal.webp';
import LoungeCounterPhoto from '@/public/photos/day-12-lounge-counter.webp';
import LoungeEntrancePhoto from '@/public/photos/day-12-lounge-entrance.webp';
import LoungePantryPhoto from '@/public/photos/day-12-lounge-pantry.webp';
import LoungeRicePhoto from '@/public/photos/day-12-lounge-rice.webp';
import LoungeSeat1Photo from '@/public/photos/day-12-lounge-seat1.webp';
import LoungeSeat2Photo from '@/public/photos/day-12-lounge-seat2.webp';
import LoungeSidePhoto from '@/public/photos/day-12-lounge-side.webp';
import MillePhoto from '@/public/photos/day-12-mille.webp';
import NahaAirportDutyFreePhoto from '@/public/photos/day-12-naha-airport-dutyfree.webp';
import NahaAirportKenshokuPhoto from '@/public/photos/day-12-naha-airport-kenshoku.webp';
import NahaAirportWaitingAreaPhoto from '@/public/photos/day-12-naha-airport-seat.webp';
import NahaAirportShuriPhoto from '@/public/photos/day-12-naha-airport-shuri.webp';
import NahaAirportSoranchuPhoto from '@/public/photos/day-12-naha-airport-soranchu.webp';
import PeachPhoto from '@/public/photos/day-12-peach.webp';
import PeachSeatPhoto from '@/public/photos/day-12-peach-seat.webp';
import PeachWingPhoto from '@/public/photos/day-12-peach-wing.webp';
import RailPhoto from '@/public/photos/day-12-rail.webp';
import SingaporeAirlinePhoto from '@/public/photos/day-12-sia.webp';
import SingaporeAirlineFood1Photo from '@/public/photos/day-12-sia-food-1.webp';
import SingaporeAirlineFood2Photo from '@/public/photos/day-12-sia-food-2.webp';
import SingaporeAirlineHaagendazsPhoto from '@/public/photos/day-12-sia-haagendazs.webp';
import SingaporeAirlineInteriorPhoto from '@/public/photos/day-12-sia-interior.webp';
import SingaporeAirlineTvPhoto from '@/public/photos/day-12-sia-tv.webp';
import TaoyuanBaggagePhoto from '@/public/photos/day-12-taoyuan-baggage.webp';
import TaoyuanEgatePhoto from '@/public/photos/day-12-taoyuan-egate.webp';
import TaoyuanFoodPhoto from '@/public/photos/day-12-taoyuan-food.webp';
import TaoyuanFoodStallPhoto from '@/public/photos/day-12-taoyuan-food-stall.webp';
import TaoyuanQueuePhoto from '@/public/photos/day-12-taoyuan-queue.webp';
import TaoyuanShopPhoto from '@/public/photos/day-12-taoyuan-shop.webp';
import TaoyuanWeighPhoto from '@/public/photos/day-12-taoyuan-weigh.webp';
import TaxCashPhoto from '@/public/photos/day-12-tax-cash.webp';
import TaxInstructionPhoto from '@/public/photos/day-12-tax-instruction.webp';
import TaxKioskPhoto from '@/public/photos/day-12-tax-kiosk.webp';
import LuggageWeigh1Photo from '@/public/photos/day-12-weigh-1.webp';
import LuggageWeigh2Photo from '@/public/photos/day-12-weigh-2.webp';
import LuggageWeigh3Photo from '@/public/photos/day-12-weigh-3.webp';
import LuggageWeigh4Photo from '@/public/photos/day-12-weigh-4.webp';
import LuggageWeigh5Photo from '@/public/photos/day-12-weigh-5.webp';
import LuggageWeigh6Photo from '@/public/photos/day-12-weigh-6.webp';

export const ItineraryDay12 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="12"
          date="27 November 2026"
          title="Home Sweet Home"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HamikumaPhoto, HamikumaTogetherPhoto, HamikumaSeparatePhoto]}
          classNames={{
            root: 'grid-cols-9 md:w-7/10',
            thumbnails: ['col-span-5', 'col-span-4 row-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[RailPhoto]} classNames={{ root: 'md:w-2/3' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[FoodcourtPhoto, FoodcourtFoodPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[MillePhoto]} classNames={{ root: 'md:w-2/3' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[TaxKioskPhoto, TaxInstructionPhoto]}
          classNames={{
            root: 'grid-cols-5 md:w-4/5',
            thumbnails: ['col-span-4'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            LuggageWeigh1Photo,
            LuggageWeigh2Photo,
            LuggageWeigh3Photo,
            LuggageWeigh4Photo,
            LuggageWeigh5Photo,
            LuggageWeigh6Photo,
          ]}
          maxVisible={3}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid items={[GrowlithePhoto]} classNames={{ root: 'md:w-2/3' }} />
      </PageSection>

      <PageSection>
        <MediaGrid items={[TaxCashPhoto]} classNames={{ root: 'md:w-2/3' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            LoungeEntrancePhoto,
            LoungeCounterPhoto,
            LoungeSeat1Photo,
            LoungeSeat2Photo,
            LoungePantryPhoto,
            LoungeRicePhoto,
            LoungeSidePhoto,
            LoungeBreadPhoto,
            LoungeCerealPhoto,
            LoungeBeerPhoto,
          ]}
          maxVisible={4}
          classNames={{
            root: 'grid-cols-6',
            thumbnails: [
              'col-span-2',
              'col-span-1 row-start-2',
              'col-span-1 row-span-2',
              'col-span-1 row-start-2',
              'col-span-3 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NahaAirportDutyFreePhoto,
            NahaAirportKenshokuPhoto,
            NahaAirportShuriPhoto,
            NahaAirportSoranchuPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaAirportWaitingAreaPhoto, PeachPhoto, PeachSeatPhoto]}
          classNames={{
            root: 'grid-cols-8 md:w-7/10',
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
            PeachWingPhoto,
            TaoyuanEgatePhoto,
            TaoyuanQueuePhoto,
            TaoyuanBaggagePhoto,
          ]}
          classNames={{
            root: 'grid-cols-3 md:w-4/5',
            thumbnails: ['row-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[TaoyuanWeighPhoto, TaoyuanShopPhoto]}
          classNames={{
            root: 'grid-cols-9 md:w-6/7',
            thumbnails: ['col-span-5', 'col-span-4'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[TaoyuanFoodStallPhoto, TaoyuanFoodPhoto]}
          classNames={{
            root: 'grid-cols-9',
            thumbnails: ['col-span-5', 'col-span-4'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KaffaPhoto, KaffaToastPhoto]}
          classNames={{
            root: 'grid-cols-11',
            thumbnails: ['col-span-7', 'col-span-4'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SingaporeAirlinePhoto,
            SingaporeAirlineInteriorPhoto,
            SingaporeAirlineTvPhoto,
          ]}
          classNames={{
            root: 'grid-cols-9 md:w-6/7',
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
          items={[
            SingaporeAirlineFood1Photo,
            SingaporeAirlineFood2Photo,
            SingaporeAirlineHaagendazsPhoto,
          ]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>
    </div>
  );
};

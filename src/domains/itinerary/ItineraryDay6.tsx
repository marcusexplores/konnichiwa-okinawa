'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import BreakfastFood1Photo from '@/public/photos/day-6-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-6-breakfast-food-2.webp';
import BreakfastIcecreamPhoto from '@/public/photos/day-6-breakfast-icecream.webp';
import BreakfastKaisendonPhoto from '@/public/photos/day-6-breakfast-kaisendon.webp';
import BreakfastSalmonPhoto from '@/public/photos/day-6-breakfast-salmon.webp';
import BreakfastToastPhoto from '@/public/photos/day-6-breakfast-toast.webp';
import ButanariPhoto from '@/public/photos/day-6-butanari.webp';
import ButanariFood1Photo from '@/public/photos/day-6-butanari-food-1.webp';
import ButanariFood2Photo from '@/public/photos/day-6-butanari-food-2.webp';
import ButanariOrderSheetPhoto from '@/public/photos/day-6-butanari-order-sheet.webp';
import ButanariBeerPhoto from '@/public/photos/day-6-butanari-orion.webp';
import HeiwadoriPhoto from '@/public/photos/day-6-heiwadori.webp';
import HeiwadoriAreaPhoto from '@/public/photos/day-6-heiwadori-area.webp';
import HeiwadoriHibiscusPhoto from '@/public/photos/day-6-heiwadori-hibiscus.webp';
import HeiwadoriMikuPhoto from '@/public/photos/day-6-heiwadori-miku.webp';
import HeiwadoriStreetPhoto from '@/public/photos/day-6-heiwadori-street.webp';
import IejimaPhoto from '@/public/photos/day-6-iejima.webp';
import IejimaFoodPhoto from '@/public/photos/day-6-iejima-food.webp';
import InvoicePhoto from '@/public/photos/day-6-invoice.webp';
import KatsuoPhoto from '@/public/photos/day-6-katsuo.webp';
import KatsuoChickenPhoto from '@/public/photos/day-6-katsuo-chicken.webp';
import OkashigotenPhoto from '@/public/photos/day-6-okashigoten.webp';
import OkashigotenBagPhoto from '@/public/photos/day-6-okashigoten-bag.webp';
import OkashigotenTartPhoto from '@/public/photos/day-6-okashigoten-tart.webp';
import Round1Photo from '@/public/photos/day-6-round1.webp';
import Round1Interior1Photo from '@/public/photos/day-6-round1-interior-1.webp';
import Round1Interior2Photo from '@/public/photos/day-6-round1-interior-2.webp';
import ToyokoPhoto from '@/public/photos/day-6-toyoko.webp';
import ToyokoAlcoholPhoto from '@/public/photos/day-6-toyoko-alcohol.webp';
import ToyokoBedPhoto from '@/public/photos/day-6-toyoko-bed.webp';
import ToyokoBedModifiedPhoto from '@/public/photos/day-6-toyoko-bed-modified.webp';
import ToyokoFrontPhoto from '@/public/photos/day-6-toyoko-front.webp';
import ToyokoJuicePhoto from '@/public/photos/day-6-toyoko-juice.webp';
import ToyokoToiletPhoto from '@/public/photos/day-6-toyoko-toilet.webp';
import ToyokoTvPhoto from '@/public/photos/day-6-toyoko-tv.webp';
import TsuboyaBuildingPhoto from '@/public/photos/day-6-tsuboya-building.webp';
import TsuboyaMapPhoto from '@/public/photos/day-6-tsuboya-map.webp';
import TsuboyaStreetPhoto from '@/public/photos/day-6-tsuboya-street.webp';
import YukishioPhoto from '@/public/photos/day-6-yukishio.webp';
import YukishioIcecreamPhoto from '@/public/photos/day-6-yukishio-icecream.webp';

export const ItineraryDay6 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="06"
          date="21 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            BreakfastKaisendonPhoto,
            BreakfastSalmonPhoto,
            BreakfastIcecreamPhoto,
            BreakfastToastPhoto,
            BreakfastFood1Photo,
            BreakfastFood2Photo,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-3 md:w-3/5',
            thumbnails: ['col-span-2', 'row-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[InvoicePhoto]}
          classNames={{ root: 'w-1/2 md:w-2/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ToyokoPhoto, ToyokoFrontPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ButanariPhoto,
            ButanariBeerPhoto,
            ButanariFood1Photo,
            ButanariFood2Photo,
            ButanariOrderSheetPhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-7 md:w-4/5',
            thumbnails: ['col-span-2', 'col-span-2', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[Round1Photo, Round1Interior1Photo, Round1Interior2Photo]}
          maxVisible={1}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[TsuboyaMapPhoto, TsuboyaStreetPhoto, TsuboyaBuildingPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HeiwadoriPhoto,
            HeiwadoriStreetPhoto,
            HeiwadoriAreaPhoto,
            HeiwadoriMikuPhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-8 md:w-3/5',
            thumbnails: ['col-span-5', 'col-span-3 row-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HeiwadoriHibiscusPhoto]}
          classNames={{ root: 'md:w-3/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ToyokoBedPhoto,
            ToyokoToiletPhoto,
            ToyokoTvPhoto,
            ToyokoBedModifiedPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'grid-cols-4 md:w-4/5',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ToyokoJuicePhoto, ToyokoAlcoholPhoto]}
          classNames={{
            root: 'flex md:w-3/4 lg:w-4/7',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[IejimaPhoto, IejimaFoodPhoto]}
          classNames={{
            root: 'grid-cols-4 md:w-4/5',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[YukishioPhoto, YukishioIcecreamPhoto]}
          classNames={{
            root: 'grid-cols-4 md:w-4/5',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[OkashigotenPhoto, OkashigotenTartPhoto, OkashigotenBagPhoto]}
          classNames={{
            root: 'grid-cols-14 md:w-6/7',
            thumbnails: ['col-span-8', 'col-span-3', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KatsuoPhoto, KatsuoChickenPhoto]}
          classNames={{
            root: 'grid-cols-4 md:w-7/9',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>
    </div>
  );
};

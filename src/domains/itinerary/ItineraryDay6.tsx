'use client';

import { PageSection } from '@/src/common/components/layout';
import { MediaGrid } from '@/src/common/components/media';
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
    <>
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
            root: 'grid-cols-3 md:w-4/5 lg:w-7/10',
            thumbnails: ['col-span-2', 'row-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[InvoicePhoto]}
          classNames={{ root: 'w-2/3 md:w-1/2 lg:w-11/20 xl:w-2/5' }}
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
          classNames={{
            root: 'grid-cols-16',
            thumbnails: [
              'col-span-4 row-span-2',
              'col-span-4 row-span-2',
              'col-span-3',
              'col-span-3',
              'col-span-5 col-start-12 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[Round1Photo, Round1Interior1Photo, Round1Interior2Photo]}
          classNames={{
            root: 'grid-cols-8 lg:flex',
            thumbnails: ['col-span-5 row-span-2', 'col-span-3', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[TsuboyaMapPhoto, TsuboyaStreetPhoto, TsuboyaBuildingPhoto]}
          classNames={{
            root: 'grid-cols-14 lg:flex',
            thumbnails: ['col-span-9 row-span-2', 'col-span-5', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HeiwadoriStreetPhoto,
            HeiwadoriPhoto,
            HeiwadoriAreaPhoto,
            HeiwadoriMikuPhoto,
          ]}
          classNames={{
            root: 'grid-cols-18',
            thumbnails: [
              'col-span-5 row-span-2',
              'col-span-7',
              'col-span-7',
              'col-span-6 col-start-13 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HeiwadoriHibiscusPhoto]}
          classNames={{ root: 'md:w-9/11 lg:w-7/11' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ToyokoBedPhoto,
            ToyokoBedModifiedPhoto,
            ToyokoTvPhoto,
            ToyokoToiletPhoto,
          ]}
          classNames={{
            root: 'grid-cols-17',
            thumbnails: [
              'col-span-9 row-span-2',
              'col-span-5',
              'col-span-5',
              'col-span-3 col-start-15 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[ToyokoJuicePhoto, ToyokoAlcoholPhoto]}
          classNames={{
            root: 'flex md:w-4/5 lg:w-3/5',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[IejimaPhoto, IejimaFoodPhoto]}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[YukishioPhoto, YukishioIcecreamPhoto]}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[OkashigotenPhoto, OkashigotenTartPhoto, OkashigotenBagPhoto]}
          classNames={{
            root: 'grid-cols-29',
            thumbnails: ['col-span-16', 'col-span-6', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KatsuoPhoto, KatsuoChickenPhoto]}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>
    </>
  );
};

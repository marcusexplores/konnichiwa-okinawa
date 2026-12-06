'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import AwamoriPhoto from '@/public/photos/day-5-awamori.webp';
import AwamoriCraftPhoto from '@/public/photos/day-5-awamori-craft.webp';
import AwamoriEnjoyPhoto from '@/public/photos/day-5-awamori-enjoy.webp';
import BreakfastBaconPhoto from '@/public/photos/day-5-breakfast-bacon.webp';
import BreakfastBreadPhoto from '@/public/photos/day-5-breakfast-bread.webp';
import BreakfastBrewPhoto from '@/public/photos/day-5-breakfast-brew.webp';
import BreakfastCheesePhoto from '@/public/photos/day-5-breakfast-cheese.webp';
import BreakfastCondimentPhoto from '@/public/photos/day-5-breakfast-condiment.webp';
import BreakfastCroissantPhoto from '@/public/photos/day-5-breakfast-croissant.webp';
import BreakfastCurryPhoto from '@/public/photos/day-5-breakfast-curry.webp';
import BreakfastDressingPhoto from '@/public/photos/day-5-breakfast-dressing.webp';
import BreakfastDrinkPhoto from '@/public/photos/day-5-breakfast-drink.webp';
import BreakfastEggPhoto from '@/public/photos/day-5-breakfast-egg.webp';
import BreakfastFood1Photo from '@/public/photos/day-5-breakfast-food-1.webp';
import BreakfastFood2Photo from '@/public/photos/day-5-breakfast-food-2.webp';
import BreakfastFood3Photo from '@/public/photos/day-5-breakfast-food-3.webp';
import BreakfastFood4Photo from '@/public/photos/day-5-breakfast-food-4.webp';
import BreakfastFruitPhoto from '@/public/photos/day-5-breakfast-fruit.webp';
import BreakfastNuchigusuiPhoto from '@/public/photos/day-5-breakfast-nuchigusui.webp';
import BreakfastOverviewPhoto from '@/public/photos/day-5-breakfast-overview.webp';
import BreakfastRicePhoto from '@/public/photos/day-5-breakfast-rice.webp';
import BreakfastSaladPhoto from '@/public/photos/day-5-breakfast-salad.webp';
import BreakfastShumaiPhoto from '@/public/photos/day-5-breakfast-shumai.webp';
import BreakfastSobaPhoto from '@/public/photos/day-5-breakfast-soba.webp';
import BreakfastSoupPhoto from '@/public/photos/day-5-breakfast-soup.webp';
import BreakfastTacoPhoto from '@/public/photos/day-5-breakfast-taco.webp';
import BreakfastToastPhoto from '@/public/photos/day-5-breakfast-toast.webp';
import BreakfastToppingPhoto from '@/public/photos/day-5-breakfast-topping.webp';
import BreakfastVegetablePhoto from '@/public/photos/day-5-breakfast-vegetable.webp';
import BreakfastWedgePhoto from '@/public/photos/day-5-breakfast-wedge.webp';
import DinnerAlcoholPhoto from '@/public/photos/day-5-dinner-alcohol.webp';
import DinnerBeveragePhoto from '@/public/photos/day-5-dinner-beverage.webp';
import DinnerChickenPhoto from '@/public/photos/day-5-dinner-chicken.webp';
import DinnerCookPhoto from '@/public/photos/day-5-dinner-cook.webp';
import DinnerDessert1Photo from '@/public/photos/day-5-dinner-dessert-1.webp';
import DinnerDessert2Photo from '@/public/photos/day-5-dinner-dessert-2.webp';
import DinnerFood1Photo from '@/public/photos/day-5-dinner-food-1.webp';
import DinnerFood2Photo from '@/public/photos/day-5-dinner-food-2.webp';
import DinnerFood3Photo from '@/public/photos/day-5-dinner-food-3.webp';
import DinnerFriedPhoto from '@/public/photos/day-5-dinner-fried.webp';
import DinnerFruitPhoto from '@/public/photos/day-5-dinner-fruit.webp';
import DinnerHotPhoto from '@/public/photos/day-5-dinner-hot.webp';
import DinnerMeatPhoto from '@/public/photos/day-5-dinner-meat.webp';
import DinnerPizzaPhoto from '@/public/photos/day-5-dinner-pizza.webp';
import DinnerRollPhoto from '@/public/photos/day-5-dinner-roll.webp';
import DinnerSaladPhoto from '@/public/photos/day-5-dinner-salad.webp';
import DinnerSashimiPhoto from '@/public/photos/day-5-dinner-sashimi.webp';
import DinnerSidePhoto from '@/public/photos/day-5-dinner-side.webp';
import DinnerSushiPhoto from '@/public/photos/day-5-dinner-sushi.webp';
import DinnerTeaPhoto from '@/public/photos/day-5-dinner-tea.webp';
import GameFoosballPhoto from '@/public/photos/day-5-game-foosball.webp';
import GameTableTennisPhoto from '@/public/photos/day-5-game-pingpong.webp';
import GameRoomPhoto from '@/public/photos/day-5-game-room.webp';
import GymMachinePhoto from '@/public/photos/day-5-gym-machine.webp';
import GymManualPhoto from '@/public/photos/day-5-gym-manual.webp';
import SnorkelEndPhoto from '@/public/photos/day-5-snorkel-end.webp';
import SnorkelStartPhoto from '@/public/photos/day-5-snorkel-start.webp';
import UmusanEntrancePhoto from '@/public/photos/day-5-umusan-entrance.webp';
import UmusanInteriorPhoto from '@/public/photos/day-5-umusan-interior.webp';
import UmusanSobaPhoto from '@/public/photos/day-5-umusan-soba.webp';
import UmusanTrufflePhoto from '@/public/photos/day-5-umusan-truffle.webp';

export const ItineraryDay5 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="05"
          date="20 November 2026"
          title="Title"
          descriptions={['...', '...', '...', '...']}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            BreakfastShumaiPhoto,
            BreakfastEggPhoto,
            BreakfastOverviewPhoto,
            BreakfastRicePhoto,
            BreakfastCroissantPhoto,
            BreakfastNuchigusuiPhoto,
            BreakfastSoupPhoto,
            BreakfastToppingPhoto,
            BreakfastCurryPhoto,
            BreakfastSobaPhoto,
            BreakfastWedgePhoto,
            BreakfastBaconPhoto,
            BreakfastVegetablePhoto,
            BreakfastSaladPhoto,
            BreakfastDressingPhoto,
            BreakfastFruitPhoto,
            BreakfastCheesePhoto,
            BreakfastToastPhoto,
            BreakfastTacoPhoto,
            BreakfastBreadPhoto,
            BreakfastCondimentPhoto,
            BreakfastDrinkPhoto,
            BreakfastBrewPhoto,
            BreakfastFood1Photo,
            BreakfastFood2Photo,
            BreakfastFood3Photo,
            BreakfastFood4Photo,
          ]}
          maxVisible={4}
          classNames={{
            root: 'grid-cols-8 md:w-6/7',
            thumbnails: [
              'col-span-3',
              'col-span-3',
              'col-span-3 row-start-2',
              'col-span-3 row-start-2',
              'col-span-2 row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SnorkelStartPhoto, SnorkelEndPhoto]}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: ['col-span-4', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            UmusanEntrancePhoto,
            UmusanInteriorPhoto,
            UmusanTrufflePhoto,
            UmusanSobaPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[GameRoomPhoto, GameTableTennisPhoto, GameFoosballPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[AwamoriPhoto, AwamoriEnjoyPhoto, AwamoriCraftPhoto]}
          classNames={{
            root: 'grid-cols-14',
            thumbnails: ['col-span-8', 'col-span-3', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[GymMachinePhoto, GymManualPhoto]}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            DinnerCookPhoto,
            DinnerMeatPhoto,
            DinnerRollPhoto,
            DinnerChickenPhoto,
            DinnerHotPhoto,
            DinnerFriedPhoto,
            DinnerPizzaPhoto,
            DinnerSashimiPhoto,
            DinnerSushiPhoto,
            DinnerSaladPhoto,
            DinnerSidePhoto,
            DinnerFruitPhoto,
            DinnerDessert1Photo,
            DinnerDessert2Photo,
            DinnerAlcoholPhoto,
            DinnerBeveragePhoto,
            DinnerTeaPhoto,
            DinnerFood1Photo,
            DinnerFood2Photo,
            DinnerFood3Photo,
          ]}
          maxVisible={2}
          classNames={{
            root: 'flex',
          }}
        />
      </PageSection>
    </div>
  );
};

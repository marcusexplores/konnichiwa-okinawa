'use client';

import { ExternalLinkButton } from '@/src/common/components/button';
import { PageSection } from '@/src/common/components/layout';
import { MediaGrid } from '@/src/common/components/media';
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
    <>
      <PageSection>
        Starting our first full morning in Okinawa properly, we headed down for
        the buffet breakfast at{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/okinawa/A4703/A470303/47019546/"
          variant="food"
        >
          Dining Room SENSES
        </ExternalLinkButton>{' '}
        . The spread had a solid mix of choices, including their signature
        croissant. Whenever a fresh tray came out of the oven, the staff would
        call out an announcement across the dining room. Being right at the back
        of the queue meant we missed out on the first batch, which left us a
        little bummed out, until they restocked another tray fairly quickly with
        nobody lining up. Crisp and buttery, it was quite nice and worth the
        short wait. Just like the night before, we charged the meal straight to
        our room and walked out feeling rich, fully knowing we were going to cry
        when checkout day arrived.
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
            root: 'grid-cols-8',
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
        After digesting breakfast, we headed down to the beach counter when it
        was time for our water sports and asked for the Marine Set. Strong winds
        were still blowing that morning, so the staff explained that our boat
        snorkel would have to be switched to a beach snorkel instead. We agreed
        to the change and asked whether the package price would be lowered.
        After running the numbers, they confirmed the rate stayed the same since
        the bundled set was already cheaper than paying for each activity
        individually. Having come all the way here, skipping it would leave us
        with nothing else to do anyway, so we went right ahead with it.
        <br />
        <br />
        Before calling the instructor over, the staff told us to get changed
        first. We headed into the locker and changing room right beside the
        counter, only to pause halfway and second-guess whether we had
        understood the instructions properly. Surely she meant changing into our
        swimming attire, yet we wondered if stripping down would leave us
        freezing out in the open without a wetsuit, and whether the pants we
        already had on were fine to wear. Rather than risk showing up
        underdressed or awkward, we put everything back on and walked right back
        to the counter to double-check. As it turned out, our pants were
        completely fine and we were supposed to keep our clothes on until it was
        time to slip into a wetsuit later.
        <br />
        <br />
        Once everything was sorted out, we waited by the counter while the staff
        called over our instructor. Before long, a dashing young man named Shoji
        walked up to greet us. Just as we were about to head off with him, we
        noticed they offered underwater camera rentals and asked about getting
        one. Shoji gently talked us out of it, explaining that the water was too
        murky that day and the photos probably would not turn out nicely.
        Appreciating his honesty, we took his advice and followed him over to
        get fitted for our wetsuits.
        <br />
        <br />
        Walking a short distance over to the gear store, Shoji showed us how to
        properly put on a wetsuit since it was our first time wearing one. He
        also checked our shoe sizes to estimate the right flippers and asked for
        our spectacle degrees so he could match us with prescription snorkel
        masks. Surprisingly, everything fit us right on the first try. Once the
        fitting was done, he told us to bring the gear back to the changing room
        to get dressed. That immediately sparked a new worry, since the changing
        room door required our room keycard to unlock and locking it inside
        would trap us out later. Fortunately, Shoji let us know we could simply
        leave our keycard with the beach counter staff for safekeeping.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SnorkelStartPhoto, SnorkelEndPhoto]}
          classNames={{
            root: 'grid-cols-11 md:w-9/11 lg:w-8/11',
            thumbnails: ['col-span-4', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        With our keycard safely held at the counter and our wetsuits zipped up,
        we headed over to the shoreline with Shoji. Wetsuit rental came included
        in the Marine Set package, so there were no extra fees to worry about.
        Nobody else had signed up for water sports that morning either, meaning
        we had a private instructor all to ourselves. Before stepping into the
        sea, Shoji showed us how to coat the inside of our masks with
        anti-fogging solution and give them a quick rinse in seawater without
        wiping or touching the lenses afterward. Once our flippers were on, we
        waded in and were relieved to find that the thick, windproof material
        kept us surprisingly warm even after getting completely soaked.
        <br />
        <br />
        Adjusting to the snorkel mask felt awkward at first since it pinched our
        noses shut and forced us to breathe solely through the mouthpiece,
        though we got the hang of it after a few minutes. Waddling slowly into
        deeper water near the shoreline, we followed Shoji toward a bridge and
        swam underneath it, which marked the furthest boundary allowed given the
        choppy weather. Throughout the swim, he pointed out where to look and
        named the marine life around us, including larger reef fish, a local
        Okinawan variety called ojisan, and clownfish hiding in the coral that
        he affectionately called Nemo. As our session neared its end, we drifted
        closer to shore where Shoji handed us pieces of bread to scatter,
        immediately drawing a lively swarm of fish right up to us. He even
        scooped up a sea cucumber and passed it around for us to hold, right up
        until it started oozing orange liquid and we hurriedly let it go. Once
        the last of the bread ran out, we finally headed back onto the sand.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            UmusanEntrancePhoto,
            UmusanInteriorPhoto,
            UmusanTrufflePhoto,
            UmusanSobaPhoto,
          ]}
          classNames={{
            root: 'grid-cols-2 md:grid-cols-5',
            thumbnails: [
              'col-span-1 md:col-span-2 md:row-span-2',
              'col-span-1 md:col-span-2 md:row-span-2',
              'row-start-2 md:col-start-5 md:row-start-auto',
              'row-start-2 md:col-start-5',
            ],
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
    </>
  );
};

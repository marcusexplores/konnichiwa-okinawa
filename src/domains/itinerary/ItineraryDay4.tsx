'use client';

import { ExternalLinkButton } from '@/src/common/components/button';
import { PageSection } from '@/src/common/components/layout';
import { MediaGrid } from '@/src/common/components/media';
import BalconyPosePhoto from '@/public/photos/day-4-balcony-pose.webp';
import BalconyPoseDarkPhoto from '@/public/photos/day-4-balcony-pose-dark.webp';
import BalconyViewPhoto from '@/public/photos/day-4-balcony-view.webp';
import CanelePhoto from '@/public/photos/day-4-canele.webp';
import CaneleStorePhoto from '@/public/photos/day-4-canele-store.webp';
import ChinumanPhoto from '@/public/photos/day-4-chinuman.webp';
import FoodDirectoryPhoto from '@/public/photos/day-4-food-directory.webp';
import FoodMapPhoto from '@/public/photos/day-4-food-map.webp';
import JetstarPhoto from '@/public/photos/day-4-jetstar.webp';
import JetstarFoodPhoto from '@/public/photos/day-4-jetstar-food.webp';
import JetstarMenuAlacartePhoto from '@/public/photos/day-4-jetstar-menu-alacarte.webp';
import JetstarMenuSetPhoto from '@/public/photos/day-4-jetstar-menu-set.webp';
import LimosinePhoto from '@/public/photos/day-4-limosine.webp';
import NahaAiGuidePhoto from '@/public/photos/day-4-naha-ai-guide.webp';
import NahaAirportPhoto from '@/public/photos/day-4-naha-airport.webp';
import NahaAirportFlowerPhoto from '@/public/photos/day-4-naha-airport-flower.webp';
import NahaBakeryPhoto from '@/public/photos/day-4-naha-bakery.webp';
import NahaConbiniPhoto from '@/public/photos/day-4-naha-conbini.webp';
import NahaMensorePhoto from '@/public/photos/day-4-naha-mensore.webp';
import NahaFishTankPhoto from '@/public/photos/day-4-naha-tank.webp';
import OsakaSukiyaPhoto from '@/public/photos/day-4-osaka-sukiya.webp';
import OsakaTransitPhoto from '@/public/photos/day-4-osaka-transit.webp';
import HotelRoomBalconyPhoto from '@/public/photos/day-4-room-balcony.webp';
import HotelRoomBedPhoto from '@/public/photos/day-4-room-bed.webp';
import HotelRoomEntrancePhoto from '@/public/photos/day-4-room-entrance.webp';
import HotelRoomMirrorPhoto from '@/public/photos/day-4-room-mirror.webp';
import HotelRoomPathHangerPhoto from '@/public/photos/day-4-room-path-hanger.webp';
import HotelRoomShowerPhoto from '@/public/photos/day-4-room-shower.webp';
import HotelRoomToiletPhoto from '@/public/photos/day-4-room-toilet.webp';
import HotelRoomTvPhoto from '@/public/photos/day-4-room-tv.webp';
import SensesPorkPhoto from '@/public/photos/day-4-senses-pork.webp';
import SensesSalmonPhoto from '@/public/photos/day-4-senses-salmon.webp';
import SheratonPhoto from '@/public/photos/day-4-sheraton.webp';
import SheratonBackPhoto from '@/public/photos/day-4-sheraton-back.webp';
import SheratonDrinkPhoto from '@/public/photos/day-4-sheraton-drink.webp';
import SheratonEntrancePhoto from '@/public/photos/day-4-sheraton-entrance.webp';
import SheratonNightPhoto from '@/public/photos/day-4-sheraton-night.webp';
import StrollAnchorPhoto from '@/public/photos/day-4-stroll-anchor.webp';
import StrollChapelPhoto from '@/public/photos/day-4-stroll-chapel.webp';
import StrollGamePhoto from '@/public/photos/day-4-stroll-game.webp';
import StrollSeaPhoto from '@/public/photos/day-4-stroll-sea.webp';
import StrollSheratonPhoto from '@/public/photos/day-4-stroll-sheraton.webp';
import TanukiPhoto from '@/public/photos/day-4-tanuki.webp';
import TanukiSobaPhoto from '@/public/photos/day-4-tanuki-soba.webp';
import TanukiUdonPhoto from '@/public/photos/day-4-tanuki-udon.webp';

export interface MarineSetItem {
  id: string;
  title: string;
  subtitleLine1: string;
  subtitleLine2: string;
  priceRegular: string;
  pricePeak: string;
  ageRequirement: string;
  menuA: string[];
  menuB: string[];
}

export const ItineraryDay4 = () => {
  return (
    <>
      <PageSection>
        Dragging ourselves out of bed at 4.30am was rough, though the excitement
        of heading to Okinawa kept us moving. Since the checkout email only told
        us to leave the apartment key back in its original spot, we decided to
        snap a quick photo and send a WhatsApp message to the host as proof that
        we had returned it properly. Covering our bases like that gave us some
        peace of mind before wheeling our luggage out into what we expected to
        be completely empty streets. Funny thing was, as we neared Namba
        station, we spotted another group of tourists doing the exact same
        early-morning migration. From there, we hopped onto the Nankai Airport
        Express and made our way to Kansai International Airport Terminal 1.
        <br />
        <br />
        Arriving at Terminal 1 left us with plenty of buffer time. Since this
        was our first Japanese domestic flight, we were not sure what to expect.
        Even though domestic departures have fewer procedures than international
        ones, going early felt better than risking being late. Check-in had not
        opened yet, so we walked around looking for food and saw that only
        McDonald&apos;s and Sukiya were open. Worried that the transit area
        might not have much to eat later, we settled into Sukiya for a decent
        warm breakfast to kickstart the day.
      </PageSection>
      <PageSection>
        <MediaGrid
          items={[OsakaSukiyaPhoto]}
          classNames={{
            root: 'sm:w-9/11 md:w-8/11 lg:w-7/11 xl:w-6/11',
          }}
        />
      </PageSection>

      <PageSection>
        Once check-in finally opened, we dropped off our luggage and cleared
        security into the transit area. Irony struck right away when we walked
        past way more food spots that had just opened for the morning. Being
        completely full from Sukiya meant we could not eat anything else, which
        was honestly a bit sad since the options inside looked much better.
        While walking around to see if there were any duty-free shops, we
        spotted a souvenir store instead. Since we had not bought many souvenirs
        in Osaka, we browsed inside and picked up a few unique items while
        waiting to board. Because the shop sits inside the domestic departures
        concourse and does not offer tax refunds, we held back and kept our
        purchases small.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[OsakaTransitPhoto]}
          classNames={{ root: 'lg:w-7/8 xl:w-3/4' }}
        />
      </PageSection>

      <PageSection>
        Packing those new snacks and souvenirs into our existing carry-on bags
        proved impossible, so we ended up unfolding a spare duffel bag to fit
        everything. After making our way over to the Jetstar boarding gate, an
        announcement came over the speakers reminding passengers to attach cabin
        tags to all hand-carry items. With a strict 7kg total allowance per
        person, we had to bring all our bags forward to the counter to get them
        weighed and tagged before boarding. It was our first time flying with an
        airline that enforced cabin baggage weight limits quite that strictly.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[JetstarPhoto]}
          classNames={{ root: 'lg:w-7/8 xl:w-3/4' }}
        />
      </PageSection>

      <PageSection>
        Boarding the plane brought a pleasant surprise since the Jetstar seats
        had plenty of cushion and felt way more comfortable than Peach.
        Interestingly, the flight was packed with families and young kids. A
        child sitting right behind us kept accidentally kicking the back of our
        chair throughout the trip, which honestly felt like getting a free
        massage in the air.
        <br />
        <br />
        Mid-flight, a cabin crew member came over and surprised us by saying we
        each had a ¥500 inflight voucher. Our immediate reaction was wondering
        why Jetstar was being so generous with a free meal. Nonetheless, we
        happily started browsing the menu. Because we did not read the fine
        print properly, we assumed we had to pick items from the a la carte list
        to add up to ¥500. When we tried ordering, she gently pointed us to the
        Snack Combo section instead. We ended up redeeming our vouchers for a
        baumkuchen, an apple pie, hot green tea, and onion consomme. None of us
        realized this perk came with our tickets when we booked, and we honestly
        could not believe how good a deal it was until we checked our itinerary
        after the trip and saw it listed right there.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            JetstarMenuSetPhoto,
            JetstarMenuAlacartePhoto,
            JetstarFoodPhoto,
          ]}
          classNames={{
            root: 'grid-cols-13',
            thumbnails: ['col-span-3', 'col-span-3', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        Mensore! Touching down at Naha Airport, we stepped off the plane onto a
        waiting shuttle bus bound for the main terminal. After claiming our
        luggage and walking out into the main hall, we took a quick look around
        since it was our first time here. Right away, we were impressed by a
        large fish tank on display, which felt so fitting for a region
        surrounded by the sea.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaMensorePhoto, NahaFishTankPhoto]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-5',
            thumbnails: ['col-span-3', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        Scanning the area for signs, we spotted an Airport Limousine Bus counter
        nearby and walked over to ask the staff for help. The attendant handed
        us luggage tags to attach to the bags going into the under-bus storage
        compartment before pointing us in the direction of the boarding point
        outside.
        <br />
        <br />
        Turning around from the bus counter, we noticed a visitor information
        desk and decided to ask how to get to Junglia from Naha. Since a couple
        was ahead of us in line, we killed time playing around with an AI search
        tool, though it could not seem to pull up the exact details we needed.
        When it was finally our turn, the staff member spoke fluent English and
        was super helpful. She started breaking down the bus timetable and began
        translating the Japanese text into English until we gently waved and let
        her know we could read Japanese just fine. With that out of the way, she
        went straight into explaining the routes and timings clearly.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaAiGuidePhoto]}
          classNames={{ root: 'w-1/2 md:w-2/5 lg:w-1/3' }}
        />
      </PageSection>

      <PageSection>
        With our bus route sorted, two things were at the top of our minds,
        finding lunch and scouting out where to do tax refunds later. Nearby, we
        passed a table laid out with food outside{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/okinawa/A4701/A470103/47014536/"
          variant="food"
        >
          Sharon convenience store
        </ExternalLinkButton>
        . As tempting as it was to grab something right away, we decided to KIV
        it first and check what other options were around. Not far from there,
        we spotted{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/okinawa/A4701/A470103/47002554/"
          variant="food"
        >
          Royal Bakery
        </ExternalLinkButton>{' '}
        selling curry buns. Since we had not eaten a single curry bun since
        touching down in Japan and the poster looked way too good, we bought one
        to munch on while continuing our hunt for a proper meal.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaConbiniPhoto, NahaBakeryPhoto]}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: ['col-span-1', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        Walking around to explore more of the terminal, we passed yet another AI
        avatar kiosk set up for general inquiries. Curious, we decided to try
        our luck and asked where the tax-refund counters were located. To our
        surprise, the avatar replied that there were none at the airport. None
        of us bought that for a second since it was definitely wrong. Honestly,
        we could not believe our very first question had already caught it
        hallucinating, so we just laughed it off and continued wandering around.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[{ type: 'video', src: 'day-4-ai-avatar.mp4' }]}
          classNames={{
            root: 'lg:w-7/8 xl:w-3/4',
          }}
        />
      </PageSection>

      <PageSection>
        Continuing our stroll through the terminal, we stopped to snap a few
        iconic photos around the airport. Along the way, we passed plenty of
        souvenir shops packed with local snacks and treats that all looked very
        tempting. Since getting a proper lunch was still our main priority, we
        held off on shopping and headed up to the higher levels to see what
        restaurants were open.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NahaAirportFlowerPhoto, NahaAirportPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        Heading up to the dining floor, we originally wanted to try the sushi
        restaurant, but the queue was way too long for us to wait. We settled
        for{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/okinawa/A4701/A470103/47005439/"
          variant="food"
        >
          Mendokoro Tanuki
        </ExternalLinkButton>{' '}
        next door instead and ordered Tenzaru Soba along with Okinawa Soba. When
        our bowls arrived, a small bottle with a chili pepper illustration on
        the label and clear liquid inside caught our curiosity. Not being a
        paste or a thick sauce, we had no idea how to use this bottle of
        koregusu at first. Testing a tiny dip gave off a sharp smell of alcohol,
        and just a few drops added a surprisingly strong kick to the broth.
        Overall, both dishes tasted great, and that unique condiment definitely
        made the meal memorable.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[TanukiPhoto, TanukiSobaPhoto, TanukiUdonPhoto]}
          classNames={{
            root: 'grid-cols-2 md:grid-cols-14',
            thumbnails: [
              'row-span-2 md:col-span-3 md:row-span-1',
              'md:col-span-6',
              'md:col-span-5',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Finishing lunch left us with a bit of spare time to browse the snack
        souvenir shops, though not nearly enough to shop properly before our
        bus. Instead of rushing to buy anything on the spot, we came up with a
        quick strategy to snap photos of the snacks and their price tags. That
        way, we could compare prices when we went shopping at Kokusai-dori later
        in the trip and buy them there if they were cheaper, or just return to
        the airport to buy them on our last day.
        <br />
        <br />
        Just as we were about to leave the shopping area, we spotted{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/okinawa/A4701/A470103/47024104/"
          variant="food"
        >
          Houkiboshi
        </ExternalLinkButton>{' '}
        selling canelés. Since we missed out on trying canelés back in Osaka,
        this felt like the perfect comeback opportunity we could not pass up. We
        picked up a box of ten in coffee, green tea, strawberry, roasted
        marshmallow, awamori, and dragon fruit flavors. Instead of eating them
        on the spot, we decided to save the whole box to enjoy back at the
        hotel.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[CaneleStorePhoto, CanelePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        Passing by another information counter on our way out, we noticed there
        was no queue and stopped to ask where the tax-refund counters were
        located. Once the staff member pointed us toward the level 3
        self-service kiosks, we thanked him and immediately headed off toward
        the bus boarding bay to get to our hotel. We were not actually planning
        to process any tax refunds that day, and we only asked ahead of time so
        we would not have to panic and hunt for them on our final day. Funny
        enough, he must have thought we completely misunderstood his directions
        because he stood right up from his desk as if trying to flag us down for
        walking the wrong way.
        <br />
        <br />
        Reaching the boarding point at bus stop 1 with our luggage, we met a
        ground staff member who was managing the queue. Since we had reserved
        our seats on Klook before the trip, she checked to make sure our names
        were on her passenger list before directing us to line up for the right
        bus. When the Airport Limousine Bus pulled in, we handed our big bags
        over to the driver to load into the bottom compartment and hopped on to
        grab whatever seats we wanted since it was free seating.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[LimosinePhoto]}
          classNames={{ root: 'lg:w-7/8 xl:w-3/4' }}
        />
      </PageSection>

      <PageSection>
        Since the limousine bus was not a direct shuttle, it made a few stops to
        drop off other passengers before finally reaching{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/U5hVJuCzyz2oRsAYA"
          variant="location"
        >
          Sheraton Okinawa Sunmarina Resort
        </ExternalLinkButton>
        . The staff welcomed us warmly and even handed us drinks while we queued
        at the reception desk. Everything went smoothly since the front desk
        team spoke decent English and kept things friendly. During check-in, the
        staff offered us a public bath pass at ¥2,000 per person covering our
        entire stay regardless of the number of nights, and we let them know we
        would decide later. They also encouraged us to sign up for a free
        Marriott Bonvoy membership so we could enjoy 10% off dining expenses at
        the resort, which we happily agreed to on the spot. By the time we
        wrapped up at reception, our luggage had already been sent up to our
        room.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SheratonPhoto,
            SheratonEntrancePhoto,
            SheratonDrinkPhoto,
            SheratonBackPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: ['col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        Stepping inside our room, we took advantage of the break before our
        evening activity to rest and settle in. Even though we did not book a
        full ocean-view room, our balcony still looked out over the resort
        grounds with a clear stretch of the beach and sea in the distance. The
        space felt super roomy and comfortable, and staying at a proper resort
        definitely looked and felt like a big upgrade.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HotelRoomEntrancePhoto,
            HotelRoomBalconyPhoto,
            HotelRoomTvPhoto,
            HotelRoomBedPhoto,
            HotelRoomPathHangerPhoto,
            HotelRoomShowerPhoto,
            HotelRoomMirrorPhoto,
            HotelRoomToiletPhoto,
          ]}
          classNames={{
            root: 'grid-cols-16',
            thumbnails: [
              'col-span-4 row-span-2',
              'col-span-4',
              'col-span-4',
              'col-span-4',
              'col-span-3',
              'col-span-3',
              'col-span-3',
              'col-span-3',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        While resting in the room, we finally cracked open the box of canelés we
        had been saving since the airport. Each bite was crisp on the outside
        and soft inside. Between pieces, we stepped out onto the balcony with a
        drink to soak in the afternoon breeze and admire the turquoise water
        stretching past the sandy beach. Sitting back in the chair with that
        view right in front of us felt like the proper start to our Okinawa
        vacation.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[BalconyViewPhoto, BalconyPosePhoto, BalconyPoseDarkPhoto]}
          classNames={{
            root: 'grid-cols-14',
            thumbnails: ['col-span-8', 'col-span-3', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        Excited for our first resort activity, we headed straight down to the
        beach counter only to be told that our reserved sunset cruise had been
        cancelled due to strong winds. The staff mentioned they had sent an
        email notification earlier, which we quickly checked and confirmed on
        our phones. Thankfully, we had selected the pay-later option when
        booking, so nothing was charged to our card. Feeling a little bummed, we
        asked if we could try again the next evening, and while they said it was
        possible, their hesitant body language made it clear that the forecast
        might not be on our side either.
        <br />
        <br />
        Before leaving the beach counter, we also asked about the Marine Set
        package we had spotted in an online{' '}
        <ExternalLinkButton href="https://sheraton-okinawa.co.jp/en/activity/">
          brochure
        </ExternalLinkButton>
        . Priced at ¥13,200 per hotel guest, the Marine Set is structured to
        include one choice from Menu A, along with one ride each from Menu B.
        <br />
        <br />
        <div className="mx-auto w-full max-w-2xl border border-[#4a4238] bg-[#f7f2e7] px-4 py-3 text-xs leading-snug text-[#3d3730] sm:px-5 sm:py-4 sm:text-sm md:text-base lg:text-lg">
          <div className="flex flex-col gap-1.5">
            <div>
              <span className="font-semibold">A Menu</span>
              <span className="mx-1.5 text-[#7a7063]">|</span>
              <span>
                Boat Snorkel Tour • Wake Board Lesson • Parasol &amp; Beach
                Chair
              </span>
            </div>
            <div>
              <span className="font-semibold">B Menu</span>
              <span className="mx-1.5 text-[#7a7063]">|</span>
              <span>Jet Ski Ride • Rocket boat • Marble Ride</span>
            </div>
          </div>
          <p className="mt-2.5 text-[10px] text-[#7a7063] sm:text-xs md:text-sm">
            * Select 1 item from A menu and. One time each of the B menu
          </p>
        </div>
        <br />
        Because that bundle did not show up on the main reservation{' '}
        <ExternalLinkButton href="https://sheraton-okinawa-en.book.ntmg.com/">
          website
        </ExternalLinkButton>
        , we were unsure how to book it ahead of time. To play it safe before
        the trip, we reserved the boat snorkel tour separately using the
        pay-later option. Thankfully, the staff reassured us that we could
        simply return to the counter the next day and let them know we wanted to
        upgrade to the Marine Set, and they would handle the rest for us.
        <br />
        <br />
        Left with no other activities on the schedule, we decided to take this
        chance to stroll around the beach area and explore the resort grounds.
        Even without getting out on the water, wandering along the shoreline and
        taking in the surrounding coastal landscape made for a relaxing way to
        wind down our first afternoon in Okinawa.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            StrollSeaPhoto,
            StrollSheratonPhoto,
            StrollGamePhoto,
            StrollChapelPhoto,
            StrollAnchorPhoto,
          ]}
          classNames={{
            root: 'grid-cols-29',
            thumbnails: [
              'col-span-11',
              'col-span-11',
              'col-span-11 row-start-2',
              'col-span-11 row-start-2',
              'col-span-7 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        On our way back up to the room to rest before dinner, we made a quick
        stop at the hotel reception desk. We let the staff know that we wanted
        to add the public bath pass to our stay, and also asked for suggestions
        on nearby dinner spots. One of their recommendations was Deigo Bettei,
        which they pointed out for its food options and free shuttle service.
        After thanking them for the tip, we grabbed a local area map to bring
        back to the room and think over our options.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[FoodDirectoryPhoto, FoodMapPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        Feeling well rested, we checked our original itinerary and decided to
        stick to our plan of trying{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/okinawa/A4703/A470303/47027306/"
          variant="food"
        >
          Chinuman Manzatei
        </ExternalLinkButton>{' '}
        for dinner. We had tried making a reservation before the trip, though
        none of the time slots showed up as available. Since the restaurant was
        located just outside the hotel nearby, we walked over to try our luck in
        person, only to find out that it was closed during this period. No
        wonder there had been no slots open.
      </PageSection>

      <PageSection>
        <MediaGrid items={[ChinumanPhoto]} classNames={{ root: 'w-5/11' }} />
      </PageSection>

      <PageSection>
        Seeing that it was closed, we walked around the immediate neighborhood
        looking for somewhere else to eat. Since it was already getting dark
        outside and we did not want to venture too far, we checked a few nearby
        spots, only to find them either closed or way too pricey. We ended up
        heading back into the hotel and settling into{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/okinawa/A4703/A470303/47019546/"
          variant="food"
        >
          Dining Room SENSES
        </ExternalLinkButton>{' '}
        for dinner instead. Without a buffet option that night and a la carte
        dishes easily hitting around ¥3,000 each, we kept our order pretty
        modest. We assumed we would have to pay on the spot, but the staff
        offered the option to charge the bill to our room and settle it at
        checkout, which was something we do not usually do, so we gladly went
        ahead with that.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SensesSalmonPhoto, SensesPorkPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        After dinner, we headed back up to our room and slowly changed into the
        hotel loungewear before crossing over to the building next door for the
        public bath on level 2. Inside, the facility was well laid out with
        lockers, a drying area, partitioned washing stations, a sauna, and the
        main bath. After rinsing off, we soaked in the hot water, stretched out
        in the built-in jacuzzi jets that felt just like a massage, and spent a
        bit of time in the sauna before heading back feeling completely clean
        and refreshed.
        <br />
        <br />
        Back in our room, while clearing our dailies for{' '}
        <ExternalLinkButton
          href="https://wutheringwaves.kurogames.com/en/main"
          variant="game"
        >
          Wuthering Waves
        </ExternalLinkButton>{' '}
        and{' '}
        <ExternalLinkButton href="https://pgr.kurogame.net/">
          Punishing Gray Raven
        </ExternalLinkButton>
        , we suddenly heard a steady thumping against our window. Thinking it
        might be a ghost or just the strong coastal wind, we slid open the
        balcony door to take a look outside. Music drifted up from below, and
        looking out toward the opposite building, we spotted a live traditional
        drum performance happening in front of a crowd. No wonder we had seen
        big groups of students heading that way earlier. At first, we thought
        they were all going to the public bath, so seeing a whole performance
        put on for them made total sense.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SheratonNightPhoto,
            { type: 'video', src: 'day-4-sheraton-performance.mp4' },
          ]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        Calling it a night shortly after catching a glimpse of the show, we felt
        ready for bed after such an early start to the morning. Even with a
        couple of unexpected detours along the way, finally settling into
        Okinawa gave us plenty to look forward to over the next few days.
      </PageSection>
    </>
  );
};

'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { Tipbox } from '@/src/common/components/tipbox';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import DeparturePhoto from '@/public/photos/day-0-departure.webp';
import PlanePhoto from '@/public/photos/day-0-plane.webp';
import SatsBreadPhoto from '@/public/photos/day-0-sats-bread.webp';
import SatsCakesPhoto from '@/public/photos/day-0-sats-cakes.webp';
import SatsCerealPhoto from '@/public/photos/day-0-sats-cereal.webp';
import SatsCongeePhoto from '@/public/photos/day-0-sats-congee.webp';
import SatsDrinksPhoto from '@/public/photos/day-0-sats-drink.webp';
import SatsEntrancePhoto from '@/public/photos/day-0-sats-entrance.webp';
import SatsFishPhoto from '@/public/photos/day-0-sats-fish.webp';
import SatsFridgePhoto from '@/public/photos/day-0-sats-fridge.webp';
import SatsLaksaBoyPhoto from '@/public/photos/day-0-sats-laksa-boy.webp';
import SatsLaksaPhoto from '@/public/photos/day-0-sats-laksa-done.webp';
import SatsLaksaRawPhoto from '@/public/photos/day-0-sats-laksa-raw.webp';
import SatsLaksaSoupPhoto from '@/public/photos/day-0-sats-laksa-soup.webp';
import SatsLoungePhoto from '@/public/photos/day-0-sats-lounge.webp';
import SatsMeeSiamPhoto from '@/public/photos/day-0-sats-meesiam.webp';
import SatsOverviewPhoto from '@/public/photos/day-0-sats-overview.webp';
import SatsRicePhoto from '@/public/photos/day-0-sats-rice.webp';
import SatsSaladPhoto from '@/public/photos/day-0-sats-salad.webp';
import SatsShowerPhoto from '@/public/photos/day-0-sats-shower.webp';
import SatsToiletPhoto from '@/public/photos/day-0-sats-toilet.webp';
import SatsToppingPhoto from '@/public/photos/day-0-sats-topping.webp';

export const ItineraryDay0 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="0"
          date="15 November 2026"
          title="And So It Begins..."
          descriptions={[
            'シンガポールの街を背に',
            '高鳴る胸は雲を抜け',
            '日本の空が出迎えて',
            '未知の冒険いま始まる',
          ]}
        />
      </PageSection>

      <PageSection>
        Out of office mode officially activated! After months of looking forward
        to an autumn escape, the countdown was finally over and we were ready to
        trade Singapore&apos;s humidity for Okinawa&apos;s crisp November
        breeze. Arriving at Changi Airport Terminal 2 well ahead of schedule
        gave us plenty of time to breeze through check-in and make our way to
        the lounge.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[DeparturePhoto]}
          classNames={{ root: 'md:w-4/5 lg:w-7/10' }}
        />
      </PageSection>

      <PageSection>
        Having already visited a few lounges across Changi in the past, we did a
        quick check beforehand to see what was accessible near Terminal 2 and
        decided to give the SATS Premier Lounge over at Terminal 3 a try
        instead, especially after seeing plenty of good reviews about it online.
        After hopping on the Skytrain through the transit area and making quite
        a long walk all the way to the end of the terminal, we finally arrived.
        Stepping inside, we were greeted by an impressive spread of free-flow
        options that catered to every craving, from hearty hot dishes to a crisp
        selection of salads, cold cuts, fresh fruits, and cereals.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SatsEntrancePhoto,
            SatsOverviewPhoto,
            SatsToppingPhoto,
            SatsSaladPhoto,
            SatsCerealPhoto,
            SatsCakesPhoto,
            SatsBreadPhoto,
            SatsFridgePhoto,
            SatsDrinksPhoto,
            SatsCongeePhoto,
            SatsMeeSiamPhoto,
            SatsRicePhoto,
            SatsFishPhoto,
          ]}
          maxVisible={4}
          classNames={{
            root: 'grid-cols-6',
            thumbnails: [
              'col-span-3',
              'col-span-3',
              'col-span-2',
              'col-span-2',
              'col-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <div className="flex flex-col gap-y-4">
          <div className="mt-4">
            <Tipbox>
              Enjoy complimentary access to the SATS Premier Lounge through
              Priority Pass, a handy perk that comes with holding the DBS
              Altitude Card.
            </Tipbox>
          </div>
        </div>
      </PageSection>

      <PageSection>
        One interesting touch we noticed was that they even offered a self-cook
        DIY Signature Laksa station, so of course we had to give it a try. Being
        able to blanch our own noodles, load up on toppings, and ladle that
        rich, fragrant coconut broth made for a fun pre-flight activity, while
        giving us one last comforting taste of Singapore before flying off to
        Japan.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            SatsLaksaBoyPhoto,
            SatsLaksaSoupPhoto,
            SatsLaksaRawPhoto,
            SatsLaksaPhoto,
          ]}
          classNames={{
            root: 'grid-cols-12',
            thumbnails: [
              'col-span-3 row-span-2',
              'col-span-5',
              'col-span-5',
              'col-span-4 col-start-9 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        After fueling up, we took a quick walk around the rest of the lounge to
        see what other amenities they had before heading off. Aside from the
        spacious main seating area, we also spotted clean, private shower
        facilities available for guests looking to freshen up before a long
        flight.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SatsLoungePhoto, SatsShowerPhoto, SatsToiletPhoto]}
          classNames={{
            root: 'grid-cols-9',
            thumbnails: ['col-span-5', 'col-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        We left the lounge after that, took the Skytrain back to Terminal 2, and
        made our way to the boarding gate. Looking out at our aircraft parked
        under the night lights, we settled in for the wait, full of anticipation
        for the flight ahead to Okinawa.
      </PageSection>

      <PageSection>
        <MediaGrid items={[PlanePhoto]} classNames={{ root: 'lg:w-3/4' }} />
      </PageSection>
    </div>
  );
};

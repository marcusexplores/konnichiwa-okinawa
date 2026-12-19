'use client';

import { MediaGrid } from '@/src/common/components/media';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import AirportPhoto from '@/public/photos/day-1-airport.webp';
import AirportShuttlePhoto from '@/public/photos/day-1-airport-shuttle.webp';
import AnimateGachaponPhoto from '@/public/photos/day-1-animate-gachapon.webp';
import WuwaGachaponAemeathPhoto from '@/public/photos/day-1-animate-wuwa-aemeath.webp';
import WuwaGachaponChisaPhoto from '@/public/photos/day-1-animate-wuwa-chisa.webp';
import WuwaGachaponHiyukiPhoto from '@/public/photos/day-1-animate-wuwa-hiyuki.webp';
import AvancerStallPhoto from '@/public/photos/day-1-avancer.webp';
import AvancerKatsuPhoto from '@/public/photos/day-1-avancer-katsu.webp';
import BlueBoxPhoto from '@/public/photos/day-1-bluebox.webp';
import StMarcCafePhoto from '@/public/photos/day-1-cafe.webp';
import GodivaPhoto from '@/public/photos/day-1-cafe-godiva.webp';
import DaifukuPhoto from '@/public/photos/day-1-daifuku.webp';
import DenDenTownPhoto from '@/public/photos/day-1-denden.webp';
import EbisuBashiSujiPhoto from '@/public/photos/day-1-ebisu.webp';
import FruitSandwichPhoto from '@/public/photos/day-1-fruit-sandwich.webp';
import HotelPhoto from '@/public/photos/day-1-hotel.webp';
import HotelBedPhoto from '@/public/photos/day-1-hotel-bed.webp';
import HotelCabinetPhoto from '@/public/photos/day-1-hotel-cabinet.webp';
import HotelDoorPhoto from '@/public/photos/day-1-hotel-door.webp';
import HotelShowerPhoto from '@/public/photos/day-1-hotel-shower.webp';
import HotelSinkPhoto from '@/public/photos/day-1-hotel-sink.webp';
import HotelToiletPhoto from '@/public/photos/day-1-hotel-toilet.webp';
import IzumoDoorPhoto from '@/public/photos/day-1-izumo-door.webp';
import IzumoDrinkPhoto from '@/public/photos/day-1-izumo-drink.webp';
import IzumoDrumPhoto from '@/public/photos/day-1-izumo-drum.webp';
import IzumoEntrancePhoto from '@/public/photos/day-1-izumo-entrance.webp';
import IzumoFoodPhoto from '@/public/photos/day-1-izumo-food.webp';
import IzumoInteriorPhoto from '@/public/photos/day-1-izumo-interior.webp';
import IzumoMomento from '@/public/photos/day-1-izumo-momento.webp';
import IzumoWefiePhoto from '@/public/photos/day-1-izumo-wefie.webp';
import NambaStationPhoto from '@/public/photos/day-1-namba-station.webp';
import PlanePhoto from '@/public/photos/day-1-plane.webp';
import Round1Photo from '@/public/photos/day-1-round1.webp';
import Round1DarkEscapePhoto from '@/public/photos/day-1-round1-dark-escape.webp';
import Round1GashaaaanPhoto from '@/public/photos/day-1-round1-gashaaaan.webp';
import Round1GashaaaanResultPhoto from '@/public/photos/day-1-round1-gashaaaan-result.webp';
import Round1PunchPhoto from '@/public/photos/day-1-round1-punch.webp';
import TakoFoodPhoto from '@/public/photos/day-1-tako-food.webp';
import TakoStallPhoto from '@/public/photos/day-1-tako-stall.webp';
import TrainMapPhoto from '@/public/photos/day-1-train-map.webp';
import YakitoriPhoto from '@/public/photos/day-1-yakitori.webp';

export const ItineraryDay1 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="01"
          date="16 November 2026"
          title="Ready, Set, Osaka"
          descriptions={[
            'やっと大阪に帰ってきたよ',
            '憧れのお宝が僕らを待っている',
            'お財布の中身を全部使い切ろう',
            '今日は倒れるまで買いまくるぞ',
          ]}
        />
      </PageSection>

      <PageSection>
        Waking up to the view of Japan outside the plane window immediately
        lifted our spirits after the overnight flight. While the cabin crew left
        a great first impression with their warm and attentive service, looking
        smart in their updated soft beige uniforms paired with Peach&apos;s
        signature pink scarves, we definitely had our reservations about the
        seat comfort. It was not quite the economy seat you would hope for on a
        7-hour flight, even by low-cost carrier standards. We will leave that
        story for Day 12, as all thoughts of cramped seating faded the moment we
        landed.
        <br />
        <br />
        Disembarking directly onto the tarmac at Kansai International Airport
        Terminal 2, ground staff kept everyone moving briskly for safety reasons
        without stopping for photos, leaving us to snap a quick shot while
        walking with the flow.
      </PageSection>

      <PageSection>
        <MediaGrid items={[PlanePhoto]} classNames={{ root: 'md:w-3/4' }} />
      </PageSection>

      <PageSection>
        After a fairly long walk to the immigration hall, we found everyone
        queuing in a single combined line regardless of whether they had
        completed Visit Japan Web. There was a section with self-service kiosks
        ahead that still required a quick manual check afterward, and just as we
        were about to reach them, staff routed our batch straight to the regular
        manual counters instead. was a bit of a bummer since the kiosk queue
        looked much quicker. To make matters worse, our line barely budged after
        an officer ran into a complication with a lady at the counter. Sensing a
        long delay, we promptly hopped over to the next lane, and true enough,
        her issue took ages to sort out before she was finally escorted away.
        <br />
        <br />
        Once we finally cleared immigration and made a quick pit stop at the
        washroom, we realized there were no direct trains or city buses
        departing from Terminal 2. Following the signs through the arrival hall,
        we easily found the shuttle bus waiting area to transfer over to
        Terminal 1 instead. Fortunately, we only had to wait a short while
        before the shuttle pulled up.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[AirportPhoto, AirportShuttlePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        In total, it took us around two hours to finally make our way out of the
        airport and head over to the train station for our ride to Namba
        Station. Usually, we would pre-book the Nankai Limited Express ticket on
        Klook, but since we did not have a tight schedule today, we wanted the
        flexibility of buying our fare on the spot and just taking a regular
        train. After doing a quick balance check on our IC cards and topping
        them up slightly, we checked in with the station staff, who pointed us
        straight toward the Nankai gantry. Turns out we did not even need to
        purchase a separate paper ticket, as we could simply tap in with our IC
        cards and hop on whichever train arrived at the platform he recommended.
        We ended up catching the Airport Express, which only added about ten
        minutes to the journey compared to the Limited Express.
      </PageSection>

      <PageSection>
        <MediaGrid items={[TrainMapPhoto]} />
      </PageSection>

      <PageSection>
        <MediaGrid items={[DaifukuPhoto]} classNames={{ root: 'md:w-4/5' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[EbisuBashiSujiPhoto, TakoStallPhoto, TakoFoodPhoto]}
          classNames={{
            root: 'grid-cols-8 md:w-3/4',
            thumbnails: ['col-span-5', 'col-span-3 row-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NambaStationPhoto,
            FruitSandwichPhoto,
            YakitoriPhoto,
            AvancerStallPhoto,
            AvancerKatsuPhoto,
          ]}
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
        <MediaGrid items={[HotelPhoto]} classNames={{ root: 'md:w-4/5' }} />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            DenDenTownPhoto,
            BlueBoxPhoto,
            { type: 'video', src: 'day-1-gachapon.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-9',
            thumbnails: ['col-span-5', 'col-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[StMarcCafePhoto, GodivaPhoto]}
          classNames={{
            root: 'grid-cols-7 lg:w-6/7',
            thumbnails: ['col-span-2', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            AnimateGachaponPhoto,
            WuwaGachaponAemeathPhoto,
            WuwaGachaponChisaPhoto,
            WuwaGachaponHiyukiPhoto,
          ]}
          maxVisible={1}
          classNames={{
            root: 'flex md:w-4/5 lg:w-7/10',
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HotelDoorPhoto,
            HotelBedPhoto,
            HotelShowerPhoto,
            HotelSinkPhoto,
            HotelToiletPhoto,
            HotelCabinetPhoto,
          ]}
          classNames={{
            root: 'grid-cols-6 lg:w-6/7',
            thumbnails: ['col-span-2 row-span-2', 'col-span-2 row-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            IzumoEntrancePhoto,
            IzumoDoorPhoto,
            IzumoMomento,
            IzumoFoodPhoto,
            IzumoDrinkPhoto,
            IzumoInteriorPhoto,
            IzumoDrumPhoto,
            IzumoWefiePhoto,
          ]}
          maxVisible={3}
          classNames={{
            root: 'grid-cols-26',
            thumbnails: [
              'col-span-7 row-span-2',
              'col-span-10',
              'col-span-10',
              'col-span-9 col-start-18 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            Round1Photo,
            Round1PunchPhoto,
            Round1GashaaaanPhoto,
            Round1GashaaaanResultPhoto,
            Round1DarkEscapePhoto,
          ]}
          maxVisible={2}
          classNames={{
            root: 'grid-cols-9',
            thumbnails: ['col-span-5', 'col-span-2', 'col-span-2'],
          }}
        />
      </PageSection>
    </div>
  );
};

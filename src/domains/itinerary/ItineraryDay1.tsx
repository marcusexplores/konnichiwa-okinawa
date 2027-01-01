'use client';

import { ExternalLinkButton } from '@/src/common/components/button';
import { PageSection } from '@/src/common/components/layout';
import { MediaGrid } from '@/src/common/components/media';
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
    <>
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
        <MediaGrid
          items={[PlanePhoto]}
          classNames={{ root: 'lg:w-7/8 xl:w-3/4' }}
        />
      </PageSection>

      <PageSection>
        After a fairly long walk to the immigration hall, we found everyone
        queuing in a single combined line regardless of whether they had
        completed{' '}
        <ExternalLinkButton href="https://www.vjw.digital.go.jp/">
          Visit Japan Web
        </ExternalLinkButton>
        . There was a section with self-service kiosks ahead that still required
        a quick manual check afterward, and just as we were about to reach them,
        staff routed our batch straight to the regular manual counters instead.
        was a bit of a bummer since the kiosk queue looked much quicker. To make
        matters worse, our line barely budged after an officer ran into a
        complication with a lady at the counter. Sensing a long delay, we
        promptly hopped over to the next lane, and true enough, her issue took
        ages to sort out before she was finally escorted away.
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
        Right as we stepped out of the train station, the very first thing that
        caught our eye was a{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/YmJHZh12FsL2v6iv5"
          variant="location"
        >
          stall
        </ExternalLinkButton>{' '}
        selling daifuku. At just ¥100 a piece, it felt like a great deal, so we
        went with the yomogi and sesame flavors. Having not eaten anything since
        the night before, we quickly found a spot nearby to gobble them down,
        making for a great first Japanese snack to welcome us back.
      </PageSection>

      <PageSection>
        <MediaGrid items={[DaifukuPhoto]} />
      </PageSection>

      <PageSection>
        Stepping out into the open space outside the{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/j4dgfwUBt4FSTv5HA"
          variant="location"
        >
          Nankai Building
        </ExternalLinkButton>
        , we paused for a moment to take in the fresh air and let it sink in
        that we were finally back before deciding where to head next.
        Eventually, we turned into one of the nearby alleys and spotted a{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/osaka/A2701/A270202/27043798/"
          variant="food"
        >
          takoyaki stall
        </ExternalLinkButton>{' '}
        with a queue, which immediately convinced us to give it a try. We
        ordered the spring onion topping and joined the crowd standing around
        the stall to eat. The takoyaki came out piping hot and tasted really
        good.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NambaStationPhoto,
            EbisuBashiSujiPhoto,
            TakoStallPhoto,
            TakoFoodPhoto,
          ]}
          classNames={{
            root: 'grid-cols-9 lg:grid-cols-16',
            thumbnails: [
              'col-span-3 lg:col-span-5',
              'col-span-3 lg:col-span-5 lg:row-start-2',
              'col-span-3 row-span-2 lg:col-span-3',
              'col-span-6 lg:col-span-8 lg:row-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Somehow, the more we ate, the hungrier we got, so we went looking for
        more food options. Remembering that the basement of{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/SPpafrEEU1CXJtwE9"
          variant="location"
        >
          Takashimaya
        </ExternalLinkButton>{' '}
        has a massive food market, we headed down to check it out. First, we
        picked up some yakitori from{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/osaka/A2701/A270202/27049458/"
          variant="food"
        >
          Masakiya
        </ExternalLinkButton>
        , where the staff thoughtfully swapped out a slightly charred skewer for
        a fresh one before we even noticed, which was really nice service. Next,
        we stopped by{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/osaka/A2701/A270202/27049773/"
          variant="food"
        >
          Avancer
        </ExternalLinkButton>{' '}
        and took a moment to decide what to get. A label for minced katsu caught
        our eye, and when we asked the staff what was inside, she explained that
        it was a mix of beef, chicken, and pork. That sounded like the best of
        all three, so we grabbed one. On our way out, the fruit sandwiches at{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/osaka/A2701/A270202/27078610/"
          variant="food"
        >
          Dia Seipan
        </ExternalLinkButton>{' '}
        caught our attention with how massive the fruit chunks inside were
        compared to the usual ones at FamilyMart. Even though it was on the
        pricey side, we debated for a bit before giving in and getting the melon
        and mango version. With our purchases from all the stalls, we had
        everything packed up as takeaway and left.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            YakitoriPhoto,
            FruitSandwichPhoto,
            AvancerStallPhoto,
            AvancerKatsuPhoto,
          ]}
          classNames={{
            root: 'grid-cols-2 lg:w-6/7',
            thumbnails: [
              'col-span-1',
              'col-span-1',
              'col-span-1',
              'col-span-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Even though official check-in time was 4pm, we headed over to{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/s6sSgXXBqgHjvEfU7"
          variant="location"
        >
          Crystal Court Namba
        </ExternalLinkButton>{' '}
        ahead of schedule to see if we could drop off our bags. We initially
        thought it was a regular hotel since we did not check closely when
        booking, and only realized it was a serviced apartment when they emailed
        a{' '}
        <ExternalLinkButton href="https://www.onestayapp.com/">
          link
        </ExternalLinkButton>{' '}
        requesting our passport details. Under Japanese law effective April 1,
        2005, foreign visitors without a local address must submit their
        passport information when staying at accommodations, so we had already
        registered online through their site. Since the email instructions made
        the whole process sound completely self-service, we did not expect to
        find anyone on site. Luckily, a receptionist was around and gladly let
        us store our luggage in the storeroom, while giving us instructions on
        how to enter the building after 5pm once she knocked off for the day.
        With our hands finally free, we were all set to explore without dragging
        anything around.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HotelPhoto]}
          classNames={{ root: 'lg:w-7/8 xl:w-3/4' }}
        />
      </PageSection>

      <PageSection>
        Before the trip, we actually tried to reserve our airport shuttle seats
        online for the 4:39pm departure from Sun Marina Beach (Bus No. 14), but
        the{' '}
        <ExternalLinkButton href="https://willer-travel.com/en/bus_search/okinawa/all/okinawa/all/operation_791/">
          website
        </ExternalLinkButton>{' '}
        did not seem to accept international credit cards issued in Singapore or
        any other payment option we could find. That left paying at a local
        convenience store as our only choice. Since the system only holds a
        booking for a short window before expiring, we had to hold off until
        arriving in Japan, making today the ideal time to get it sorted out.
        <br />
        <br />
        Right after stepping out of our accommodation, we crossed the street to
        the nearby{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/dcfswtZCj4cSBDJ37"
          variant="location"
        >
          FamilyMart
        </ExternalLinkButton>{' '}
        to settle the payment. Having never paid for a booking at a local
        convenience store before, we scanned the shop for a kiosk resembling our
        ATM or AXS machine, but found nothing of that sort. We decided to ask
        the staff for help and showed him our reservation page. He scrolled up
        and down the screen for a while, clearly putting in a genuine effort to
        figure it out, before letting us know he could not understand English.
        Only then did we realize we had forgotten to switch the page to Japanese
        for him, so we quickly translated it and showed him again. He walked us
        over to the multi-copy machine, which turned out to double as the
        self-service payment kiosk. His fingers danced across the screen as he
        tried keying in whatever ID numbers he could spot on our booking page,
        before eventually admitting defeat. After thanking him, we refused to
        give up and went back to check the accepted payment modes just to
        confirm FamilyMart was actually supported, only to chance upon a
        step-by-step{' '}
        <ExternalLinkButton href="https://willer-travel.com/en/guide/payment/store/famima.html">
          payment guide
        </ExternalLinkButton>{' '}
        on the site. Following the steps on our own, we finally got the machine
        to print out an application slip and brought it over to the cashier to
        pay. Cheers to our virgin experience!
        <br />
        <br />
        Relieved to finally have the payment settled, we made our way to our
        next stop,{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/98yNmDxqjoE5e9Ng8"
          variant="location"
        >
          Den Den Town
        </ExternalLinkButton>
        , so our anime shopping could officially begin. We covered both sides of
        the street, hopping from one anime, gaming, and hobby shop to the next,
        playing gachapon, and browsing all sorts of merchandise. Spotting{' '}
        <ExternalLinkButton
          href="https://myanimelist.net/anime/57181/Ao_no_Hako"
          variant="film"
        >
          Blue Box
        </ExternalLinkButton>{' '}
        displays along the streets was also a pleasant surprise as we wandered
        from store to store.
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
        All that walking and shop-hopping eventually called for a quick
        breather, so we started looking around for a place to rest our feet.
        Right then, we spotted a{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/osaka/A2701/A270206/27055471/"
          variant="food"
        >
          St. Marc Café
        </ExternalLinkButton>{' '}
        and Godiva collaboration featuring a promotional croissant that looked
        too promising to pass up. When we stepped inside and saw an empty tray
        at the counter, we thought we were out of luck, but asking the staff
        scored us one straight from a newly baked batch. We found a small table
        for two against the wall by a narrow aisle, and while it was a bit snug,
        having a spot to sit and enjoy the freshly baked pastry was just what we
        needed.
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
        As it was getting late and we were starting to feel hungry, we popped by{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/SfqaroQBRZayGhKCA"
          variant="location"
        >
          animate
        </ExternalLinkButton>{' '}
        just before leaving the area to gauge how much time we would need when
        we return on another day. To our utmost surprise, we stumbled upon an
        entire gachapon section dedicated to{' '}
        <ExternalLinkButton
          href="https://wutheringwaves.kurogames.com/en/main"
          variant="game"
        >
          Wuthering Waves
        </ExternalLinkButton>
        , which is super rare to come across, alongside other HoYoverse titles
        like{' '}
        <ExternalLinkButton
          href="https://genshin.hoyoverse.com/en/"
          variant="game"
        >
          Genshin Impact
        </ExternalLinkButton>
        ,{' '}
        <ExternalLinkButton
          href="https://hsr.hoyoverse.com/en-us/"
          variant="game"
        >
          Honkai: Star Rail
        </ExternalLinkButton>
        , and{' '}
        <ExternalLinkButton
          href="https://zenless.hoyoverse.com/en-us/main"
          variant="game"
        >
          Zenless Zone Zero
        </ExternalLinkButton>
        . Without a second thought, we immediately wanted to get our hands on
        the Wuthering Waves gachapon and headed inside to exchange our cash for
        coins with the staff. Rather than cracking the capsules open right away,
        we decided to save them for another day, leaving our excitement hanging
        for later.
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
        With that, we headed back to the apartment, thinking we could finally
        settle into our room. We grabbed our luggage from the storeroom and took
        the lift up to Room 703 as stated in our check-in email. The
        instructions noted that if there was no keypad lockbox outside the door,
        the door would be unlocked with the key left on the shoe cabinet by the
        entrance, rather than in the mailbox on the first floor. However, when
        we tried pushing the door, it felt stuck, which immediately sent us into
        a mini panic. We scanned the hallway for a shoe cabinet, headed back
        down to the first floor to see if we had missed anything, and even
        started replying to the email for help while one of us went back up to
        try again. Turns out, the door really was unlocked all along and just
        needed a harder push, with the key sitting right by the entrance inside.
        Getting into the room honestly felt like solving an escape room after an
        already tiring day.
        <br />
        <br />
        Once inside, we found the room to be quite decent, with enough floor
        space to comfortably open up our luggage. The washroom was tidy too, and
        they even provided a washing machine in the unit. Another unique feature
        of the stay was that for safety and environmental reasons, the room uses
        a 200L electric water heater instead of a gas one. If the hot water runs
        out, it takes about two to three hours to reheat, though you can easily
        monitor the remaining supply on a control panel near the kitchen. While
        the unit automatically reheats at midnight, the instructions also
        suggested pressing the reheat button manually in advance or before
        heading out in the morning if you expect heavy usage. Fortunately, our
        water usage was not that high, so we never actually needed to press it.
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
        Recharged after a short break in our room, we set out toward Dotonbori
        for dinner and stumbled upon{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/osaka/A2701/A270202/27157789/"
          variant="food"
        >
          Izumo
        </ExternalLinkButton>
        , immediately drawn in by the sight of overflowing rice bowls topped
        with thick fluffy omelet and grilled eel. The moment we stepped inside,
        we were greeted by warm, energetic staff who beat a drum once for each
        dining guest. Looking through the menu, we decided to go for the unagi
        tama don, an eel and fluffy omelet rice bowl, with a half portion of
        rice alongside the beef and eel unagi gyudon. When our food arrived, the
        staff initiated a group wefie on their phone, and we asked them to take
        one on ours as well. At first, we were puzzled as to why they needed the
        photo and assumed it was for social media publicity, until they later
        returned with a printed copy for us to keep as a memento. It was such a
        warm and memorable dining experience!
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
        To wrap up our first night in Osaka, we stopped by{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/K5UjkFSt7z99EuLw7"
          variant="location"
        >
          Round1
        </ExternalLinkButton>{' '}
        for a round of late-night arcade games. Seeing that{' '}
        <ExternalLinkButton href="https://tetoteconnect.jp/index.html">
          Tetote Connect
        </ExternalLinkButton>{' '}
        was gone was a slight bummer, especially after finding out it had
        already been decommissioned in 2024. With no choice but to move on, we
        tested our strength on the punching machine, though we hilariously kept
        scoring zero points for the first few tries, only realizing after
        watching other players that we had to wait for the &quot;Go&quot; signal
        after &quot;Ready, Get Set&quot; before throwing a punch. We then played
        Gashaaaan, where we discovered a neat trick during certain stages by
        grabbing as many balls as we could and tossing them all at once to clear
        the targets for an easy win. Before heading back to sleep, we also tried
        Dark Escape and were really impressed by how good it was. The 4D
        effects, from the gusts of wind and vibrating seats to the loud audio,
        made the whole experience feel genuinely realistic and scary.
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

      <PageSection>
        Still hoping to track down a Tetote Connect machine, we walked over to
        Taito Station in Namba, only to come up empty-handed there too. Feeling
        a little deflated, we decided to call it a night and start making our
        way back to the apartment. Along the way, we popped into{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/Z5rv1Kb7Qo9tbuHv8"
          variant="location"
        >
          Bookoff
        </ExternalLinkButton>{' '}
        for a quick browse before stopping by{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/XgYRK2h8UhPzXsj69"
          variant="location"
        >
          FamilyMart
        </ExternalLinkButton>{' '}
        to grab some breakfast for the next morning.
      </PageSection>
    </>
  );
};

'use client';

import { ExternalLinkButton } from '@/src/common/components/button';
import { PageSection } from '@/src/common/components/layout';
import { MediaGrid } from '@/src/common/components/media';
import { Tipbox } from '@/src/common/components/tipbox';
import FrierenCafeEatPhoto from '@/public/photos/day-2-cafe-frieren.webp';
import FrierenCafeCosplayPhoto from '@/public/photos/day-2-cafe-frieren-cosplay.webp';
import FrierenCafeEntrancePhoto from '@/public/photos/day-2-cafe-frieren-entrance.webp';
import FrierenCafeWefiePhoto from '@/public/photos/day-2-cafe-frieren-wefie.webp';
import ZoroPhoto from '@/public/photos/day-2-cafe-zoro.webp';
import EntranceCrowdPhoto from '@/public/photos/day-2-entrance-crowd.webp';
import EntranceGatePhoto from '@/public/photos/day-2-entrance-gate.webp';
import EntranceInsidePhoto from '@/public/photos/day-2-entrance-inside.webp';
import FrierenBeerPhoto from '@/public/photos/day-2-frieren-beer.webp';
import FrierenChestPhoto from '@/public/photos/day-2-frieren-chest.webp';
import FrierenEntrancePhoto from '@/public/photos/day-2-frieren-entrance.webp';
import FrierenScriptPhoto from '@/public/photos/day-2-frieren-script.webp';
import FrierenStreetPhoto from '@/public/photos/day-2-frieren-street.webp';
import HarryPotterCastlePhoto from '@/public/photos/day-2-harry-castle.webp';
import HarryPotterCastleLightPhoto from '@/public/photos/day-2-harry-castle-light.webp';
import HarryPotterTownPhoto from '@/public/photos/day-2-harry-town.webp';
import HarryPotterTrainPhoto from '@/public/photos/day-2-harry-train.webp';
import HotdogPhoto from '@/public/photos/day-2-hotdog.webp';
import MinionPhoto from '@/public/photos/day-2-minion.webp';
import MinionEntrancePhoto from '@/public/photos/day-2-minion-entrance.webp';
import MinionMayhemPhoto from '@/public/photos/day-2-minion-mayhem.webp';
import MarioKartBowserPhoto from '@/public/photos/day-2-nintendo-kart-bowser.webp';
import MarioKartEnemyPhoto from '@/public/photos/day-2-nintendo-kart-enemy.webp';
import MarioKartFlowerPhoto from '@/public/photos/day-2-nintendo-kart-flower.webp';
import MarioKartFurnacePhoto from '@/public/photos/day-2-nintendo-kart-furnace.webp';
import MarioKartQueuePhoto from '@/public/photos/day-2-nintendo-kart-queue.webp';
import MarioKartRidePhoto from '@/public/photos/day-2-nintendo-kart-ride.webp';
import MarioKartRoomPhoto from '@/public/photos/day-2-nintendo-kart-room.webp';
import MarioKartRulePhoto from '@/public/photos/day-2-nintendo-kart-rule.webp';
import MarioKartSelfiePhoto from '@/public/photos/day-2-nintendo-kart-selfie.webp';
import MarioKartTeamKoopaPhoto from '@/public/photos/day-2-nintendo-kart-team-koopa.webp';
import MarioKartTeamMarioPhoto from '@/public/photos/day-2-nintendo-kart-team-mario.webp';
import MarioKartVanPhoto from '@/public/photos/day-2-nintendo-kart-van.webp';
import MarioKartWefiePhoto from '@/public/photos/day-2-nintendo-kart-wefie.webp';
import DonkeyKongAreaPhoto from '@/public/photos/day-2-nintendo-kong-area.webp';
import DonkeyKongCartPhoto from '@/public/photos/day-2-nintendo-kong-cart.webp';
import DonkeyKongHotdogPhoto from '@/public/photos/day-2-nintendo-kong-hotdog.webp';
import DonkeyKongStagePhoto from '@/public/photos/day-2-nintendo-kong-stage.webp';
import NintendoLogoPhoto from '@/public/photos/day-2-nintendo-logo.webp';
import NintendoQueuePhoto from '@/public/photos/day-2-nintendo-queue.webp';
import NintendoShowdownEntrancePhoto from '@/public/photos/day-2-nintendo-showdown-entrance.webp';
import NintendoShowdownInsidePhoto from '@/public/photos/day-2-nintendo-showdown-inside.webp';
import NintendoWatchPhoto from '@/public/photos/day-2-nintendo-watch.webp';
import HamikumaPopcornPhoto from '@/public/photos/day-2-popcorn.webp';
import RamenDryPhoto from '@/public/photos/day-2-ramen-dry.webp';
import RamenShopPhoto from '@/public/photos/day-2-ramen-shop.webp';
import RamenSoupPhoto from '@/public/photos/day-2-ramen-soup.webp';
import SadakoPhoto from '@/public/photos/day-2-sadako.webp';

export const ItineraryDay2 = () => {
  return (
    <>
      <PageSection>
        Getting a proper night&apos;s sleep made all the difference before
        tackling a full day at{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/2KdWWDXqU6moBUCC8"
          variant="location"
        >
          Universal Studios Japan
        </ExternalLinkButton>
        . Rather than forcing ourselves out the door at dawn, we took a relaxed
        morning to enjoy some breakfast before leaving, hopped on the train, and
        arrived at the park around 10am. Even though a large crowd had already
        gathered outside the entrance, we kicked off our day on a surprisingly
        smooth note, breezing through fast security checks with a queue that
        kept moving steadily without feeling too long. While queueing, we made
        good use of the time by registering our tickets on the official USJ
        mobile app. Once we passed the gantry, we immediately jumped onto the
        app and managed to snag timed-entry slots for all our top picks,
        including Super Nintendo World, Frieren, Resident Evil, and Snoopy.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[EntranceCrowdPhoto, EntranceGatePhoto, EntranceInsidePhoto]}
          classNames={{
            root: 'grid-cols-3 lg:flex',
            thumbnails: ['col-span-1', 'row-start-2', 'col-span-2 row-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        Prior to our trip, we saw that platforms like Klook offered packages
        with guaranteed entry to Super Nintendo World, though we decided to save
        the extra cash and take our chances with just a basic 1-Day Studio Pass.
        That meant relying on the official app to snag a free Area Timed Entry
        Ticket instead, and grabbing the earliest morning slot right after
        entering meant we could head straight over. Walking up, the queue
        leading into the area looked pretty intimidating at first glance, though
        it actually moved a lot faster than we expected.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[NintendoQueuePhoto, NintendoLogoPhoto]}
          classNames={{
            root: 'grid-cols-5',
            thumbnails: ['col-span-3', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        Before we knew it, we were stepping out of the green warp pipe with our
        Power-Up Bands strapped on. It honestly felt like we had walked straight
        into a real-life Mario game. Since we had skipped doing our homework on
        the rides and attractions inside Super Nintendo World beforehand, we
        went in completely blind with no set game plan. That turned out to be
        half the fun, as we simply let our excitement take over, wandering
        around the colorful Mushroom Kingdom to snap plenty of photos and test
        out all the interactive installations along the way.
        <br />
        <br />
        <Tipbox>
          Special shoutout to our friend Jasreel for kindly lending us her
          Power-Up Bands for the trip so we could experience Super Nintendo
          World to the fullest. Thank you, Jasreel!
        </Tipbox>
        <br />
        Having the Power-Up Bands came in really handy here, letting us punch
        Question Blocks to collect digital coins and play around with the
        mini-games scattered across the land just like kids in a playground.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NintendoWatchPhoto,
            { type: 'video', src: 'day-2-nintendo-overview.mp4' },
            { type: 'video', src: 'day-2-nintendo-flower.mp4' },
            { type: 'video', src: 'day-2-nintendo-coin.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-9',
            thumbnails: [
              'col-span-4 row-span-2',
              'col-span-3',
              'col-span-3',
              'col-span-2 col-start-8 row-span-2 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        As we continued wandering around and wondering what rides were actually
        tucked inside the area, we stumbled upon Bowser Jr. Shadow Showdown.
        Seeing a queue outside, we assumed it was one of the main attractions
        and hopped right in line. When it was finally our turn at the front, the
        staff asked us to tap our Power-Up Bands against the scanner, only for
        us to realize that just one of our bands had accumulated enough keys to
        enter. She looked over and asked what we wanted to do from there, so we
        decided that one person would take on the challenge while the other
        tagged along to watch. As it turned out, it was not a ride at all, but
        an interactive boss battle where we team up with Princess Peach to take
        down Bowser Jr. and recover the stolen Golden Mushroom.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            NintendoShowdownEntrancePhoto,
            NintendoShowdownInsidePhoto,
            { type: 'video', src: 'day-2-nintendo-showdown.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-8 md:grid-cols-7',
            thumbnails: [
              'col-span-5 md:col-span-3',
              'col-span-5 row-start-2 md:col-span-3 md:row-start-1',
              'col-span-3 row-span-2 md:col-span-1 md:row-span-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Right after that, we finally came across Mario Kart: Bowser&apos;s
        Challenge, which looked like the proper signature ride we had been
        searching for. Approaching the entrance, we spotted a long line outside,
        so we were pleasantly surprised when the staff ushered us toward a
        separate, seemingly empty pathway instead. We kept following the
        corridor deeper and deeper inside, only to realize that the actual
        standard queue started way further in, while the line we saw outside was
        probably for Express Pass holders. Instead of winding around endless
        corners, it opened up into a massive room packed with switchbacks where
        the line barely moved. To pass the time, we kept ourselves entertained
        by reading the Japanese text on the banners hanging along the castle
        walls. One hour passed, then another, and we overheard people around us
        saying the wait was around three hours. Since we had walked straight in
        without checking the standby time outside, we were already way too deep
        to turn back now. Stuck inside, we ended up missing our original
        timed-entry slot for Frieren and had to give up on our other bookings,
        frantically refreshing the USJ app every hour as each ticket expired
        until we finally managed to snag a post-lunch slot instead.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MarioKartQueuePhoto,
            MarioKartTeamMarioPhoto,
            MarioKartTeamKoopaPhoto,
            MarioKartVanPhoto,
            MarioKartRoomPhoto,
            MarioKartRulePhoto,
            MarioKartBowserPhoto,
            MarioKartFlowerPhoto,
            MarioKartEnemyPhoto,
            { type: 'video', src: 'day-2-nintendo-kart-boo.mp4' },
            { type: 'video', src: 'day-2-nintendo-kart-podoboo.mp4' },
            MarioKartFurnacePhoto,
          ]}
          maxVisible={4}
          classNames={{
            root: 'grid-cols-6',
            thumbnails: [
              'col-span-2',
              'col-span-2',
              'col-span-2',
              'col-span-3',
              'col-span-3',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        After that marathon wait, it was a huge relief to finally reach the
        boarding station and strap into our karts. While it was not a high-speed
        thrill ride, the experience itself turned out to be pretty decent and
        super interactive. Before setting off, we clipped on the AR visors that
        projected rival racers, coins, and power-ups right onto the physical
        track ahead of us. Aiming was as simple as turning our heads to look at
        a target before firing shells using the buttons on the steering wheel,
        making it feel like we were right inside an actual game of Mario Kart.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            MarioKartSelfiePhoto,
            MarioKartWefiePhoto,
            MarioKartRidePhoto,
          ]}
          classNames={{
            root: 'grid-cols-12 md:grid-cols-17',
            thumbnails: [
              'col-span-5 row-span-2 md:col-span-3 md:row-span-1',
              'col-span-7',
              'col-span-7',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Since we knew there was no re-entry once we exited Super Nintendo World,
        we decided to take a quick walk around to see what else was inside
        before heading out. To our surprise, we discovered that the land
        actually expanded out into Donkey Kong Country, an entire section we had
        completely missed earlier! Checking the time, we realized we could not
        risk queuing for another ride here in case a long wait caused us to miss
        our Frieren slot all over again. By then, hunger was really kicking in
        since we still had not eaten lunch, so when we spotted a food stall
        nearby, we quickly hopped in line and grabbed a DK Wild Hot Dog. Even
        though it was definitely on the pricey side, we had no choice but to
        fuel up, and eating it while wandering around gave us a nice chance to
        take in the jungle setup before finally making our way out of the area.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            DonkeyKongHotdogPhoto,
            DonkeyKongAreaPhoto,
            DonkeyKongStagePhoto,
            DonkeyKongCartPhoto,
          ]}
          classNames={{
            root: 'grid-cols-14 lg:grid-cols-21',
            thumbnails: [
              'col-span-4 lg:row-span-2',
              'col-span-10 lg:row-span-2',
              'col-span-7',
              'col-span-7',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        The moment we stepped out of Super Nintendo World, we immediately set
        off to track down the Frieren attraction. A quick search online pointed
        us toward the Hollywood area, though we still could not quite figure out
        the exact spot on the map. With our slot looming, we kicked into a full
        speed-walk, asking park staff along the way to make sure we were headed
        in the right direction. Right in the middle of our rush, we happened to
        cross paths with the daytime parade! Since we had zero time to stop and
        properly watch it, we had to settle for walking alongside the route and
        filming whatever we could on the move, though spotting the Pokémon float
        definitely put a big smile on our faces.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[{ type: 'video', src: 'day-2-usj-parade.mp4' }]}
          classNames={{
            root: 'w-1/2 md:w-2/5 lg:w-1/3',
          }}
        />
      </PageSection>

      <PageSection>
        When we finally reached the attraction, we were a little taken aback by
        how tucked away in a corner it was, which explained why we had such a
        hard time finding it on the map. Still, we were just relieved to have
        made it in time, and even better, there was barely any queue, putting us
        right near the front of the line. Before heading in, the staff handed us
        a scenario card introducing the story&apos;s background. Because
        photography was strictly prohibited throughout the main walkthrough, we
        could not capture any shots along the way until reaching a designated
        photo room at the very end. With everything inside conducted in
        Japanese, the experience opened on a lively street scene set right after
        the First-Class Mage Exam celebrations, complete with ambient town
        sounds like bakers hard at work and an early section where we could
        interact with the environment. From there, we crossed paths with
        Frieren, Fern, and Stark before stepping into the Magic Association
        archives, which featured library-style rooms, glowing book projections,
        interactive tables, and magic-activation moments that pulled us straight
        into the story. Using a mix of projection mapping, physical sets,
        lighting, and soundscapes, the walkthrough brought both quiet everyday
        scenes and iconic moments to life, including a life-sized statue of
        Himmel surrounded by glowing projections of Blue-Moon Weed and the Era
        Meteors shower. Even though it was a real pity we could only take photos
        in that final room, walking through it felt like a massive win for{' '}
        <ExternalLinkButton
          href="https://myanimelist.net/anime/52991/Sousou_no_Frieren"
          variant="film"
        >
          Frieren: Beyond Journey&apos;s End
        </ExternalLinkButton>{' '}
        fans, and we left feeling thoroughly satisfied.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            FrierenScriptPhoto,
            FrierenEntrancePhoto,
            FrierenStreetPhoto,
            FrierenBeerPhoto,
            FrierenChestPhoto,
          ]}
          classNames={{
            root: 'grid-cols-13',
            thumbnails: [
              'col-span-5 row-span-3',
              'col-span-4',
              'col-span-4',
              'col-span-4',
              'col-span-4 col-start-10 row-span-3 row-start-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        With our main objectives for USJ finally cleared, we could afford to
        slow down and spend the rest of the day exploring at our own pace,
        starting with grabbing something to eat. Walking past a nearby popcorn
        cart, we suddenly remembered that the USJ tickets we bought on Klook
        came bundled with a free HamiKuma Popcorn Bucket voucher each! We hopped
        into the queue right away, though honestly, we were pretty doubtful we
        would actually get the character bucket itself since it was one of the
        pricier options on the menu. To our disbelief, the staff handed over the
        exact HamiKuma buckets without any catch, making it feel like a massive
        win at that moment!
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HamikumaPopcornPhoto]}
          classNames={{
            root: 'sm:w-4/5 lg:w-7/10 xl:w-7/11',
          }}
        />
      </PageSection>

      <PageSection>
        Happily munching on our popcorn as we strolled along, we pulled up the
        USJ app again to see what other timed-entry attractions were still
        available. The only option left was Resident Evil: The Dive, so we
        quickly locked in a 7pm slot before continuing our walk. Right then, we
        passed by Sadako&apos;s Curse: Dark Horror Ride, and seeing that the
        wait time was not too long, curiosity got the better of us and we
        decided to queue up, tucking our popcorn safely into our bags. Going in,
        we fully assumed it would be a motion simulator ride, until we started
        reading the safety signboards along the queue and noticed there was no
        mention of a simulator at all! As it turned out, it was an actual
        high-speed, pitch-black indoor roller coaster with four-person cars that
        spin freely. The story drops us into a research laboratory completely
        overtaken by Sadako&apos;s deadly curse, starting with a pre-show video
        of her cursed videotape complete with English subtitles to set up the
        outbreak. From there, we boarded an equipment transport lift to escape,
        racing through the dark facility while our car spun unpredictably.
        Considering we had walked into the park thinking we would not be taking
        any roller coasters at all, accidentally ending up on one turned out to
        be quite a good experience!
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[SadakoPhoto]}
          classNames={{
            root: 'w-1/2 md:w-2/5 lg:w-1/3',
          }}
        />
      </PageSection>

      <PageSection>
        Continuing in the same direction we were headed earlier, we soon spotted
        a hot dog cart along the way that looked too tempting to pass up. We
        grabbed one and found a spot to sit on some nearby steps, taking in the
        park scenery while we savored the hot dog alongside the rest of our
        popcorn. Having that quiet breather was just what we needed to rest our
        feet and recover from the unexpected roller coaster thrill.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[HotdogPhoto]}
          classNames={{
            root: 'sm:w-4/5 md:w-7/10 xl:w-7/11',
          }}
        />
      </PageSection>

      <PageSection>
        Feeling rested enough to get moving again, we kept walking and soon
        passed by Minion Park. Figuring we would probably not have enough time
        to queue for any rides or explore the area properly later on, we decided
        to make a quick detour inside just to walk a fast loop, snap some
        photos, and look around the area. Just as we were making our rounds, a
        light drizzle set in, which made moving around a little inconvenient,
        though we still managed to catch the sights before heading back out on
        our way.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[MinionEntrancePhoto, MinionPhoto, MinionMayhemPhoto]}
          classNames={{
            root: 'grid-cols-8 md:grid-cols-7',
            thumbnails: [
              'col-span-5 md:col-span-3',
              'col-span-5 row-start-2 md:col-span-3 md:row-start-1',
              'col-span-3 row-span-2 md:col-span-1 md:row-span-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Ducking indoors to get out of the rain, we stepped into the nearest
        restaurant and soon realized it was a One Piece-themed spot. Once we
        found a table, one of us stayed behind to rest while the other went up
        to scout the menu, eventually returning with Zoro&apos;s Fish & Yakisoba
        Burger Set. It was pretty amusing seeing how they named the items by
        pairing character names directly with the ingredients, especially with
        options like Luffy&apos;s Beef & Sausage Burger Set and Nami&apos;s
        Berry & Orange Mascarpone on the board. IYKYK. Being anime fans, any
        kind of merchandise naturally catches our eye, so when we noticed the
        artwork on our tray liner, we gave it a gentle tug to see if it would
        come off. To our delight, it detached cleanly as a paper fan, which we
        gladly kept as a little souvenir.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[{ type: 'video', src: 'day-2-one-piece.mp4' }, ZoroPhoto]}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: ['col-span-1', 'col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        Walking back out with our stomachs already pretty full from the burger
        set, hot dog, and popcorn we had been grazing on earlier, we continued
        on our way only to spot a Frieren-themed restaurant right down the path!
        Seeing it right after finishing our meal left us feeling pretty dejected
        and full of regret. Since there was zero chance we could fit in another
        round of food, we still stepped inside just to check out the interior
        decorations and snap a few photos before heading back out on an
        empty-handed but very full stomach.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[FrierenCafeEntrancePhoto, FrierenCafeEatPhoto]}
          classNames={{
            root: 'grid-cols-2 md:w-4/5',
          }}
        />
      </PageSection>

      <PageSection>
        Eventually, we made our way over to The Wizarding World of Harry Potter.
        The village streets and Hogwarts castle looked really impressive, even
        if the scenic view was spoiled by a sea of open umbrellas everywhere we
        looked. Navigating through the wet, chilly crowd made it tough to move
        around or snap clean photos without getting soaked. Even though the
        dreary weather was a bit of a downer, we still pressed on to look for
        the area&apos;s flagship ride first before heading into one of the shops
        to do some gift shopping.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            HarryPotterTrainPhoto,
            HarryPotterTownPhoto,
            HarryPotterCastlePhoto,
            HarryPotterCastleLightPhoto,
            { type: 'video', src: 'day-2-harry-mandrake.mp4' },
            { type: 'video', src: 'day-2-harry-hedwig.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-19 md:grid-cols-10',
            thumbnails: [
              'col-span-9 md:col-span-3',
              'col-span-10 md:col-span-3',
              'col-span-9 md:col-span-3 md:row-start-2',
              'col-span-9 row-start-3 md:col-span-3 md:row-start-2',
              'col-span-5 row-span-2 md:col-span-2',
              'col-span-5 row-span-2 md:col-span-2',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        Heading inside Hogwarts Castle for Harry Potter and the Forbidden
        Journey, we were initially nervous when we saw that everyone had to
        store their belongings in lockers beforehand, making it sound like we
        were about to board an intense physical roller coaster. Luckily, it
        turned out to be an immersive motion simulation ride instead, and
        honestly, it felt super great! With our feet dangling in the air, the
        ride synced its sweeping movements to ultra-realistic 360-degree visuals
        without needing 3D glasses, taking us soaring alongside Harry and his
        friends past the Whomping Willow and straight into a Quidditch match.
        What made it even cooler were the physical effects that hit right on
        cue, from feeling the hot blast of a dragon&apos;s fire to the sudden
        chill of Dementors closing in. On the way out, though, we had a tiny
        mishap at the locker area after forgetting to retrieve our ¥100 deposit
        coin from one of the lockers. By the time we turned around a split
        second later to check, someone else had already claimed the locker and
        the coin was gone for good. It was a small bummer, though there was
        nothing we could do about it, so we simply shrugged it off and made our
        exit.
        <br />
        <br />
        From there, we proceeded with our gift shopping at the souvenir shop.
        Just as we stepped back outside, we coincidentally caught the evening
        light show projected right onto Hogwarts Castle, and it was truly
        magnificent. Even with the chilly weather, we happily stayed a while to
        watch the castle light up before finally making our way out of the area.
        <br />
        <br />
        By the time we finished queuing in the cold at Harry Potter, we finally
        had enough stomach space to eat again! Naturally, the very first thing
        that came to mind was the Frieren restaurant we had reluctantly walked
        away from earlier, and we were definitely not going to let it pass a
        second time. Heading back, we found the place quite empty at that hour.
        Right after sitting down, we spotted an unattended tray left on the
        neighboring table featuring Frieren character illustrations on the
        liner. Assuming it worked the exact same way as the One Piece restaurant
        earlier, we wondered if we could pull out the illustration without
        buying a full meal. Just as a busser walked over to clear that table, we
        stopped her and asked for permission to try taking it, leaving her
        looking pretty confused before she agreed. We tugged and even tried
        carefully tearing along the edges, only to realize the paper did not
        budge at all and was definitely not meant to be easily detached.
        Thanking her for letting us try, we went up to buy our own meal set
        instead, where we painstakingly worked the liner free and rinsed it off
        with a bit of water. Even though it took some effort, walking away with
        our very own piece of Frieren merch made it totally worth it!
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[FrierenCafeCosplayPhoto, FrierenCafeWefiePhoto]}
          classNames={{
            root: 'grid-cols-10 lg:w-4/5',
            thumbnails: ['col-span-3', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        Next up, Resident Evil Requiem: The Dive! Since it was located right
        beside the Frieren story walk we had visited earlier, we knew the exact
        route and doubled our pace as our 7pm slot drew close. Fortunately,
        there was barely any queue when we arrived, so we stowed away our
        umbrellas and headed straight inside. At first, the staff grouped us
        into a party of five, placing a couple in front of us and another guy
        right behind us. A moment later, a solo female visitor walked up and was
        asked to join our group too, taking her spot at the very back behind us.
        Honestly, being sandwiched right in the middle of the group made us feel
        a whole lot safer heading into a horror attraction!
        <br />
        <br />
        Truth be told, we had not planned on doing this attraction before our
        trip, so we went in with zero research. Since it was the only remaining
        timed-entry slot left on the app earlier, we simply grabbed it to fill
        our evening and get the most out of our ticket. Beyond knowing it was
        horror-themed, we had no clue what to expect, only to discover it was a
        live-action haunted walkthrough rather than a ride. Before we knew it,
        we were creeping through dimly lit corridors and pushing open doors
        inside an eerie, abandoned hotel setting with no idea what was waiting
        around the next corner.
        <br />
        <br />
        Right from the start of the walk, infected creatures began lunging out
        at arm&apos;s length from behind, causing the guy and the solo lady at
        the back to keep squeezing forward and pressing right up against us!
        Meanwhile, the girl from the couple in front of us seemed totally fine
        at first, until monsters and actors started popping out from the front
        too. Every time an actor shouted, she screamed right back, leaving us
        spending the rest of the walkthrough laughing along with her boyfriend
        at every single jump scare. A few performers came so close that we
        briefly worried about accidentally bumping into them and getting hurt,
        though we decided to trust their professionalism and just enjoy the
        thrill. Near the end, live actors playing Grace and Leon S. Kennedy
        staged an intense action scene right in front of us, and in the final
        stretch before the exit, staff even let us pull out our phones to film a
        sneak peek of the fight. For something we booked purely to kill time, it
        turned out to be a genuinely fun experience!
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[{ type: 'video', src: 'day-2-resident-evil.mp4' }]}
          classNames={{ root: 'lg:w-7/8 xl:w-3/4' }}
        />
      </PageSection>

      <PageSection>
        Even though the sky had turned completely dark by then, the night was
        still young, so we decided to squeeze in one last simulation ride before
        calling it a day at the park. Heading back over to Minion Park, we
        hopped in line for Despicable Me: Minion Mayhem. Set inside Gru&apos;s
        laboratory, the ride puts us through a chaotic Minion training session
        on a giant domed screen, tossing our vehicle around as we dodged lasers,
        giant flyswatters, and all sorts of classic Minion mishaps. It was so
        much fun and felt like the perfect stopping point to wrap up our day at
        USJ.
        <br />
        <br />
        Making our way back toward Namba, we had originally planned to grab
        dinner around Dotonbori, until{' '}
        <ExternalLinkButton
          href="https://tabelog.com/en/osaka/A2701/A270202/27132256/"
          variant="food"
        >
          Ramen Hakuju
        </ExternalLinkButton>{' '}
        caught our eye along the way. Realizing we had not eaten a single bowl
        of ramen since arriving in Japan, we decided to stop in and give it a
        try. We ordered a classic bowl of ramen alongside their Hormone
        Mazesoba, and tucking into that warm, hearty meal after a long, chilly
        day at the park left us thoroughly satisfied.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[RamenShopPhoto, RamenSoupPhoto, RamenDryPhoto]}
          classNames={{
            root: 'grid-cols-18',
            thumbnails: ['col-span-4', 'col-span-7', 'col-span-7'],
          }}
        />
      </PageSection>

      <PageSection>
        To wrap up the night, we we dropped by{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/YUrb2P1hUBmvu8us7"
          variant="location"
        >
          Don Don Donki
        </ExternalLinkButton>{' '}
        for some shopping before squeezing in one more visit to{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/K5UjkFSt7z99EuLw7"
          variant="location"
        >
          Round1
        </ExternalLinkButton>{' '}
        , figuring we probably would not get another chance during the rest of
        our trip with our departure from Osaka coming up right after tomorrow.
        Since{' '}
        <ExternalLinkButton href="https://tetoteconnect.jp/index.html">
          Tetote Connect
        </ExternalLinkButton>{' '}
        was gone, we spent our time playing other arcade games like basketball
        instead. By the time we finished, exhaustion had definitely caught up
        with us, so we stopped by{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/XgYRK2h8UhPzXsj69"
          variant="location"
        >
          FamilyMart
        </ExternalLinkButton>{' '}
        to grab some breakfast for the morning and headed back to the hotel to
        rest up for another physical adventure ahead tomorrow.
      </PageSection>
    </>
  );
};

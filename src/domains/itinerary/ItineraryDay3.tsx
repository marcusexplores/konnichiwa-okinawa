'use client';

import { ExternalLinkButton } from '@/src/common/components/button';
import { PageSection } from '@/src/common/components/layout';
import { MediaGrid } from '@/src/common/components/media';
import AnimateHsrPhoto from '@/public/photos/day-3-animate-hsr.webp';
import AnimateNtePhoto from '@/public/photos/day-3-animate-nte.webp';
import AnimateHotoriPhoto from '@/public/photos/day-3-animate-nte-hotori.webp';
import AnimateNanallyPhoto from '@/public/photos/day-3-animate-nte-nanally.webp';
import AnimateWuwaPhoto from '@/public/photos/day-3-animate-wuwa.webp';
import ButameshiyaPhoto from '@/public/photos/day-3-butameshiya.webp';
import ButameshiyaCheesePhoto from '@/public/photos/day-3-butameshiya-cheese.webp';
import ButameshiyaMeatPhoto from '@/public/photos/day-3-butameshiya-meat.webp';
import CabbagePhoto from '@/public/photos/day-3-cabbage.webp';
import CabbageStallPhoto from '@/public/photos/day-3-cabbage-stall.webp';
import KansaiCycleBazookaPhoto from '@/public/photos/day-3-cycle-bazooka.webp';
import KansaiCycleBazookaInstructionPhoto from '@/public/photos/day-3-cycle-bazooka-instruction.webp';
import KansaiCycleBicyclePhoto from '@/public/photos/day-3-cycle-bicycle.webp';
import KansaiCycleCoasterPhoto from '@/public/photos/day-3-cycle-coaster.webp';
import KansaiCycleCoasterCoursePhoto from '@/public/photos/day-3-cycle-coaster-course.webp';
import KansaiCycleEntrancePhoto from '@/public/photos/day-3-cycle-entrance.webp';
import KansaiCycleEntranceCliffPhoto from '@/public/photos/day-3-cycle-entrance-cliff.webp';
import KansaiCycleEntranceHutPhoto from '@/public/photos/day-3-cycle-entrance-hut.webp';
import KansaiCycleHobbyPhoto from '@/public/photos/day-3-cycle-hobby.webp';
import KansaiCycleLugePhoto from '@/public/photos/day-3-cycle-luge.webp';
import KansaiCycleLugeCoursePhoto from '@/public/photos/day-3-cycle-luge-course.webp';
import KansaiCycleMazeEntrancePhoto from '@/public/photos/day-3-cycle-maze-entrance.webp';
import KansaiCycleMazePuzzlePhoto from '@/public/photos/day-3-cycle-maze-puzzle.webp';
import KansaiCyclePoppoPhoto from '@/public/photos/day-3-cycle-poppo.webp';
import KansaiCycleSantaPhoto from '@/public/photos/day-3-cycle-santa.webp';
import KansaiCycleSnsBernardPhoto from '@/public/photos/day-3-cycle-sns-bernard.webp';
import KansaiCycleSnsMarcusPhoto from '@/public/photos/day-3-cycle-sns-marcus.webp';
import KansaiCycleSnsWefiePhoto from '@/public/photos/day-3-cycle-sns-wefie.webp';
import KansaiCycleStadiumPhoto from '@/public/photos/day-3-cycle-stadium.webp';
import KansaiCycleTrainPhoto from '@/public/photos/day-3-cycle-train.webp';
import KansaiCycleTrainCoursePhoto from '@/public/photos/day-3-cycle-train-course.webp';
import KansaiCycleWalkerPhoto from '@/public/photos/day-3-cycle-walker.webp';
import KotobukiyaPhoto from '@/public/photos/day-3-kotobukiya.webp';
import TanbayaPhoto from '@/public/photos/day-3-tanbaya.webp';
import ZetteriaPhoto from '@/public/photos/day-3-zetteria.webp';

export const ItineraryDay3 = () => {
  return (
    <>
      <PageSection>
        Having fueled up on our konbini breakfast in our hotel room, we kicked
        off the day with another adventure on the agenda. Checking Google Maps
        beforehand, the route planner strangely suggested waiting until much
        later to catch our train, which made little sense given our plans for
        the morning. Usually, Google is spot-on with train schedules in Japan,
        so seeing it tell us to wait threw us off a little. Deciding to trust
        our instincts instead, we headed out to the station early and checked in
        with the platform staff, who promptly waved us onto an upcoming express
        train that the app had completely skipped over. It left us slightly
        puzzled as to why Google missed it, though we were just glad to be on
        our way ahead of schedule.
        <br />
        <br />
        Arriving at{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/S9ugSuXSaUxXUDKS7"
          variant="location"
        >
          Kawachinagano Station
        </ExternalLinkButton>
        , we followed our GPS outside and found the bus stop where Bus 419V
        would take us straight to our destination, only to see on the timetable
        that the next departure was not until 11:02am. Mystery solved! That
        explained why Google had told us to catch the train after 10am so the
        transfer would line up smoothly, whereas our eager early start left us
        stranded with over an hour to kill. Since we were already there with
        plenty of time to spare, we decided to take a walk around the station
        area to scout out some food we could grab for an early lunch.
        <br />
        <br />
        Most of the shops around the area were still closed at that early hour,
        and since we did not want to wander too far from the bus stop, our
        options were pretty limited. Just a few steps away, we spotted{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/Y72MW5GSsCY8JcbK9"
          variant="location"
        >
          Tanbaya
        </ExternalLinkButton>
        , a traditional local shop that sells some simple, homemade food. We
        picked up a pack of red bean rice from the obaasan running the stall,
        though we knew right away that a small portion of rice alone was not
        going to keep us full for long. Looking around for something a little
        heartier, we walked over to{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/iyTf7Y1vaRUu5N6X8"
          variant="location"
        >
          Zetteria
        </ExternalLinkButton>{' '}
        next. Placing our order on the self-service kiosk in English, we were
        amused to find that when our order number was called out over the
        speaker, it actually announced our number in English too, while
        switching seamlessly back to Japanese for the local customers around us.
        It was such a neat, thoughtful touch!
      </PageSection>
      <PageSection>
        <MediaGrid
          items={[TanbayaPhoto, ZetteriaPhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        Once it was nearly 11am, we headed back to the bus stop and waited until
        Bus 419V pulled up. The bus was pretty empty, making for a peaceful
        30-minute ride through a quieter side of Osaka that most tourists rarely
        get to see, passing rows of local homes and stretches of countryside
        scenery. Aside from us, the only other passengers on board were a group
        of girls, two couples, and an elderly lady who hopped on partway through
        the route. While we were fairly certain the younger crowd was heading to
        the exact same destination as us, we found ourselves quietly guessing if
        the elderly lady was too. We even joked that we should not be surprised
        if she turned out to be super fit and held an annual pass to go there
        regularly for exercise, only for her to alight midway at a local
        community center instead.
        <br />
        <br />
        Alighting at{' '}
        <ExternalLinkButton
          href="https://maps.app.goo.gl/dsYwCbjsXrEy4RJi7"
          variant="location"
        >
          Kansai Cycle Sports Center
        </ExternalLinkButton>
        , we followed the crowd up to the main gate and flashed our e-tickets at
        the ticketing booth in exchange for our admission wristbands. Passing
        through the entrance, the park felt surprisingly quiet, so we stood
        around for a bit trying to look up an online map and figure out where to
        head first. Before we could even pull anything up on our phones, a staff
        member walked over to offer help and asked if we needed a map in
        Chinese. When we politely asked for English instead, he told us to wait
        a moment, ran all the way back to the booth, and returned with two
        English maps in hand. We were genuinely thankful he went out of his way
        like that just to help us get our bearings.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleEntrancePhoto,
            KansaiCycleEntranceHutPhoto,
            KansaiCycleEntranceCliffPhoto,
            KansaiCycleSantaPhoto,
          ]}
          classNames={{
            root: 'grid-cols-3',
            thumbnails: [
              'col-span-1',
              'row-span-2',
              'row-span-2',
              'col-span-1',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        With our English maps in hand, we made Cycle Luge our very first stop.
        We had actually wanted to try a similar ride on our previous trip, only
        to find it closed at the time, so hopping on this felt like a proper
        redemption. The controls were simple enough. To brake, we just pulled up
        on the handlebar, and to steer, we relaxed the grip and guided the
        direction down the concrete slope. While it was definitely a unique
        ride, the track felt way too short, and the constant vibration rattling
        through the sled was so intense that neither of us felt like going back
        for a second round.
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleLugePhoto, KansaiCycleLugeCoursePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        Moving along from the luge, we spotted a bazooka shooting station
        nearby. Since there was no staff around at first, we assumed it was a
        separate paid attraction and decided to walk away. Right then, a staff
        member walked over carrying a basket full of balls, though we still
        politely declined thinking we had to pay extra on the spot. It was only
        after we had already left the park later that day that it suddenly
        dawned on us our wristbands were actually free passes covering all the
        attractions, which we confirmed when we scrolled back through our photo
        gallery and saw the sign. Such a missed opportunity!
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleBazookaPhoto, KansaiCycleBazookaInstructionPhoto]}
          classNames={{
            root: 'grid-cols-13',
            thumbnails: ['col-span-8', 'col-span-5'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleCoasterPhoto, KansaiCycleCoasterCoursePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleBicyclePhoto]}
          classNames={{ root: 'md:w-4/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleSnsWefiePhoto,
            KansaiCycleSnsBernardPhoto,
            KansaiCycleSnsMarcusPhoto,
          ]}
          classNames={{
            root: 'grid-cols-4',
            thumbnails: ['col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleWalkerPhoto,
            { type: 'video', src: 'day-3-sky-cycle-walker.mp4' },
          ]}
          classNames={{ root: 'flex md:w-4/5 lg:w-3/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleStadiumPhoto,
            { type: 'video', src: 'day-3-cycle-stadium.mp4' },
          ]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCyclePoppoPhoto,
            { type: 'video', src: 'day-3-poppo-cycle.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-3 lg:grid-cols-4',
            thumbnails: ['col-span-2 lg:col-span-3'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleHobbyPhoto]}
          classNames={{ root: 'md:w-4/5' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            KansaiCycleTrainCoursePhoto,
            KansaiCycleTrainPhoto,
            { type: 'video', src: 'day-3-train.mp4' },
          ]}
          classNames={{
            root: 'grid-cols-3',
            thumbnails: ['col-span-1', 'row-start-2', 'col-span-2 row-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleMazeEntrancePhoto, KansaiCycleMazePuzzlePhoto]}
          classNames={{
            root: 'grid-cols-7 lg:w-4/5',
            thumbnails: ['col-span-5', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            AnimateWuwaPhoto,
            AnimateHsrPhoto,
            AnimateNtePhoto,
            AnimateNanallyPhoto,
            AnimateHotoriPhoto,
          ]}
          classNames={{
            root: 'grid-cols-14 lg:w-4/5',
            thumbnails: [
              'col-span-8 row-span-4',
              'col-span-8 row-span-4 row-start-5',
              'col-span-6 row-span-3',
              'col-span-3 row-span-5',
              'col-span-3 row-span-5',
            ],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KotobukiyaPhoto]}
          classNames={{ root: 'w-1/2 sm:w-1/3' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[
            ButameshiyaPhoto,
            ButameshiyaMeatPhoto,
            ButameshiyaCheesePhoto,
          ]}
          classNames={{
            root: 'grid-cols-7',
            thumbnails: ['col-span-3', 'col-span-2', 'col-span-2'],
          }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[CabbageStallPhoto, CabbagePhoto]}
          classNames={{
            root: 'grid-cols-11 md:w-4/5',
            thumbnails: ['col-span-4', 'col-span-7'],
          }}
        />
      </PageSection>
    </>
  );
};

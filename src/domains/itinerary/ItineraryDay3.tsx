'use client';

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
        <MediaGrid
          items={[TanbayaPhoto, ZetteriaPhoto]}
          classNames={{ root: 'flex' }}
        />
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
        <MediaGrid
          items={[KansaiCycleLugePhoto, KansaiCycleLugeCoursePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <MediaGrid
          items={[KansaiCycleBazookaPhoto]}
          classNames={{ root: 'md:w-4/5' }}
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

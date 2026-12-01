'use client';

import { ImageGrid } from '@/src/common/components/image';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import AirportPhoto from '@/public/images/photo-day-1-airport.webp';
import AirportShuttlePhoto from '@/public/images/photo-day-1-airport-shuttle.webp';
import DaifukuPhoto from '@/public/images/photo-day-1-daifuku.webp';
import PlanePhoto from '@/public/images/photo-day-1-plane.webp';
import TrainMapPhoto from '@/public/images/photo-day-1-train-map.webp';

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
        <ImageGrid images={[PlanePhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[AirportPhoto, AirportShuttlePhoto]}
          classNames={{ root: 'flex' }}
        />
      </PageSection>

      <PageSection>
        <ImageGrid images={[TrainMapPhoto]} />
      </PageSection>

      <PageSection>
        <ImageGrid images={[DaifukuPhoto]} classNames={{ root: 'sm:w-3/4' }} />
      </PageSection>
    </div>
  );
};

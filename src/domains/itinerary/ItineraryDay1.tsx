'use client';

import { ImageGrid } from '@/src/common/components/image';
import { PAGE_SECTION_TYPE, PageSection } from '@/src/common/components/page';
import { ItineraryDayBanner } from './components/ItineraryDayBanner';
import BackgroundImage from '@/public/images/day-wind-landscape.jpg';
import PlanePhoto from '@/public/images/photo-day-1-plane.webp';

export const ItineraryDay1 = () => {
  return (
    <div>
      <PageSection type={PAGE_SECTION_TYPE.HEADER_BANNER}>
        <ItineraryDayBanner
          image={BackgroundImage}
          day="01"
          title="Den Den Town"
          subtitle="でんでんタウン"
          descriptions={[
            'やっとでんでんタウンに帰ってきたよ',
            '憧れのお宝が僕らを待っている',
            'お財布の中身を全部使い切ろう',
            '今日は倒れるまで買いまくるぞ！',
          ]}
        />
      </PageSection>

      <PageSection>
        <ImageGrid
          images={[PlanePhoto]}
          classNames={{ root: 'sm:w-3/4 lg:w-1/2' }}
        />
      </PageSection>
    </div>
  );
};

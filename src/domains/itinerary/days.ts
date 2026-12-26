import { ComponentType } from 'react';
import { StaticImageData } from 'next/image';
import { routes } from '@/src/common/utilities/routes';
import { MetadataConfiguration } from '@/src/common/utilities/site';
import { ItineraryDay0 } from './ItineraryDay0';
import { ItineraryDay1 } from './ItineraryDay1';
import { ItineraryDay2 } from './ItineraryDay2';
import { ItineraryDay3 } from './ItineraryDay3';
import { ItineraryDay4 } from './ItineraryDay4';
import { ItineraryDay5 } from './ItineraryDay5';
import { ItineraryDay6 } from './ItineraryDay6';
import { ItineraryDay7 } from './ItineraryDay7';
import { ItineraryDay8 } from './ItineraryDay8';
import { ItineraryDay9 } from './ItineraryDay9';
import { ItineraryDay10 } from './ItineraryDay10';
import { ItineraryDay11 } from './ItineraryDay11';
import { ItineraryDay12 } from './ItineraryDay12';
import Day0BannerImage from '@/public/images/banner-day-0.webp';
import Day1BannerImage from '@/public/images/banner-day-1.webp';
import Day2BannerImage from '@/public/images/banner-day-2.webp';

interface ItineraryDay extends MetadataConfiguration {
  date: string;
  headline: string;
  poemLines: string[];
  banner: StaticImageData;
  component?: ComponentType;
}

export const days: ItineraryDay[] = [
  {
    url: routes.itinerary.day0,
    title: 'Day 0',
    description:
      'Out of office mode activated! Follow our Day 0 departure from Changi Airport, complete with DIY laksa at the SATS Premier Lounge before flying to Osaka.',
    socialMediaDescription:
      "Trading Singapore's humidity for Japan's crisp autumn air! We kicked off Day 0 with DIY laksa at Changi's SATS Premier Lounge before our flight to Osaka.",
    date: '15 November 2026',
    headline: 'And So It Begins...',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay0,
  },
  {
    url: routes.itinerary.day1,
    title: 'Day 1',
    description:
      'From landing at Kansai Airport and grazing through Namba to hunting rare gachapon in Den Den Town and playing at Round1, here is our Day 1 in Osaka!',
    socialMediaDescription:
      'Landing in Osaka, grazing through Namba, scoring rare gachapon in Den Den Town, and playing arcade games at Round1 on Day 1!',
    date: '16 November 2026',
    headline: 'Ready, Set, Osaka',
    poemLines: [
      '夜行便を越えて大阪と再会',
      '難波のグルメでお腹いっぱい',
      '日本橋でレアなガチャ三昧',
      'ラウンドワンで遊ぶ最高の滞在',
    ],
    banner: Day1BannerImage,
    component: ItineraryDay1,
  },
  {
    url: routes.itinerary.day2,
    title: 'Day 2',
    description:
      "From rope-dropping Super Nintendo World to exploring Frieren's story walk and Hogwarts at night, here is how we packed a full day at USJ into Day 2!",
    socialMediaDescription:
      "Rope-dropping Super Nintendo World, walking through Frieren's adventure, and catching Hogwarts at night. Here is our Day 2 USJ recap!",
    date: '17 November 2026',
    headline: 'Full Throttle at USJ',
    poemLines: [
      '朝一番でマリオの世界へ',
      'フリーレンの旅路に心を躍らせ',
      'ホグワーツの夜景に息を呑み',
      '熱々のラーメンで締めくくる一日',
    ],
    banner: Day2BannerImage,
    component: ItineraryDay2,
  },
  {
    url: routes.itinerary.day3,
    title: 'Day 3',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '18 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay3,
  },
  {
    url: routes.itinerary.day4,
    title: 'Day 4',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '19 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay4,
  },
  {
    url: routes.itinerary.day5,
    title: 'Day 5',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '20 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay5,
  },
  {
    url: routes.itinerary.day6,
    title: 'Day 6',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '21 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay6,
  },
  {
    url: routes.itinerary.day7,
    title: 'Day 7',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '22 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay7,
  },
  {
    url: routes.itinerary.day8,
    title: 'Day 8',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '23 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay8,
  },
  {
    url: routes.itinerary.day9,
    title: 'Day 9',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '24 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay9,
  },
  {
    url: routes.itinerary.day10,
    title: 'Day 10',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '25 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay10,
  },
  {
    url: routes.itinerary.day11,
    title: 'Day 11',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '26 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay11,
  },
  {
    url: routes.itinerary.day12,
    title: 'Day 12',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    date: '27 November 2026',
    headline: 'headline',
    poemLines: [
      '常夏のシンガポールを後に',
      'ラウンジのラクサで旅の腹ごしらえ',
      '夜の滑走路に胸を高鳴らせ',
      '夢の日本へいま飛び立つ',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay12,
  },
];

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
import Day3BannerImage from '@/public/images/banner-day-3.webp';
import Day4BannerImage from '@/public/images/banner-day-4.webp';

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
      'From checking in at Changi Airport to making DIY laksa at the SATS Premier Lounge, our Japan adventure officially begins!',
    socialMediaDescription:
      "Trading Singapore's humidity for Japan's crisp autumn air, making DIY laksa at Changi's SATS Premier Lounge, and boarding our flight to Osaka!",
    date: '15 November 2026',
    headline: 'And So It Begins...',
    poemLines: [
      '常夏の島を後にし',
      'ラクサの香りに包まれ',
      '夜の滑走路へ胸弾む',
      '夢の日本へ飛び立つ旅',
    ],
    banner: Day0BannerImage,
    component: ItineraryDay0,
  },
  {
    url: routes.itinerary.day1,
    title: 'Day 1',
    description:
      'From landing at Kansai Airport and grazing through Namba to hunting rare gachapon in Den Den Town, we hit the ground running on Day 1!',
    socialMediaDescription:
      'Landing in Osaka, grazing through Namba, scoring rare gachapon in Den Den Town, and wrapping up with late-night arcade games at Round1!',
    date: '16 November 2026',
    headline: 'Ready, Set, Osaka',
    poemLines: [
      '夜行便を越え大阪へ',
      '難波の屋台で食べ歩き',
      '日本橋でレアなガチャ',
      'ラウンドワンで遊ぶ時',
    ],
    banner: Day1BannerImage,
    component: ItineraryDay1,
  },
  {
    url: routes.itinerary.day2,
    title: 'Day 2',
    description:
      "From rope-dropping Super Nintendo World to exploring Frieren's story walk and Hogwarts at night, we packed a full-day USJ quest into Day 2!",
    socialMediaDescription:
      "Rope-dropping Super Nintendo World, walking through Frieren's story, and catching Hogwarts at night, recapping our full-day USJ adventure!",
    date: '17 November 2026',
    headline: 'Questing Through USJ',
    poemLines: [
      '朝一番でマリオの世界',
      'フリーレンに心が弾む',
      '光り輝くホグワーツ城',
      '熱々のラーメンで締め',
    ],
    banner: Day2BannerImage,
    component: ItineraryDay2,
  },
  {
    url: routes.itinerary.day3,
    title: 'Day 3',
    description:
      'From pedaling quirky bikes at Kansai Cycle Sports Center to hunting anime merch in Den Den Town and feasting in Namba, we made the most of Day 3!',
    socialMediaDescription:
      'Pedaling quirky rides at Kansai Cycle Sports Center, hunting anime merch in Den Den Town, and feasting on piping-hot dinner in Namba!',
    date: '18 November 2026',
    headline: 'Kansai Pedal',
    poemLines: [
      '緑の風とペダルの音',
      '空中散歩に心が弾む',
      '難波の街で宝探し',
      '熱々の豚丼で最高の締め',
    ],
    banner: Day3BannerImage,
    component: ItineraryDay3,
  },
  {
    url: routes.itinerary.day4,
    title: 'Day 4',
    description:
      'From catching a 4.30am flight out of Osaka to tasting Okinawa soba at Naha Airport and checking into our seaside resort, Day 4 kicks off island mode!',
    socialMediaDescription:
      'Leaving Osaka at dawn, tasting Okinawa soba and canelés at Naha Airport, and soaking in the coastal breeze at Sheraton Okinawa Sunmarina Resort!',
    date: '19 November 2026',
    headline: 'Hello, Okinawa',
    poemLines: [
      '朝の空飛び沖縄へ',
      '青い海風浜辺散歩',
      '大浴場で旅の疲れ癒し',
      '夜の太鼓に心が躍る',
    ],
    banner: Day4BannerImage,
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

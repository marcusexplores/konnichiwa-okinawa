import { ComponentType } from 'react';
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

interface ItineraryDay extends MetadataConfiguration {
  component?: ComponentType;
}

export const days: ItineraryDay[] = [
  {
    url: routes.itinerary.day0,
    title: 'Day 0',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay0,
  },
  {
    url: routes.itinerary.day1,
    title: 'Day 1',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay1,
  },
  {
    url: routes.itinerary.day2,
    title: 'Day 2',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay2,
  },
  {
    url: routes.itinerary.day3,
    title: 'Day 3',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay3,
  },
  {
    url: routes.itinerary.day4,
    title: 'Day 4',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay4,
  },
  {
    url: routes.itinerary.day5,
    title: 'Day 5',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay5,
  },
  {
    url: routes.itinerary.day6,
    title: 'Day 6',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay6,
  },
  {
    url: routes.itinerary.day7,
    title: 'Day 7',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay7,
  },
  {
    url: routes.itinerary.day8,
    title: 'Day 8',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay8,
  },
  {
    url: routes.itinerary.day9,
    title: 'Day 9',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay9,
  },
  {
    url: routes.itinerary.day10,
    title: 'Day 10',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay10,
  },
  {
    url: routes.itinerary.day11,
    title: 'Day 11',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay11,
  },
  {
    url: routes.itinerary.day12,
    title: 'Day 12',
    description: 'Itinerary',
    socialMediaDescription: 'Itinerary',
    component: ItineraryDay12,
  },
];

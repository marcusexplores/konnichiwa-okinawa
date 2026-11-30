import { ComponentType } from 'react';
import { routes } from '@/src/common/utilities/routes';
import { MetadataConfiguration } from '@/src/common/utilities/site';
import { ItineraryDay0 } from './ItineraryDay0';
import { ItineraryDay1 } from './ItineraryDay1';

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
];

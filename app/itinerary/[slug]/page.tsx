import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { configureMetadata } from '@/src/common/utilities/site';
import { days } from '@/src/domains/itinerary';

export const generateStaticParams = () => {
  return days.map((day) => ({
    slug: day.url.replace('/itinerary/', ''), // extracts 'day-0', 'day-1', etc.
  }));
};

export async function generateMetadata({
  params,
}: ItineraryDayPageProps): Promise<Metadata> {
  const { slug } = await params;
  const currentDay = days.find((day) => day.url === `/itinerary/${slug}`);

  if (!currentDay) {
    return {};
  }

  return configureMetadata({
    url: currentDay.url,
    title: currentDay.title,
    description: currentDay.description,
    socialMediaDescription: currentDay.socialMediaDescription,
    type: 'article',
  });
}

interface ItineraryDayPageProps {
  params: Promise<{ slug: string }>;
}

export default async function ItineraryDayPage({
  params,
}: ItineraryDayPageProps) {
  const { slug } = await params;
  const currentDay = days.find((day) => day.url === `/itinerary/${slug}`);

  if (!currentDay || !currentDay.component) {
    notFound();
  }

  const ItineraryDay = currentDay.component;

  return <ItineraryDay />;
}

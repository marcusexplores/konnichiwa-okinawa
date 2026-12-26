import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageSection } from '@/src/common/components/layout';
import { Pagination } from '@/src/common/components/pagination';
import { configureMetadata } from '@/src/common/utilities/site';
import { days, ItineraryDayBanner } from '@/src/domains/itinerary';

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
  const currentDayNumber = days.findIndex(
    (day) => day.url === `/itinerary/${slug}`,
  );
  const currentDay = days[currentDayNumber];

  if (!currentDay || !currentDay.component) {
    notFound();
  }

  const ItineraryDay = currentDay.component;

  return (
    <div>
      <PageSection type="header-banner">
        <ItineraryDayBanner
          image={currentDay.banner}
          day={
            currentDayNumber === 0
              ? '0'
              : currentDayNumber.toString().padStart(2, '0')
          }
          date={currentDay.date}
          title={currentDay.headline}
          descriptions={currentDay.poemLines}
        />
      </PageSection>
      <ItineraryDay />
      <PageSection type="final">
        <Pagination
          items={days.map((day, index) => ({
            page: index,
            title: day.headline,
            link: day.url,
          }))}
          currentPage={currentDayNumber}
          unit="Days"
        />
      </PageSection>
    </div>
  );
}

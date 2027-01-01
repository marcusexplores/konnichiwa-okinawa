import { Link } from 'react-aria-components';
import { IconType } from 'react-icons';
import {
  PiFilmStrip,
  PiForkKnife,
  PiGameController,
  PiGlobe,
  PiMapPinAreaFill,
} from 'react-icons/pi';

interface ExternalLinkButtonProps {
  children: string;
  href: string;
  variant?: ExternalLinkVariant;
}

export const ExternalLinkButton = ({
  children,
  href,
  variant,
}: ExternalLinkButtonProps) => {
  const Icon = variant ? VARIANT_ICONS[variant] : PiGlobe;

  return (
    <Link
      className="mx-0.5 inline-flex items-center gap-[0.2em] rounded-md border border-indigo-200 bg-indigo-50 px-1.5 py-0 align-[-0.1em] text-[0.9em] leading-snug font-medium text-indigo-700 transition-colors data-focus-visible:outline-2 data-focus-visible:outline-offset-1 data-focus-visible:outline-indigo-600 data-hovered:border-indigo-300 data-hovered:bg-indigo-100 data-pressed:bg-indigo-200"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Icon className="size-[1em] shrink-0 translate-y-[0.5px]" />
      {children}
    </Link>
  );
};

type ExternalLinkVariant = 'location' | 'food' | 'film' | 'game';

const VARIANT_ICONS: Record<ExternalLinkVariant, IconType> = {
  location: PiMapPinAreaFill,
  food: PiForkKnife,
  film: PiFilmStrip,
  game: PiGameController,
};

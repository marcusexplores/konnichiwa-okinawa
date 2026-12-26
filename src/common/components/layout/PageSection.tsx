import { ReactNode } from 'react';
import { tv, type VariantProps } from 'tailwind-variants';

type PageSectionProps = VariantProps<typeof container> & {
  children: ReactNode;
  className?: string;
};

export const PageSection = ({
  children,
  type,
  className,
}: PageSectionProps) => {
  return <div className={container({ type, className })}>{children}</div>;
};

const STANDARD_STYLES = [
  'pt-10',
  'sm:pt-12',
  'md:pt-14 md:text-lg',
  'lg:pt-16 lg:text-xl',
  '2xl:pt-18 2xl:text-2xl',
];

const container = tv({
  base: [
    'mx-auto max-w-7xl',
    'px-4',
    'sm:px-6',
    'md:px-10',
    'lg:px-16',
    '2xl:px-0',
  ],
  variants: {
    type: {
      standard: STANDARD_STYLES,
      'header-banner': ['px-0', 'sm:px-0', 'md:pt-19'],
      final: [
        ...STANDARD_STYLES,
        'pb-10',
        'sm:pb-12',
        'md:pb-14',
        'lg:pb-16',
        '2xl:pb-18',
      ],
    },
  },
  defaultVariants: {
    type: 'standard',
  },
});

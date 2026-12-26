'use client';

import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { PiArrowLeftBold, PiArrowRightBold } from 'react-icons/pi';

interface PaginationItem {
  page: number;
  title: string;
  link: string;
}

interface PaginationProps {
  items: PaginationItem[];
  currentPage: number;
  unit: string;
}

export const Pagination = ({ items, currentPage, unit }: PaginationProps) => {
  if (items.length === 0) return null;

  const currentIndex = items.findIndex((item) => item.page === currentPage);
  if (currentIndex === -1) return null;

  const prevItem = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextItem =
    currentIndex < items.length - 1 ? items[currentIndex + 1] : null;
  const lastPage = items[items.length - 1].page;

  return (
    <div className="mx-auto w-full px-6">
      <div className="flex items-center justify-between gap-4">
        {/* Previous Navigation */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            {prevItem ? (
              <motion.div
                key={`prev-${prevItem.page}`}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
              >
                <Link
                  href={prevItem.link}
                  className="group flex cursor-pointer items-center gap-4 text-left outline-none"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg shadow-slate-200/40 transition-all group-hover:bg-slate-50 group-hover:shadow-xl">
                    <PiArrowLeftBold className="h-5 w-5 text-slate-600 transition-transform group-hover:-translate-x-1" />
                  </div>
                  <div className="hidden md:block">
                    <span className="mb-0.5 block text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                      Previous
                    </span>
                    <span className="block text-sm leading-tight font-medium text-slate-900">
                      {prevItem.title || `Day ${prevItem.page}`}
                    </span>
                  </div>
                </Link>
              </motion.div>
            ) : (
              <div className="h-12 w-12" />
            )}
          </AnimatePresence>
        </div>

        {/* Center Indicator: Clean Counter */}
        <div className="flex flex-col items-center justify-center px-8">
          <div className="flex items-baseline gap-1">
            <span className="text-2xl font-black text-slate-900 tabular-nums">
              {currentPage}
            </span>
            <span className="text-xl font-light text-slate-300">/</span>
            <span className="font-medium text-slate-400 tabular-nums">
              {lastPage}
            </span>
          </div>
          <span className="mt-1 text-[10px] font-bold tracking-[0.3em] text-slate-400 uppercase">
            {unit}
          </span>
        </div>

        {/* Next Navigation */}
        <div className="flex flex-1 justify-end">
          <AnimatePresence mode="wait">
            {nextItem ? (
              <motion.div
                key={`next-${nextItem.page}`}
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 10 }}
              >
                <Link
                  href={nextItem.link}
                  className="group flex cursor-pointer items-center gap-4 text-right outline-none"
                >
                  <div className="hidden md:block">
                    <span className="mb-0.5 block text-[10px] font-bold tracking-[0.2em] text-slate-400 uppercase">
                      Next
                    </span>
                    <span className="block text-sm leading-tight font-medium text-slate-900">
                      {nextItem.title || `Day ${nextItem.page}`}
                    </span>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-lg shadow-slate-200/40 transition-all group-hover:bg-slate-50 group-hover:shadow-xl">
                    <PiArrowRightBold className="h-5 w-5 text-slate-600 transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              </motion.div>
            ) : (
              <div className="h-12 w-12" />
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

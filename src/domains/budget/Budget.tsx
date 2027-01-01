'use client';

import { Donut } from '@/src/common/components/donut';
import {
  PageHeader,
  PageSection,
  PageTitle,
} from '@/src/common/components/layout';
import {
  breakdowns,
  getExpenses,
  getTotalSumDisplay,
} from '@/src/repositories/finance';

export const Budget = () => {
  return (
    <div>
      <PageHeader>
        <PageTitle value="Budget" />
      </PageHeader>
      <PageSection className="flex items-center justify-center">
        <Donut
          data={expenses}
          centerDefaultPrimaryText={getTotalSumDisplay()}
          centerDefaultSecondaryText="per person"
          classNames={{
            root: 'h-100 w-full sm:h-125 md:w-2xl lg:w-4xl xl:h-180',
          }}
        />
      </PageSection>
      <PageSection className="flex flex-col gap-2">
        {breakdowns.map((group) => (
          <div key={group.category}>
            <div>
              <span className="font-semibold">
                {group.category}: {group.display}
              </span>
            </div>

            <ul>
              {group.breakdown.map((item, index) => (
                <li key={`${group.category}-${item.name}-${index}`}>
                  <span>
                    {item.name} {item.display}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </PageSection>
    </div>
  );
};

const expenses = getExpenses().map((expense) => ({
  label: expense.category,
  value: expense.amount,
  display: expense.display,
}));

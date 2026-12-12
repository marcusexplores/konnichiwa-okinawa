import accommodation from '@/src/data/finance/breakdown-accommodation.json';
import communication from '@/src/data/finance/breakdown-communication.json';
import entertainment from '@/src/data/finance/breakdown-entertainment.json';
import flight from '@/src/data/finance/breakdown-flight.json';
import food from '@/src/data/finance/breakdown-food.json';
import insurance from '@/src/data/finance/breakdown-insurance.json';
import others from '@/src/data/finance/breakdown-others.json';
import transportation from '@/src/data/finance/breakdown-transport.json';
import { formatMoneySgd } from './format';

type BreakdownItem = {
  name: string;
  amount: number;
};

const sumAmounts = (items: BreakdownItem[]) =>
  items.reduce((sum, item) => sum + item.amount, 0);

const buildCategoryEntry = (category: string, items: BreakdownItem[]) => {
  const totalAmount = sumAmounts(items);

  return {
    category,
    totalAmount,
    display: formatMoneySgd(totalAmount),
    breakdown: items.map((item) => ({
      ...item,
      display: formatMoneySgd(item.amount),
    })),
  };
};

export const breakdowns = [
  buildCategoryEntry('Accommodation', accommodation),
  buildCategoryEntry('Communication', communication),
  buildCategoryEntry('Entertainment', entertainment),
  buildCategoryEntry('Flight', flight),
  buildCategoryEntry('Food', food),
  buildCategoryEntry('Insurance', insurance),
  buildCategoryEntry('Others', others),
  buildCategoryEntry('Transportation', transportation),
];

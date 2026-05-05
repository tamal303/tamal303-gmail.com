
export type SpendingLevel = 'Budget' | 'Mid-range' | 'Premium';

export interface ExpenseIntent {
  intentDescriptionEn: string;
  intentDescriptionBn: string;
  spendingLevel: SpendingLevel;
  className: string; // Tailind class for visual coding
}

export function classifyIntent(amount: number, category: string, monthlyIncome: number): ExpenseIntent {
  const percentOfIncome = (amount / monthlyIncome) * 100;
  
  // Define spending level based on percentage of monthly income
  let spendingLevel: SpendingLevel = 'Mid-range';
  let className = 'text-blue-600 bg-blue-50';

  if (percentOfIncome < 0.5 || amount < 500) {
    spendingLevel = 'Budget';
    className = 'text-emerald-600 bg-emerald-50';
  } else if (percentOfIncome > 5 || amount > 5000) {
    spendingLevel = 'Premium';
    className = 'text-purple-600 bg-purple-50';
  }

  // category-specific intent mapping
  const categoryIntents: Record<string, Record<SpendingLevel, { en: string; bn: string }>> = {
    food: {
      Budget: { en: 'Daily Meal / Grocery', bn: 'প্রতিদিনের খাবার / বাজার' },
      'Mid-range': { en: 'Casual Dining', bn: 'রেস্টুরেন্টে খাওয়া' },
      Premium: { en: 'Premium Treat / Feast', bn: 'দামী খাবার / উৎসব' },
    },
    transport: {
      Budget: { en: 'Public Transport', bn: 'গণপরিবহন' },
      'Mid-range': { en: 'Ride-sharing', bn: 'রাইড শেয়ারিং' },
      Premium: { en: 'Long Distance/Private Travel', bn: 'দীর্ঘ ভ্রমণ / ব্যক্তিগত যাত্রা' },
    },
    shopping: {
      Budget: { en: 'Essential Item', bn: 'প্রয়োজনীয় পণ্য' },
      'Mid-range': { en: 'Style Upgrade', bn: 'শৌখিন কেনাকাটা' },
      Premium: { en: 'Luxury Purchase', bn: 'দামী কেনাকাটা' },
    },
    utility: {
      Budget: { en: 'Monthly Bill', bn: 'মাসিক বিল' },
      'Mid-range': { en: 'Heavy Usage Bill', bn: 'অতিরিক্ত ইউটিলিটি বিল' },
      Premium: { en: 'Annual/Arrear Payment', bn: 'বার্ষিক বা বকেয়া বিল' },
    }
  };

  const defaultIntent = {
    Budget: { en: 'Small Expense', bn: 'সামান্য খরচ' },
    'Mid-range': { en: 'Normal Purchase', bn: 'স্বাভাবিক কেনাকাটা' },
    Premium: { en: 'Significant Spending', bn: 'বড় খরচ' },
  };

  const intentPair = categoryIntents[category.toLowerCase()]?.[spendingLevel] || defaultIntent[spendingLevel];

  return {
    intentDescriptionEn: `${category.charAt(0).toUpperCase() + category.slice(1)} – ${intentPair.en}`,
    intentDescriptionBn: intentPair.bn,
    spendingLevel,
    className
  };
}

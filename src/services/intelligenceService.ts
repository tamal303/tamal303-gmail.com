
export interface MonthlyInsight {
  type: 'positive' | 'warning' | 'neutral';
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
}

export interface FinancialHealthScore {
  total: number;
  spending: number;
  savings: number;
  investment: number;
  risk: number;
  labelEn: string;
  labelBn: string;
  color: string;
}

export interface MonthlyIntelligenceReport {
  month: string;
  healthScore: FinancialHealthScore;
  totalIncome: number;
  totalExpense: number;
  totalInvestment: number;
  savingsRate: number;
  needVsWant: {
    needs: number;
    wants: number;
    savings: number;
  };
  incomeStability: {
    score: number;
    descriptionEn: string;
    descriptionBn: string;
  };
  spendingBehavior: {
    overspendingRate: number; // percentage of income spent
    wastefulCategories: string[];
    efficiency: number; // 0-100
  };
  investmentAnalysis: {
    isActive: boolean;
    riskAlignment: 'Aligned' | 'Misaligned' | 'Conservative';
    suitabilityScore: number;
    descriptionEn: string;
    descriptionBn: string;
  };
  riskClassification: {
    level: 'Low' | 'Medium' | 'High';
    score: number;
    descriptionEn: string;
    descriptionBn: string;
    warningEn?: string;
    warningBn?: string;
  };
  topSpendingCategory: string;
  mistakes: MonthlyInsight[];
  strengths: MonthlyInsight[];
  nextMonthPlan: {
    savingsTarget: number;
    spendingLimit: number;
    investmentSuggestionEn: string;
    investmentSuggestionBn: string;
    behaviorGoalEn: string;
    behaviorGoalBn: string;
  };
}

const NEED_CATEGORIES = ['Food', 'Rent', 'Utilities', 'Medical', 'Education', 'Transport'];
const WANT_CATEGORIES = ['Shopping', 'Entertainment', 'Dining', 'Subscription', 'Travel'];

export type ReportTimeframe = 'weekly' | 'monthly' | 'yearly';

export function generateReport(transactions: any[], monthlyIncome: number, timeframe: ReportTimeframe = 'monthly'): MonthlyIntelligenceReport {
  const now = new Date();
  let title = '';
  let filteredTxs = transactions;

  if (timeframe === 'weekly') {
    const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    filteredTxs = transactions.filter(t => new Date(t.date || Date.now()) >= oneWeekAgo);
    title = 'Past 7 Days';
  } else if (timeframe === 'yearly') {
    const oneYearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    filteredTxs = transactions.filter(t => new Date(t.date || Date.now()) >= oneYearAgo);
    title = now.getFullYear().toString();
  } else {
    title = now.toLocaleString('default', { month: 'long' });
  }
  
  const expenses = filteredTxs.filter(t => t.type === 'expense');
  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
  
  const adjustedIncome = timeframe === 'weekly' ? monthlyIncome / 4 : timeframe === 'yearly' ? monthlyIncome * 12 : monthlyIncome;
  const savings = Math.max(0, adjustedIncome - totalExpense);
  const savingsRate = (savings / adjustedIncome) * 100;

  // Need vs Want Analysis
  let needAmount = 0;
  let wantAmount = 0;
  
  expenses.forEach(t => {
    if (NEED_CATEGORIES.includes(t.category)) {
      needAmount += t.amount;
    } else {
      wantAmount += t.amount;
    }
  });

  const totalBudget = adjustedIncome || 1;
  const needVsWant = {
    needs: (needAmount / totalBudget) * 100,
    wants: (wantAmount / totalBudget) * 100,
    savings: savingsRate
  };

  // Income Stability Analysis
  const incomeTransactions = filteredTxs.filter(t => t.type === 'income');
  const stabilityScore = incomeTransactions.length >= 1 ? 85 : 40; 
  
  const stabilityData = {
    score: stabilityScore,
    descriptionEn: stabilityScore > 70 ? 'High (Salaried/Consistent)' : 'Moderate (Variable/Business)',
    descriptionBn: stabilityScore > 70 ? 'খুব উচ্চ (নিয়মিত বেতন)' : 'মধ্যম (অনিয়মিত আয়)'
  };

  // Category analysis
  const categoryTotals: Record<string, number> = {};
  expenses.forEach(t => {
    categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
  });

  const sortedCategories = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
  const topCategory = sortedCategories[0]?.[0] || 'None';

  // Spending Behavior Analysis
  const overspendingRate = (totalExpense / (adjustedIncome || 1)) * 100;
  const wastefulCategories: string[] = [];
  
  // Categorical waste detection
  Object.entries(categoryTotals).forEach(([cat, amount]) => {
    if (WANT_CATEGORIES.includes(cat)) {
      if (amount > adjustedIncome * 0.15) wastefulCategories.push(cat);
    }
  });

  const spendingEfficiency = Math.max(0, 100 - (overspendingRate > 100 ? (overspendingRate - 100) * 2 : (needVsWant.wants * 0.5)));

  const spendingBehavior = {
    overspendingRate,
    wastefulCategories,
    efficiency: spendingEfficiency
  };

  // Investment Behavior Analysis
  const investments = filteredTxs.filter(t => t.type === 'investment');
  const totalInvestment = investments.reduce((sum, t) => sum + t.amount, 0);
  const investmentRatio = (totalInvestment / (adjustedIncome || 1)) * 100;
  
  const hasMultipleInstruments = new Set(investments.map(i => i.category)).size > 1;
  const isHighRisk = investments.some(i => i.category === 'Stocks' || i.category === 'Crypto');

  let riskAlignment: 'Aligned' | 'Misaligned' | 'Conservative' = 'Conservative';
  if (isHighRisk && investmentRatio < 5) riskAlignment = 'Conservative';
  else if (isHighRisk && investmentRatio > 30) riskAlignment = 'Misaligned';
  else if (investmentRatio > 10) riskAlignment = 'Aligned';

  const investmentAnalysis = {
    isActive: totalInvestment > 0,
    riskAlignment,
    suitabilityScore: totalInvestment > 0 ? (hasMultipleInstruments ? 90 : 65) : 0,
    descriptionEn: totalInvestment > 0 
      ? `You are investing ${investmentRatio.toFixed(1)}% of your income. ${hasMultipleInstruments ? 'Good diversification.' : 'Consider diversifying.'}`
      : 'No active investments detected this period.',
    descriptionBn: totalInvestment > 0
      ? `আপনি আয়ের ${investmentRatio.toFixed(1)}% বিনিয়োগ করছেন। ${hasMultipleInstruments ? 'বৈচিত্র্যময় বিনিয়োগ ভালো।' : 'বিনিয়োগে বৈচিত্র্য আনুন।'}`
      : 'এই সময়ে কোনো বিনিয়োগ পাওয়া যায়নি।'
  };

  // Financial Risk Score
  let riskScore = 0;
  if (overspendingRate > 100) riskScore += 40;
  if (savingsRate < 10) riskScore += 30;
  if (stabilityScore < 50) riskScore += 20;
  if (needVsWant.wants > 50) riskScore += 10;

  let riskLevel: 'Low' | 'Medium' | 'High' = 'Low';
  if (riskScore >= 70) riskLevel = 'High';
  else if (riskScore >= 40) riskLevel = 'Medium';

  const riskClassification = {
    level: riskLevel,
    score: riskScore,
    descriptionEn: riskLevel === 'High' ? 'High financial vulnerability. Reduce "Wants" immediately.' : 
                   riskLevel === 'Medium' ? 'Moderate risk. Increase emergency fund buffer.' : 
                   'Low risk. Your financial pattern is sustainable.',
    descriptionBn: riskLevel === 'High' ? 'উচ্চ আর্থিক ঝুঁকি। দ্রুত অপ্রয়োজনীয় খরচ কমান।' : 
                   riskLevel === 'Medium' ? 'মাঝারি ঝুঁকি। জরুরি তহবিল বৃদ্ধি করুন।' : 
                   'কম ঝুঁকি। আপনার আর্থিক অবস্থা স্থিতিশীল।'
  };

  // 0-100 Health Score Breakdown
  const spendingScoreBreakdown = Math.min(25, (spendingEfficiency / 100) * 25);
  const savingsScoreBreakdown = Math.min(25, (savingsRate / 20) * 25);
  const investmentScoreBreakdown = Math.min(25, (investmentRatio / 15) * 25);
  const stabilityRiskScore = 25 - (riskScore / 100) * 25;
  const totalHealthScore = Math.floor(spendingScoreBreakdown + savingsScoreBreakdown + investmentScoreBreakdown + stabilityRiskScore);

  const getScoreData = (s: number) => {
    if (s >= 80) return { labelEn: 'Excellent', labelBn: 'চমৎকার', color: 'text-emerald-500' };
    if (s >= 60) return { labelEn: 'Good', labelBn: 'ভালো', color: 'text-blue-500' };
    if (s >= 40) return { labelEn: 'Fair', labelBn: 'মোটামুটি', color: 'text-amber-500' };
    return { labelEn: 'Critical', labelBn: 'সতর্ক অবস্থান', color: 'text-rose-500' };
  };

  const scoreData = getScoreData(totalHealthScore);

  const mistakes: MonthlyInsight[] = [];
  const strengths: MonthlyInsight[] = [];
  
  // --- MISTAKES ---
  if (overspendingRate > 100) {
    mistakes.push({
      type: 'warning',
      titleEn: 'Critical Overspending',
      titleBn: 'ভয়াবহ অতিরিক্ত ব্যয়',
      descriptionEn: `You spent ${(overspendingRate - 100).toFixed(1)}% more than your income this period. Debt risk is high.`,
      descriptionBn: `এই সময়ে আয়ের তুলনায় ${(overspendingRate - 100).toFixed(1)}% বেশি খরচ হয়েছে। ঋণের ঝুঁকি বাড়ছে।`
    });
  }

  if (wastefulCategories.length > 0) {
    mistakes.push({
      type: 'warning',
      titleEn: 'Budget Leakage',
      titleBn: 'অপ্রয়োজনীয় ব্যয়ের উৎস',
      descriptionEn: `Spending in ${wastefulCategories.join(', ')} is higher than recommended benchmarks.`,
      descriptionBn: `${wastefulCategories.join(', ')} খাতে ব্যয়ের পরিমাণ লক্ষ্যমাত্রার চেয়ে অনেক বেশি।`
    });
  }

  // --- STRENGTHS ---
  if (savingsRate >= 20) {
    strengths.push({
      type: 'positive',
      titleEn: 'Savings Champion',
      titleBn: 'সঞ্চয়ে সাফল্য',
      descriptionEn: `Excellent consistency! You saved ${savingsRate.toFixed(1)}% of your income this period.`,
      descriptionBn: `চমৎকার! আপনি আপনার আয়ের ${savingsRate.toFixed(1)}% সঞ্চয় করতে সক্ষম হয়েছেন।`
    });
  }

  if (totalInvestment > adjustedIncome * 0.1) {
    strengths.push({
      type: 'positive',
      titleEn: 'Active Wealth Builder',
      titleBn: 'ভবিষ্যৎ পরিকল্পনা',
      descriptionEn: 'You are consistently moving money into assets. This builds long-term security.',
      descriptionBn: 'আপনি নিয়মিত বিনিয়োগ করছেন, যা দীর্ঘমেয়াদী আর্থিক স্বচ্ছলতা নিশ্চিত করবে।'
    });
  }

  const nextMonthPlan = {
    savingsTarget: Math.floor(adjustedIncome * 0.25),
    spendingLimit: Math.floor(adjustedIncome * 0.70),
    investmentSuggestionEn: investmentRatio < 10 ? 'Start a ৳2,000 DPS on salary date.' : 'Increase Sanchaypatra allocation.',
    investmentSuggestionBn: investmentRatio < 10 ? 'বেতনের দিনেই অন্তত ২০০০ টাকার ডিপিএস শুরু করুন।' : 'সঞ্চয়পত্রের পরিমাণ বৃদ্ধি করুন।',
    behaviorGoalEn: overspendingRate > 100 ? 'Reduce dining/shopping by 15%.' : 'Automate savings on payday.',
    behaviorGoalBn: overspendingRate > 100 ? 'বাইরে খাওয়া বা কেনাকাটা ১৫% কমিয়ে আনুন।' : 'বেতনের দিনেই সঞ্চয় আলাদা করে ফেলুন।'
  };

  return {
    month: title,
    healthScore: {
      total: totalHealthScore,
      spending: spendingScoreBreakdown,
      savings: savingsScoreBreakdown,
      investment: investmentScoreBreakdown,
      risk: stabilityRiskScore,
      ...scoreData
    },
    totalIncome: adjustedIncome,
    totalExpense,
    savingsRate,
    needVsWant,
    incomeStability: stabilityData,
    spendingBehavior,
    investmentAnalysis,
    riskClassification,
    totalInvestment,
    topSpendingCategory: topCategory,
    mistakes: mistakes.slice(0, 3),
    strengths: strengths.slice(0, 3),
    nextMonthPlan
  };
}

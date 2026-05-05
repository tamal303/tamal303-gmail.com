/**
 * Decision Engine for Money Master
 * Handles Bangladesh-specific financial rules
 */

export interface FinancialStats {
  monthlyIncome: number;
  fixedExpenses: number;
  totalExpenses: number;
  weeklyExpenses: number;
  wantExpenses: number;
  needExpenses: number;
  incomeType: string;
  financialGoal: string;
}

export interface DecisionOutput {
  dailySpendLimit: number;
  monthlySavingsTarget: number;
  savingsRate: number;
  alerts: string[];
  recommendations: string[];
  goalProgress: number;
}

export function runDecisionEngine(stats: FinancialStats): DecisionOutput {
  const { monthlyIncome, fixedExpenses, totalExpenses, wantExpenses, weeklyExpenses, financialGoal } = stats;
  const alerts: string[] = [];
  let recommendations: string[] = [];

  // Rule 1: Savings = 20% default
  let savingsRate = 0.20;
  
  // Rule 2: If income < 20k -> prioritize survival + fixed savings
  if (monthlyIncome < 20000) {
    savingsRate = 0.10; // Lower target for low income to ensure survival
    alerts.push("Income is below 20k. Focus on essential survival and a small (10%) emergency fund.");
    recommendations = ["Start a small DPS (৳500/month) at a bank for discipline.", "Build a 3-month emergency fund in a separate account."];
  } else if (monthlyIncome >= 20000 && monthlyIncome <= 50000) {
    // Rule 3: If income 20k-50k -> suggest DPS
    recommendations = [
      "Open a Monthly DPS (৳2000-৳5000) for consistent savings.",
      "Consider 3-Monthly Sanchaypatra for safe, government-backed returns.",
      "Keep an emergency fund in a high-interest savings account (FDR for 3-6 months)."
    ];
  } else if (monthlyIncome > 50000) {
    recommendations = [
      "Diversify with larger Sanchaypatra investments (Paribar/Teen Mash Antor).",
      "Look into low-cost Mutual Funds or Stock Market (DSE) for long-term growth.",
      "Consider investing in a small side business or skill development."
    ];
  }

  const monthlySavingsTarget = monthlyIncome * savingsRate;
  
  // Daily Spend Limit calculation: 
  // (Remaining Income - Monthly Savings Target - Fixed Expenses) / 30
  const discretionaryIncome = monthlyIncome - monthlySavingsTarget - fixedExpenses;
  const dailySpendLimit = Math.max(0, Math.floor(discretionaryIncome / 30));

  // Weekly Alert: 7 * daily limit
  const weeklyLimit = dailySpendLimit * 7;
  if (weeklyExpenses > weeklyLimit && weeklyLimit > 0) {
    alerts.push(`Weekly Alert: You've spent ৳${weeklyExpenses.toLocaleString()} this week, exceeding your weekly limit of ৳${weeklyLimit.toLocaleString()}.`);
  }

  // Rule 4: If WANT spending > 30% -> trigger warning
  const wantPercentage = (wantExpenses / monthlyIncome) * 100;
  if (wantPercentage > 30) {
    alerts.push(`Warning: Your 'Want' spending is ${wantPercentage.toFixed(1)}%, which exceeds the 30% limit. Try to cut back on optional expenses.`);
  }

  // General overspending check
  if (totalExpenses > (monthlyIncome - monthlySavingsTarget)) {
    alerts.push("Emergency: You are spending more than your budget allows! You're dipping into your savings.");
  }

  // Goal Progress Alert
  const currentSavings = Math.max(0, monthlyIncome - totalExpenses);
  const goalProgress = (currentSavings / monthlySavingsTarget) * 100;
  
  if (goalProgress >= 100) {
    alerts.push(`Achievement: You've hit your monthly savings target for your ${financialGoal.replace('_', ' ')}! Keep it up.`);
  } else if (goalProgress > 0 && goalProgress < 50) {
    alerts.push(`Goal Progress: You're at ${goalProgress.toFixed(0)}% of your monthly savings target. There's still time to reach it!`);
  }

  return {
    dailySpendLimit,
    monthlySavingsTarget,
    savingsRate,
    alerts,
    recommendations,
    goalProgress
  };
}

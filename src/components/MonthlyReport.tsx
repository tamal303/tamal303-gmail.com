
import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, TrendingDown, Target, Brain, ArrowUpRight, 
  CheckCircle2, AlertTriangle, Info, Calendar, PieChart,
  Zap, Flame, Gauge, ShieldAlert
} from 'lucide-react';
import { MonthlyIntelligenceReport } from '../services/intelligenceService';

interface MonthlyReportProps {
  report: MonthlyIntelligenceReport;
  onClose: () => void;
}

export default function MonthlyReport({ report, onClose }: MonthlyReportProps) {
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-md">
      <motion.div 
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white w-full max-w-2xl sm:rounded-[3rem] h-full sm:h-auto sm:max-h-[85vh] overflow-hidden flex flex-col shadow-2xl"
      >
        {/* Header */}
        <div className="bg-gray-900 p-8 text-white relative">
          <div className="flex justify-between items-start mb-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-400">Monthly Intelligence Report</span>
              </div>
              <h2 className="text-3xl font-black tracking-tight">{report.month} Summary</h2>
            </div>
            <button 
              onClick={onClose}
              className="w-10 h-10 bg-white/10 rounded-2xl flex items-center justify-center hover:bg-white/20 transition-colors"
            >
              <TrendingDown className="w-5 h-5 rotate-45" />
            </button>
          </div>

          <div className="flex gap-8 items-center">
            <div className="flex-1">
              <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Financial Health Score</p>
              <div className="flex items-baseline gap-2">
                <span className={`text-5xl font-black ${report.healthScore.color}`}>{report.healthScore.total}</span>
                <span className="text-sm font-bold text-gray-400">/ 100</span>
              </div>
            </div>
            <div className="px-6 py-3 bg-white/5 rounded-2xl border border-white/10 text-right">
              <p className="text-[9px] font-black uppercase tracking-widest text-gray-400 mb-1">Status</p>
              <p className={`text-sm font-black ${report.healthScore.color}`}>{report.healthScore.labelEn}</p>
              <p className="text-[10px] text-gray-500 font-bold">{report.healthScore.labelBn}</p>
            </div>
          </div>
          
          {/* Health Breakdown */}
          <div className="mt-8 grid grid-cols-4 gap-2">
            {[
              { label: 'Spend', score: report.healthScore.spending, color: 'bg-rose-500' },
              { label: 'Save', score: report.healthScore.savings, color: 'bg-emerald-500' },
              { label: 'Invest', score: report.healthScore.investment, color: 'bg-blue-500' },
              { label: 'Risk', score: report.healthScore.risk, color: 'bg-amber-500' }
            ].map((d, i) => (
              <div key={i} className="bg-white/5 p-2 rounded-xl border border-white/5">
                <p className="text-[7px] font-black uppercase tracking-widest text-gray-500 mb-1">{d.label}</p>
                <div className="h-1 bg-white/10 rounded-full overflow-hidden">
                  <div className={`h-full ${d.color}`} style={{ width: `${(d.score / 25) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
          
          <Brain className="absolute -right-4 -bottom-4 w-32 h-32 text-white/5" />
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 space-y-10">
          {/* High Risk Warning */}
          {report.riskClassification.level === 'High' && (
            <motion.div 
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              className="bg-rose-50 border-2 border-rose-100 rounded-3xl p-6 flex gap-4 items-start"
            >
              <ShieldAlert className="w-8 h-8 text-rose-600 shrink-0" />
              <div>
                <h4 className="text-sm font-black text-rose-900 uppercase tracking-tight">Financial Risk Warning</h4>
                <p className="text-xs text-rose-700 font-bold mt-1">{report.riskClassification.warningEn || report.riskClassification.descriptionEn}</p>
                <p className="text-[10px] text-rose-600 mt-0.5 italic">{report.riskClassification.warningBn || report.riskClassification.descriptionBn}</p>
              </div>
            </motion.div>
          )}

          {/* Monthly Financial Summary (Strict Schema) */}
          <div className="space-y-4">
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight flex items-center gap-2 px-2">
              <PieChart className="w-5 h-5 text-gray-400" />
              1. Monthly Financial Summary
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="bg-gray-50 rounded-3xl p-5 border border-gray-100 flex flex-col items-center text-center">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Income</p>
                <p className="text-base font-black text-gray-900">৳{report.totalIncome.toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 rounded-3xl p-5 border border-gray-100 flex flex-col items-center text-center">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Total Expenses</p>
                <p className="text-base font-black text-rose-600">৳{report.totalExpense.toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 rounded-3xl p-5 border border-gray-100 flex flex-col items-center text-center">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Savings Achieved</p>
                <p className="text-base font-black text-emerald-600">৳{(report.totalIncome - report.totalExpense).toLocaleString()}</p>
              </div>
              <div className="bg-gray-50 rounded-3xl p-5 border border-gray-100 flex flex-col items-center text-center">
                <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Investment Amount</p>
                <p className="text-base font-black text-blue-600">৳{report.totalInvestment.toLocaleString()}</p>
              </div>
            </div>
          </div>

          {/* Behavior Audit: Mistakes & Strengths */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
             {/* What Went Wrong */}
             <div className="space-y-4">
                <h3 className="text-[10px] font-black text-rose-600 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                  <Flame className="w-4 h-4" />
                  What Went Wrong
                </h3>
                <div className="space-y-3">
                  {report.mistakes.map((insight, idx) => (
                    <div key={idx} className="bg-rose-50/50 border border-rose-100 rounded-2xl p-4">
                      <h4 className="text-[10px] font-black text-rose-900 uppercase mb-1">{insight.titleEn} ({insight.titleBn})</h4>
                      <p className="text-[10px] text-rose-700 font-medium leading-relaxed">{insight.descriptionEn}</p>
                    </div>
                  ))}
                  {report.mistakes.length === 0 && (
                     <p className="text-[10px] text-gray-400 font-bold italic px-2">No critical mistakes detected.</p>
                  )}
                </div>
             </div>

             {/* What You Did Well */}
             <div className="space-y-4">
                <h3 className="text-[10px] font-black text-emerald-600 uppercase tracking-[0.2em] px-2 flex items-center gap-2">
                  <Zap className="w-4 h-4" />
                  What You Did Well
                </h3>
                <div className="space-y-3">
                  {report.strengths.map((insight, idx) => (
                    <div key={idx} className="bg-emerald-50/50 border border-emerald-100 rounded-2xl p-4">
                      <h4 className="text-[10px] font-black text-emerald-900 uppercase mb-1">{insight.titleEn} ({insight.titleBn})</h4>
                      <p className="text-[10px] text-emerald-700 font-medium leading-relaxed">{insight.descriptionEn}</p>
                    </div>
                  ))}
                </div>
             </div>
          </div>

          {/* Next Month Plan */}
          <div className="bg-gray-900 rounded-[3rem] p-8 text-white">
            <div className="flex items-center gap-2 mb-8">
              <Target className="w-6 h-6 text-emerald-400" />
              <div>
                <h3 className="text-xl font-black uppercase tracking-tight">Next Month Action Plan</h3>
                <p className="text-[10px] text-gray-400 font-bold">STRICT TARGETS & GOALS</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-[8px] font-black text-emerald-400 uppercase tracking-widest mb-1">Savings Target</p>
                <p className="text-xl font-black">৳{report.nextMonthPlan.savingsTarget.toLocaleString()}</p>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl p-4">
                <p className="text-[8px] font-black text-rose-400 uppercase tracking-widest mb-1">Spending Limit</p>
                <p className="text-xl font-black">৳{report.nextMonthPlan.spendingLimit.toLocaleString()}</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex gap-4 items-start bg-white/5 p-5 rounded-3xl border border-white/10">
                <TrendingUp className="w-5 h-5 text-blue-400 shrink-0 mt-1" />
                <div>
                  <p className="text-[8px] font-black text-blue-400 uppercase mb-1">Investment Suggestion</p>
                  <p className="text-xs font-bold">{report.nextMonthPlan.investmentSuggestionEn}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{report.nextMonthPlan.investmentSuggestionBn}</p>
                </div>
              </div>

              <div className="flex gap-4 items-start bg-white/5 p-5 rounded-3xl border border-white/10">
                <Gauge className="w-5 h-5 text-amber-400 shrink-0 mt-1" />
                <div>
                  <p className="text-[8px] font-black text-amber-400 uppercase mb-1">Behavior Correction</p>
                  <p className="text-xs font-bold">{report.nextMonthPlan.behaviorGoalEn}</p>
                  <p className="text-[10px] text-gray-400 mt-0.5">{report.nextMonthPlan.behaviorGoalBn}</p>
                </div>
              </div>
            </div>
            
            <button
               onClick={onClose}
               className="w-full mt-10 py-5 bg-emerald-600 text-white rounded-[2rem] font-black text-sm hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/20"
            >
              Commit to Improvement
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

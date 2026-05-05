
import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, Shield, Clock, Info, ArrowRight, CheckCircle2, 
  HelpCircle, Target, Wallet, AlertCircle, X, ChevronRight 
} from 'lucide-react';
import { 
  InvestmentProduct, 
  RiskLevel, 
  GoalType, 
  getInvestmentRecommendations 
} from '../services/investmentService';

export default function InvestmentPlanner() {
  const [amount, setAmount] = useState('');
  const [risk, setRisk] = useState<RiskLevel>('Low');
  const [goal, setGoal] = useState<GoalType>('savings_growth');
  const [showResults, setShowResults] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<InvestmentProduct | null>(null);

  const recommendations = useMemo(() => {
    if (!showResults) return [];
    return getInvestmentRecommendations({
      amount: Number(amount) || 0,
      goal,
      riskPreference: risk
    });
  }, [showResults, amount, goal, risk]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount) setShowResults(true);
  };

  return (
    <div className="pb-24">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white">
            <Shield className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-xl font-black text-gray-900 tracking-tight">Safe Investments</h2>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Bangladesh Investment Guidance</p>
          </div>
        </div>
        <p className="text-xs text-gray-500 font-medium leading-relaxed mt-4">
          Growing your money doesn't have to be risky. We recommend government-backed and bank-secured options to ensure your capital stays safe.
        </p>
      </div>

      {/* Input Form */}
      <motion.div 
        layout
        className="bg-white rounded-[2.5rem] border border-gray-100 p-6 shadow-sm mb-8"
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">
              Investment Amount (বিনিয়োগের পরিমাণ)
            </label>
            <div className="relative">
              <span className="absolute left-6 top-1/2 -translate-y-1/2 text-2xl font-black text-gray-400">৳</span>
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0"
                className="w-full bg-gray-50 border-none rounded-3xl py-6 pl-12 pr-6 text-2xl font-black focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-gray-200"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">
                Risk Level (ঝুঁকির মাত্রা)
              </label>
              <div className="flex bg-gray-100 p-1 rounded-2xl">
                {(['Low', 'Medium', 'High'] as RiskLevel[]).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setRisk(r)}
                    className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all ${
                      risk === r ? 'bg-white shadow-sm text-emerald-700' : 'text-gray-400'
                    }`}
                  >
                    {r.toUpperCase()}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3 block">
                Your Goal (আপনার লক্ষ্য)
              </label>
              <select
                value={goal}
                onChange={(e) => setGoal(e.target.value as GoalType)}
                className="w-full bg-gray-50 border-none rounded-2xl py-3 px-4 text-xs font-bold focus:ring-2 focus:ring-emerald-500 appearance-none"
              >
                <option value="savings_growth">Savings Growth</option>
                <option value="emergency_fund">Emergency Fund</option>
                <option value="retirement">Retirement</option>
                <option value="short_term">Short-term Deposit</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-emerald-600 transition-colors"
          >
            Find Best Options (সেরা অপশন দেখুন)
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
      </motion.div>

      {/* Results Section */}
      <AnimatePresence>
        {showResults && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">Structured Recommendations</h3>
              <span className="text-[10px] font-bold text-gray-400">{recommendations.length} Options Found</span>
            </div>

            {recommendations.length > 0 ? (
              recommendations.map((product) => (
                <motion.div
                  key={product.id}
                  whileHover={{ scale: 1.01 }}
                  className="bg-white rounded-3xl border border-gray-100 p-5 shadow-sm overflow-hidden relative group"
                >
                  {product.isGovernmentBacked && (
                    <div className="absolute top-0 right-0 px-4 py-1 bg-emerald-600 text-white text-[8px] font-black uppercase tracking-widest rounded-bl-xl">
                      Govt. Backed 🇧🇩
                    </div>
                  )}

                  <div className="flex gap-4 items-start mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
                      <Target className="w-6 h-6" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{product.provider}</span>
                      </div>
                      <h4 className="text-sm font-bold text-gray-900 leading-tight">{product.nameEn}</h4>
                      <p className="text-[10px] text-gray-400 font-medium">{product.nameBn}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Est. Yearly Profit</p>
                      <p className="text-lg font-black text-emerald-600">{product.estReturn}</p>
                    </div>
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest mb-1">Locking Period</p>
                      <p className="text-xs font-black text-gray-900">{product.lockingPeriodEn}</p>
                    </div>
                  </div>

                  <div className="bg-emerald-50/50 rounded-2xl p-4 border border-emerald-100">
                    <div className="flex items-start gap-2">
                      <Info className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <div>
                        <p className="text-[9px] font-black text-emerald-800 uppercase tracking-widest mb-1">Why this fits you?</p>
                        <p className="text-[10px] text-emerald-700 leading-relaxed font-medium">
                          {product.suitabilityEn}
                        </p>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setSelectedProduct(product)}
                    className="w-full mt-4 py-3 bg-gray-50 text-gray-900 text-[10px] font-black rounded-xl uppercase tracking-widest hover:bg-gray-100 transition-all flex items-center justify-center gap-2"
                  >
                    View Instructions (বিস্তারিত দেখুন)
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              ))
            ) : (
              <div className="bg-amber-50 rounded-[2.5rem] p-8 text-center border border-amber-100">
                <AlertCircle className="w-12 h-12 text-amber-600 mx-auto mb-4" />
                <h4 className="text-sm font-black text-amber-900 uppercase">No matching products</h4>
                <p className="text-xs text-amber-700 mt-2">Try adjusting your amount or risk level to see more secure options.</p>
              </div>
            )}
            
            <div className="bg-gray-900 text-white rounded-3xl p-6 relative overflow-hidden mt-8">
              <div className="relative z-10">
                <h4 className="text-xs font-black uppercase tracking-widest text-emerald-400 mb-2">Safety Disclaimer</h4>
                <p className="text-[9px] text-gray-400 leading-relaxed italic">
                  FinBuddy provides guidance based on official rates. Investment values are subject to regulatory changes in Bangladesh. We do not handle your money; you must visit the respective bank or post office to invest.
                </p>
              </div>
              <Shield className="absolute -right-4 -bottom-4 w-24 h-24 text-white/5" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Instructions Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm">
            <motion.div
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              className="bg-white w-full max-w-lg rounded-t-[2.5rem] sm:rounded-3xl p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => setSelectedProduct(null)}
                className="absolute right-6 top-6 w-10 h-10 bg-gray-100 rounded-2xl flex items-center justify-center text-gray-500 hover:bg-gray-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-gray-900 tracking-tight">How to Invest?</h3>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{selectedProduct.nameEn}</p>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Step-by-Step Guide (ধাপে ধাপে নির্দেশিকা)</h4>
                  <div className="space-y-4">
                    {selectedProduct.stepsEn.map((step, idx) => (
                      <div key={idx} className="flex gap-4">
                        <div className="w-6 h-6 rounded-lg bg-gray-900 text-white text-[10px] font-black flex items-center justify-center shrink-0">
                          {idx + 1}
                        </div>
                        <div>
                          <p className="text-[11px] font-bold text-gray-900 leading-snug">{step}</p>
                          <p className="text-[10px] text-gray-500 font-medium mt-1 italic">{selectedProduct.stepsBn[idx]}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50 rounded-2xl p-4 border border-amber-100 flex gap-3">
                  <AlertCircle className="w-5 h-5 text-amber-600 shrink-0" />
                  <div>
                    <p className="text-[9px] font-black text-amber-900 uppercase mb-1">Required Documents</p>
                    <p className="text-[10px] text-amber-700 font-medium">
                      National ID (NID), Bank Statement/Cheque Leaf, and Passport Size Photos are usually required for most investments in Bangladesh.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedProduct(null)}
                  className="w-full py-4 bg-gray-900 text-white rounded-2xl font-black text-[10px] uppercase tracking-widest"
                >
                  Got it, thanks! (বুঝতে পেরেছি)
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

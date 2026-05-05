import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { db, logout } from '../firebase';
import { collection, query, where, orderBy, onSnapshot, addDoc, limit, deleteDoc, doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Minus, 
  Trash2, 
  LogOut, 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Calculator, 
  Sparkles,
  ArrowUpRight,
  ArrowDownLeft,
  X,
  ShieldCheck,
  Brain,
  Settings,
  Edit2,
  Check
} from 'lucide-react';
import { handleFirestoreError, OperationType } from '../lib/firebaseUtils';
import { getFinancialAdvice } from '../services/geminiService';
import { runDecisionEngine, DecisionOutput } from '../lib/decisionEngine';
import FinanceCoach from './FinanceCoach';
import Navigation, { View } from './Navigation';
import Markdown from 'react-markdown';
import SmartDeals from './SmartDeals';
import InvestmentPlanner from './InvestmentPlanner';
import MonthlyReport from './MonthlyReport';
import MoneyMasterCoach from './MoneyMasterCoach';
import { classifyIntent } from '../services/intentEngine';
import { getUserRevenue } from '../services/trackingService';
import { generateReport, ReportTimeframe } from '../services/intelligenceService';

export default function Dashboard() {
  const { user, profile, refreshProfile } = useAuth();
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showReport, setShowReport] = useState(false);
  const [reportData, setReportData] = useState<any>(null);
  const [activeReportTimeframe, setActiveReportTimeframe] = useState<ReportTimeframe>('monthly');
  const [advice, setAdvice] = useState<string | null>(null);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [decision, setDecision] = useState<DecisionOutput | null>(null);
  const [activeView, setActiveView] = useState<View>('home');
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isSavingProfile, setIsSavingProfile] = useState(false);
  const [userRevenue, setUserRevenue] = useState(0);
  const [profileForm, setProfileForm] = useState({
    monthlyIncome: '',
    fixedExpenses: '',
    financialGoal: 'emergency_fund'
  });

  useEffect(() => {
    if (user) {
      getUserRevenue(user.uid).then(setUserRevenue);
    }
  }, [user, transactions]); // Re-fetch on transactions change as it might trigger conversions for demo

  const handleUpdateProfile = async () => {
    if (!user) return;
    setIsSavingProfile(true);
    try {
      await setDoc(doc(db, 'users', user.uid), {
        ...profile,
        monthlyIncome: Number(profileForm.monthlyIncome),
        fixedExpenses: Number(profileForm.fixedExpenses),
        financialGoal: profileForm.financialGoal,
        updatedAt: serverTimestamp()
      }, { merge: true });
      await refreshProfile();
      setIsEditingProfile(false);
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
    } finally {
      setIsSavingProfile(false);
    }
  };

  useEffect(() => {
    if (!user) return;
    const q = query(
      collection(db, 'transactions'),
      where('userId', '==', user.uid),
      orderBy('date', 'desc'),
      limit(50)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const txs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setTransactions(txs);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'transactions');
    });

    return unsubscribe;
  }, [user]);

  useEffect(() => {
    if (activeView === 'insights' && transactions.length > 0 && profile) {
      const report = generateReport(transactions, profile.monthlyIncome || 35000, activeReportTimeframe);
      setReportData(report);
    }
  }, [activeView, transactions, profile, activeReportTimeframe]);

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpense = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const wantExpenses = transactions
    .filter(t => t.type === 'expense' && t.isWant)
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpense;

  const last7Days = new Date();
  last7Days.setDate(last7Days.getDate() - 7);
  
  const weeklyExpenses = transactions
    .filter(t => t.type === 'expense' && new Date(t.date) >= last7Days)
    .reduce((sum, t) => sum + t.amount, 0);

  useEffect(() => {
    if (profile) {
      const stats = {
        monthlyIncome: profile.monthlyIncome,
        fixedExpenses: profile.fixedExpenses || 0,
        totalExpenses: totalExpense,
        weeklyExpenses,
        wantExpenses,
        needExpenses: totalExpense - wantExpenses,
        incomeType: profile.incomeType,
        financialGoal: profile.financialGoal || 'savings'
      };
      setDecision(runDecisionEngine(stats));
    }
  }, [profile, totalExpense, wantExpenses, weeklyExpenses]);

  const handleFetchAdvice = async () => {
    setLoadingAdvice(true);
    const res = await getFinancialAdvice(profile, transactions, decision ? `Decision Engine Insights: Daily Limit ${decision.dailySpendLimit} BDT, Savings Target ${decision.monthlySavingsTarget} BDT. Alerts: ${decision.alerts.join(', ')}` : undefined);
    setAdvice(res);
    setLoadingAdvice(false);
  };

  const deleteTransaction = async (id: string) => {
    try {
      await deleteDoc(doc(db, 'transactions', id));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `transactions/${id}`);
    }
  };

  return (
    <div className="min-h-screen bg-[#FDFDFD] pb-32">
      <div className="max-w-md mx-auto px-6 h-full">
        {/* Header */}
        <header className="flex justify-between items-center mb-8 pt-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">আসসালামু আলাইকুম,</h1>
            <p className="text-gray-500 font-medium">{user?.displayName?.split(' ')[0]}</p>
          </div>
          <button 
            onClick={logout}
            className="w-10 h-10 bg-gray-50 rounded-2xl flex items-center justify-center text-gray-400 hover:text-red-500 transition-colors"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </header>

        <AnimatePresence mode="wait">
          {activeView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              {/* Balance Card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="bg-emerald-600 rounded-3xl p-8 text-white shadow-xl shadow-emerald-200 mb-8 relative overflow-hidden"
              >
                <div className="relative z-10">
                  <p className="text-emerald-100 text-sm font-medium mb-1 uppercase tracking-wider">Total Balance (মোট ব্যালেন্স)</p>
                  <h2 className="text-4xl font-bold mb-6">৳ {balance.toLocaleString()}</h2>
                  <div className="flex gap-8">
                    <div className="flex gap-3 items-center">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                        <ArrowUpRight className="w-6 h-6 text-emerald-100" />
                      </div>
                      <div>
                        <p className="text-emerald-100 text-xs font-medium">Income (আয়)</p>
                        <p className="font-bold">৳ {totalIncome.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex gap-3 items-center">
                      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
                        <ArrowDownLeft className="w-6 h-6 text-emerald-100" />
                      </div>
                      <div>
                        <p className="text-emerald-100 text-xs font-medium">Expense (ব্যয়)</p>
                        <p className="font-bold">৳ {totalExpense.toLocaleString()}</p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="absolute -bottom-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-3xl" />
              </motion.div>

              {/* Goal Progress Bar */}
              {decision && (
                <section className="mb-8 px-2">
                  <div className="flex justify-between items-end mb-2">
                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-widest">Target for {profile?.financialGoal?.replace('_', ' ')}</h4>
                    <span className="text-sm font-black text-emerald-600">{Math.min(100, Math.floor(decision.goalProgress))}%</span>
                  </div>
                  <div className="h-4 bg-white rounded-full overflow-hidden border border-gray-100 p-1 shadow-inner">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min(100, decision.goalProgress)}%` }}
                      className={`h-full rounded-full transition-colors ${decision.goalProgress >= 100 ? 'bg-emerald-500' : decision.goalProgress > 50 ? 'bg-emerald-400' : 'bg-amber-400'}`}
                    />
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 font-bold uppercase tracking-tighter">
                    Monthly Target: ৳{decision.monthlySavingsTarget.toLocaleString()}
                  </p>
                </section>
              )}

              {/* Smart Status Section */}
              {decision && (
                <motion.div className="mb-8 space-y-4">
                  {/* Today's Allowance Card */}
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 flex items-center justify-between">
                     <div>
                       <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Today's Allowance (আজকের খরচ)</p>
                       <h4 className="text-xl font-bold text-gray-900">
                          ৳{decision.dailySpendLimit.toLocaleString()}
                       </h4>
                       <p className="text-[10px] text-gray-400 font-medium">You can spend today</p>
                     </div>
                     <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center">
                       <Wallet className="w-6 h-6 text-emerald-600" />
                     </div>
                  </div>

                  {/* Savings Target Card */}
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-4">
                       <div>
                         <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Savings Target (সঞ্চয় লক্ষ্য)</p>
                         <h4 className="text-xl font-bold text-gray-900">
                            ৳{decision.monthlySavingsTarget.toLocaleString()}
                         </h4>
                         <p className="text-[10px] text-gray-400 font-medium">Monthly Savings Goal</p>
                       </div>
                       <div className="w-12 h-12 bg-purple-50 rounded-full flex items-center justify-center">
                         <TrendingUp className="w-6 h-6 text-purple-600" />
                       </div>
                    </div>

                    {totalExpense > (profile.monthlyIncome - decision.monthlySavingsTarget) && (
                      <div className="pt-4 border-t border-red-50 flex items-start gap-3">
                        <div className="w-8 h-8 bg-red-50 rounded-full flex items-center justify-center shrink-0">
                          <TrendingDown className="w-4 h-4 text-red-600" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-red-600 uppercase tracking-tight">Overspending Alert (সতর্কবার্তা)</p>
                          <p className="text-[11px] text-red-500 font-medium">You are ৳{(totalExpense - (profile.monthlyIncome - decision.monthlySavingsTarget)).toLocaleString()} over your budget!</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <SmartDeals 
                    recentCategory={transactions[0]?.category} 
                    spendingLevel={transactions[0]?.intent?.spendingLevel}
                    recentAmount={transactions[0]?.amount}
                  />
                </motion.div>
              )}
            </motion.div>
          )}

          {activeView === 'insights' && (
            <motion.div
              key="insights"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Intelligent Report Triggers */}
              <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-sm">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-gray-900 rounded-2xl flex items-center justify-center text-emerald-400">
                    <Brain className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-gray-900 tracking-tight">Intelligence Hub</h3>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Select Audit Timeframe</p>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-3 mb-8">
                  {(['weekly', 'monthly', 'yearly'] as ReportTimeframe[]).map((tf) => (
                    <button
                      key={tf}
                      onClick={() => setActiveReportTimeframe(tf)}
                      className={`py-3 text-[10px] font-black rounded-xl uppercase tracking-widest transition-all ${
                        activeReportTimeframe === tf 
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' 
                        : 'bg-gray-50 text-gray-400 hover:bg-gray-100'
                      }`}
                    >
                      {tf === 'monthly' ? 'Month' : tf === 'weekly' ? 'Week' : 'Year'}
                    </button>
                  ))}
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setShowReport(true)}
                  className="w-full bg-gray-900 rounded-[2rem] p-6 text-white relative overflow-hidden group"
                >
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center text-white">
                        <TrendingUp className="w-5 h-5" />
                      </div>
                      <div className="text-left">
                        <h3 className="text-sm font-black text-white tracking-tight">Generate {activeReportTimeframe} Report</h3>
                        <p className="text-[9px] font-bold text-gray-400 uppercase tracking-widest mt-0.5">Decision Optimization Audit</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-5 h-5 text-emerald-400" />
                  </div>
                </motion.button>
              </div>
            </motion.div>
          )}

          {activeView === 'learn' && (
            <motion.div
              key="learn"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <MoneyMasterCoach />
              
              <FinanceCoach />
              
              {/* Gemini Advice Panel */}
              <section className="mb-8">
                <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-5 h-5 text-amber-500 fill-amber-500" />
                      <h3 className="font-black text-gray-900 uppercase text-xs tracking-tight">AI Master Advisor</h3>
                    </div>
                    <button 
                        onClick={handleFetchAdvice}
                        disabled={loadingAdvice}
                        className="text-[10px] font-black text-emerald-600 hover:text-emerald-700 flex items-center gap-1 disabled:opacity-50 uppercase tracking-widest"
                    >
                      {advice ? "Refresh Advice" : "Consult AI Coach"}
                    </button>
                  </div>
                  {advice && !loadingAdvice && (
                    <div className="prose prose-sm max-w-none text-gray-700 mb-4 bg-emerald-50/30 p-6 rounded-[2rem] border border-emerald-50">
                      <Markdown>{advice}</Markdown>
                    </div>
                  )}
                  {loadingAdvice && <div className="h-40 bg-gray-50 animate-pulse rounded-[2rem] mb-4" />}
                </div>
              </section>
            </motion.div>
          )}

          {activeView === 'invest' && (
            <motion.div
              key="invest"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <InvestmentPlanner />
            </motion.div>
          )}

          {activeView === 'history' && (
            <motion.div
              key="history"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
            >
              <section>
                <div className="flex items-center justify-between mb-4 px-2">
                  <h3 className="font-bold text-gray-900 uppercase text-xs tracking-widest">Recent Activity</h3>
                </div>
                <div className="space-y-3">
                  {loading ? (
                    [1,2,3].map(i => <div key={i} className="h-20 bg-gray-100 rounded-2xl animate-pulse" />)
                  ) : transactions.length === 0 ? (
                    <div className="text-center py-12 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
                      <p className="text-gray-400">No transactions yet.</p>
                    </div>
                  ) : (
                    transactions.map((tx) => (
                      <div 
                        key={tx.id}
                        className="bg-white p-4 rounded-2xl flex items-center justify-between border border-gray-50 shadow-sm"
                      >
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${tx.type === 'income' ? 'bg-emerald-50' : 'bg-red-50'}`}>
                            {tx.type === 'income' ? <TrendingUp className="w-5 h-5 text-emerald-600" /> : <TrendingDown className="w-5 h-5 text-red-600" />}
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h4 className="font-bold text-gray-900 capitalize text-sm">{tx.category}</h4>
                              <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${tx.isWant ? 'bg-amber-100 text-amber-700' : 'bg-gray-100 text-gray-500'}`}>
                                {tx.isWant ? 'Want' : 'Need'}
                              </span>
                              {tx.intent && (
                                <span className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold uppercase ${tx.intent.className}`}>
                                  {tx.intent.spendingLevel}
                                </span>
                              )}
                            </div>
                            <p className="text-[10px] text-gray-400 font-medium mb-1">{new Date(tx.date).toLocaleDateString()}</p>
                            {tx.intent && (
                              <div className="flex flex-col">
                                <p className="text-[10px] font-bold text-gray-500 leading-tight">{tx.intent.intentDescriptionEn}</p>
                                <p className="text-[9px] text-gray-400 italic">{tx.intent.intentDescriptionBn}</p>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <p className={`font-bold text-sm ${tx.type === 'income' ? 'text-emerald-600' : 'text-gray-900'}`}>
                            {tx.type === 'income' ? '+' : '-'} ৳{tx.amount.toLocaleString()}
                          </p>
                          <button onClick={() => deleteTransaction(tx.id)} className="p-2 text-gray-300 hover:text-red-500">
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </section>
            </motion.div>
          )}

          {activeView === 'settings' && (
            <motion.div
              key="settings"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold flex items-center gap-2">
                  <Settings className="w-6 h-6" /> User Profile
                </h3>
                <button 
                  onClick={() => isEditingProfile ? handleUpdateProfile() : setIsEditingProfile(true)}
                  disabled={isSavingProfile}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold transition-all ${isEditingProfile ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
                >
                  {isSavingProfile ? (
                    "Saving..."
                  ) : isEditingProfile ? (
                    <><Check className="w-4 h-4" /> Save Changes</>
                  ) : (
                    <><Edit2 className="w-4 h-4" /> Edit Profile</>
                  )}
                </button>
              </div>

              <div className="space-y-6">
                <div className="p-4 bg-gray-50 rounded-2xl">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-1">Monthly Income</p>
                  {isEditingProfile ? (
                    <input 
                      type="number"
                      value={profileForm.monthlyIncome}
                      onChange={(e) => setProfileForm({ ...profileForm, monthlyIncome: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-lg p-2 font-bold outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  ) : (
                    <p className="text-lg font-black">৳ {profile?.monthlyIncome?.toLocaleString() || 0}</p>
                  )}
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-1">Fixed Expenses</p>
                  {isEditingProfile ? (
                    <input 
                      type="number"
                      value={profileForm.fixedExpenses}
                      onChange={(e) => setProfileForm({ ...profileForm, fixedExpenses: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-lg p-2 font-bold outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  ) : (
                    <p className="text-lg font-black">৳ {(profile?.fixedExpenses || 0).toLocaleString()}</p>
                  )}
                </div>

                <div className="p-4 bg-gray-50 rounded-2xl">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-1">Savings Goal</p>
                  {isEditingProfile ? (
                    <select 
                      value={profileForm.financialGoal}
                      onChange={(e) => setProfileForm({ ...profileForm, financialGoal: e.target.value })}
                      className="w-full bg-white border border-gray-200 rounded-lg p-2 font-bold outline-none focus:ring-2 focus:ring-emerald-500/20"
                    >
                      <option value="emergency_fund">Emergency Fund</option>
                      <option value="saving">General Savings</option>
                      <option value="investment">Investment</option>
                      <option value="business">New Business</option>
                    </select>
                  ) : (
                    <p className="text-lg font-black capitalize">{profile?.financialGoal?.replace('_', ' ') || 'Fixed Savings'}</p>
                  )}
                </div>

                {isEditingProfile && (
                  <button 
                    onClick={() => setIsEditingProfile(false)}
                    className="w-full py-3 text-gray-400 font-bold text-sm"
                  >
                    Cancel Editing
                  </button>
                )}

                {!isEditingProfile && (
                  <div className="mt-8 pt-8 border-t border-gray-100">
                    <div className="bg-emerald-50 rounded-3xl p-6 border border-emerald-100">
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-10 h-10 bg-emerald-600 rounded-2xl flex items-center justify-center text-white">
                          <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                          <h4 className="text-xs font-black text-emerald-800 uppercase tracking-widest">Partnership Revenue</h4>
                          <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-tighter">Keeping FinBuddy free for you</p>
                        </div>
                      </div>
                      
                      <div className="flex items-end justify-between">
                        <div>
                          <p className="text-3xl font-black text-emerald-900">৳ {userRevenue.toLocaleString()}</p>
                          <p className="text-[10px] text-emerald-700 font-medium mt-1">Generated via your offer interactions</p>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] font-black text-emerald-800 uppercase tracking-widest">Your Impact</p>
                          <p className="text-[10px] text-emerald-600 font-bold">100% Contribution</p>
                        </div>
                      </div>
                      
                      <p className="text-[9px] text-emerald-500 mt-4 leading-relaxed italic">
                        Note: This revenue comes from our sponsored partners when you use their deals. It does NOT cost you anything; in fact, you save money!
                      </p>
                    </div>

                    <button 
                      onClick={logout}
                      className="w-full py-4 bg-red-50 text-red-600 rounded-2xl font-bold hover:bg-red-100 transition-colors mt-6"
                    >
                      Logout (লগ আউট করুন)
                    </button>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {showReport && reportData && (
          <MonthlyReport 
            report={reportData} 
            onClose={() => setShowReport(false)} 
          />
        )}
      </div>

      {/* Floating Add Button */}
      <AnimatePresence>
        {activeView !== 'settings' && (
          <motion.div 
            initial={{ scale: 0, opacity: 0 }}
            animate={{ 
              scale: 1, 
              opacity: 1,
              y: [0, -5, 0]
            }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ 
              y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
              scale: { type: "spring", stiffness: 260, damping: 20 }
            }}
            className="fixed bottom-24 right-6 z-50"
          >
            <button 
              onClick={() => setShowAddModal(true)}
              className="w-14 h-14 bg-emerald-600 text-white rounded-2xl shadow-xl shadow-emerald-200 flex items-center justify-center hover:bg-emerald-700 transition-all hover:scale-110 active:scale-95"
            >
              <Plus className="w-8 h-8" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      <Navigation currentView={activeView} onViewChange={setActiveView} />

      <AnimatePresence>
        {showAddModal && (
          <TransactionModal 
            onClose={() => setShowAddModal(false)} 
            userId={user!.uid} 
            monthlyIncome={profile?.monthlyIncome || 35000}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

function TransactionModal({ onClose, userId, monthlyIncome }: { onClose: () => void, userId: string, monthlyIncome: number }) {
  const [formData, setFormData] = useState({
    amount: '',
    type: 'expense' as 'income' | 'expense',
    isWant: false,
    category: '',
    description: '',
    date: new Date().toISOString().split('T')[0]
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const categories = formData.type === 'income' 
    ? ['Salary', 'Business', 'Freelancing', 'Gift', 'Investment', 'Other']
    : ['Food', 'Transport', 'Grocery', 'Rent', 'Medical', 'Education', 'Utility', 'Shopping', 'Other'];

  const quickAmounts = [10, 50, 100, 200, 500, 1000];

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!formData.amount || !formData.category) return;
    setIsSubmitting(true);

    const intent = formData.type === 'expense' 
      ? classifyIntent(Number(formData.amount), formData.category, monthlyIncome)
      : null;

    try {
      await addDoc(collection(db, 'transactions'), {
        userId,
        amount: Number(formData.amount),
        type: formData.type,
        isWant: formData.type === 'expense' ? formData.isWant : null,
        category: formData.category.toLowerCase(),
        intent,
        description: formData.description,
        date: formData.date,
        createdAt: serverTimestamp()
      });
      onClose();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'transactions');
    } finally {
      setIsSubmitting(false);
    }
  };

  const currentIntent = formData.type === 'expense' && formData.amount && formData.category
    ? classifyIntent(Number(formData.amount), formData.category.toLowerCase(), monthlyIncome)
    : null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/40 backdrop-blur-sm">
      <motion.div 
        initial={{ y: "100%" }}
        animate={{ y: 0 }}
        exit={{ y: "100%" }}
        className="bg-white w-full max-w-lg rounded-t-[2.5rem] sm:rounded-3xl p-8 relative shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mb-6 sm:hidden" />
        
        <div className="flex justify-between items-start mb-6">
          <div>
            <h2 className="text-2xl font-black text-gray-900 leading-tight">Quick Add</h2>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">নতুন লেনদেন যোগ করুন</p>
          </div>
          <button onClick={onClose} className="p-2 bg-gray-50 text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 pb-20">
          <div className="flex bg-gray-100 p-1 rounded-2xl">
             <button
               type="button"
               onClick={() => setFormData({ ...formData, type: 'expense' })}
               className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${formData.type === 'expense' ? 'bg-white shadow-sm text-red-600' : 'text-gray-500'}`}
             >
               Expense (ব্যয়)
             </button>
             <button
               type="button"
               onClick={() => setFormData({ ...formData, type: 'income' })}
               className={`flex-1 py-3 rounded-xl font-bold text-sm transition-all ${formData.type === 'income' ? 'bg-white shadow-sm text-emerald-600' : 'text-gray-500'}`}
             >
               Income (আয়)
             </button>
          </div>

          <div>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-2xl font-black text-gray-300">৳</span>
              <input 
                required
                autoFocus
                type="number"
                placeholder="0"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full bg-gray-50 pl-10 pr-4 py-6 border border-gray-100 rounded-3xl text-4xl font-black outline-none focus:ring-4 focus:ring-emerald-500/10 placeholder:text-gray-200"
              />
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {quickAmounts.map(val => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setFormData({ ...formData, amount: val.toString() })}
                  className="px-4 py-2 bg-white border border-gray-200 rounded-xl text-xs font-black text-gray-600 hover:border-emerald-500 hover:text-emerald-600 transition-all active:scale-90"
                >
                  +৳{val}
                </button>
              ))}
            </div>
          </div>

          <div>
             <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-3">Choose Category (বিভাগ)</label>
             <div className="grid grid-cols-3 gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFormData({ ...formData, category: cat })}
                    className={`p-3 rounded-2xl text-xs font-bold transition-all border flex flex-col items-center gap-1 ${formData.category === cat ? 'bg-emerald-600 border-emerald-600 text-white shadow-lg shadow-emerald-100' : 'bg-white border-gray-100 text-gray-600 hover:border-emerald-600'}`}
                  >
                    {cat}
                  </button>
                ))}
             </div>
          </div>

          {currentIntent && (
            <div className="pt-2">
              <SmartDeals 
                recentCategory={formData.category.toLowerCase()}
                spendingLevel={currentIntent.spendingLevel}
                recentAmount={Number(formData.amount)}
              />
            </div>
          )}

          {formData.type === 'expense' && (
            <div className="flex items-center justify-between bg-gray-50 p-4 rounded-[2rem] border border-gray-100">
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-0.5">Classification</p>
                <p className="text-xs font-bold text-gray-700">{formData.isWant ? 'Luxury / Want (শখ)' : 'Essential / Need (জরুরি)'}</p>
              </div>
              <div className="flex bg-white p-1 rounded-xl shadow-sm border border-gray-50">
                 <button
                   type="button"
                   onClick={() => setFormData({ ...formData, isWant: false })}
                   className={`p-2 rounded-lg transition-all ${!formData.isWant ? 'bg-emerald-50 text-emerald-700' : 'text-gray-300'}`}
                 >
                   <ShieldCheck className="w-5 h-5" />
                 </button>
                 <button
                   type="button"
                   onClick={() => setFormData({ ...formData, isWant: true })}
                   className={`p-2 rounded-lg transition-all ${formData.isWant ? 'bg-amber-50 text-amber-700' : 'text-gray-300'}`}
                 >
                   <Sparkles className="w-5 h-5" />
                 </button>
              </div>
            </div>
          )}

          <button 
            type="submit"
            disabled={isSubmitting || !formData.amount || !formData.category}
            className="w-full bg-emerald-600 text-white py-6 rounded-[2rem] font-black text-xl shadow-xl shadow-emerald-100 hover:bg-emerald-700 transition-all disabled:grayscale disabled:opacity-50 active:scale-95"
          >
            {isSubmitting ? "Saving..." : "Done"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

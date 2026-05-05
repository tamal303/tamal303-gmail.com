import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { motion } from 'motion/react';
import { ArrowRight, Landmark, Building2, Globe, HeartHandshake } from 'lucide-react';
import { handleFirestoreError, OperationType } from '../lib/firebaseUtils';

export default function Onboarding() {
  const { user, refreshProfile } = useAuth();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    monthlyIncome: '',
    fixedExpenses: '',
    incomeType: 'salary' as 'salary' | 'business' | 'remittance' | 'other',
    financialGoal: 'emergency_fund' as 'saving' | 'business' | 'emergency_fund' | 'investment',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!user) return;
    setIsSubmitting(true);
    try {
      const data = {
        uid: user.uid,
        fullName: user.displayName || 'User',
        monthlyIncome: Number(formData.monthlyIncome),
        fixedExpenses: Number(formData.fixedExpenses || 0),
        incomeType: formData.incomeType,
        financialGoal: formData.financialGoal,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        language: 'en',
      };
      await setDoc(doc(db, 'users', user.uid), data);
      await refreshProfile();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, `users/${user.uid}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md w-full bg-white p-8 rounded-3xl shadow-xl shadow-gray-200/50 border border-gray-100">
        <div className="mb-8">
          <div className="flex gap-2 mb-4">
            {[1, 2, 3].map((s) => (
              <div 
                key={s} 
                className={`h-1.5 flex-1 rounded-full transition-colors ${s <= step ? 'bg-emerald-600' : 'bg-gray-100'}`} 
              />
            ))}
          </div>
          <h2 className="text-2xl font-bold text-gray-900">
            {step === 1 && "Tell us about your income"}
            {step === 2 && "What's your primary goal?"}
            {step === 3 && "Almost there!"}
          </h2>
          <p className="text-gray-500 text-sm mt-1">
            We use this to give you better advice.
          </p>
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Income (BDT)</label>
            <input
              type="number"
              placeholder="e.g. 50000"
              value={formData.monthlyIncome}
              onChange={(e) => setFormData({ ...formData, monthlyIncome: e.target.value })}
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl mb-4 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />

            <label className="block text-sm font-medium text-gray-700 mb-2">Monthly Fixed Expenses (Rent, Utilities, etc.)</label>
            <input
              type="number"
              placeholder="e.g. 15000"
              value={formData.fixedExpenses}
              onChange={(e) => setFormData({ ...formData, fixedExpenses: e.target.value })}
              className="w-full p-4 bg-gray-50 border border-gray-200 rounded-xl mb-6 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
            
            <label className="block text-sm font-medium text-gray-700 mb-3">Income Source</label>
            <div className="grid grid-cols-2 gap-3">
              <IncomeTypeBtn 
                active={formData.incomeType === 'salary'} 
                onClick={() => setFormData({ ...formData, incomeType: 'salary' })}
                icon={<Landmark className="w-4 h-4" />}
                label="Salary"
              />
              <IncomeTypeBtn 
                active={formData.incomeType === 'business'} 
                onClick={() => setFormData({ ...formData, incomeType: 'business' })}
                icon={<Building2 className="w-4 h-4" />}
                label="Business"
              />
              <IncomeTypeBtn 
                active={formData.incomeType === 'remittance'} 
                onClick={() => setFormData({ ...formData, incomeType: 'remittance' })}
                icon={<Globe className="w-4 h-4" />}
                label="Remittance"
              />
              <IncomeTypeBtn 
                active={formData.incomeType === 'other'} 
                onClick={() => setFormData({ ...formData, incomeType: 'other' })}
                icon={<HeartHandshake className="w-4 h-4" />}
                label="Other"
              />
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}>
            <div className="space-y-3">
              <GoalBtn 
                active={formData.financialGoal === 'emergency_fund'}
                onClick={() => setFormData({ ...formData, financialGoal: 'emergency_fund' })}
                label="Emergency Fund"
                desc="6 months of safety net"
              />
              <GoalBtn 
                active={formData.financialGoal === 'saving'}
                onClick={() => setFormData({ ...formData, financialGoal: 'saving' })}
                label="General Savings"
                desc="Build personal wealth"
              />
              <GoalBtn 
                active={formData.financialGoal === 'investment'}
                onClick={() => setFormData({ ...formData, financialGoal: 'investment' })}
                label="Investment"
                desc="Stocks, Sanchaypatra, etc."
              />
              <GoalBtn 
                active={formData.financialGoal === 'business'}
                onClick={() => setFormData({ ...formData, financialGoal: 'business' })}
                label="New Business"
                desc="Save for your startup"
              />
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} className="text-center py-4">
             <div className="w-20 h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Sparkles className="w-10 h-10 text-emerald-600" />
             </div>
             <p className="text-gray-600">
               Great! We're ready to help you manage your {Number(formData.monthlyIncome).toLocaleString()} BDT monthly.
             </p>
          </motion.div>
        )}

        <div className="mt-8 flex gap-3">
          {step > 1 && (
            <button 
              onClick={() => setStep(step - 1)}
              className="flex-1 py-4 border border-gray-200 rounded-xl font-semibold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Back
            </button>
          )}
          <button 
            disabled={(step === 1 && !formData.monthlyIncome) || isSubmitting}
            onClick={() => step < 3 ? setStep(step + 1) : handleSubmit()}
            className="flex-[2] py-4 bg-emerald-600 rounded-xl font-semibold text-white shadow-lg shadow-emerald-200 hover:bg-emerald-700 disabled:opacity-50 disabled:shadow-none transition-all flex items-center justify-center gap-2"
          >
            {isSubmitting ? "Saving..." : step < 3 ? "Next" : "Finish Setup"}
            {!isSubmitting && step < 3 && <ArrowRight className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}

function Sparkles({ className }: { className?: string }) {
  return (
    <svg 
      className={className} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M12 3l1.912 5.813a2 2 0 001.275 1.275L21 12l-5.813 1.912a2 2 0 00-1.275 1.275L12 21l-1.912-5.813a2 2 0 00-1.275-1.275L3 12l5.813-1.912a2 2 0 001.275-1.275L12 3z" />
      <path d="M5 3l.637 1.939a1 1 0 00.638.638L8.214 6.214l-1.939.637a1 1 0 00-.638.638L5 9.428l-.637-1.939a1 1 0 00-.638-.638L1.786 6.214l1.939-.637a1 1 0 00.638-.638L5 3z" />
      <path d="M19 19l.637 1.939a1 1 0 00.638.638l1.939.637-1.939.637a1 1 0 00-.638.638L19 25.072l-.637-1.939a1 1 0 00-.638-.638l-1.939-.637 1.939-.637a1 1 0 00.638-.638l.637-1.939z" />
    </svg>
  );
}

function IncomeTypeBtn({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) {
  return (
    <button
      onClick={onClick}
      className={`p-4 rounded-xl border transition-all flex flex-col items-center gap-2 ${active ? 'bg-emerald-50 border-emerald-500 text-emerald-700 shadow-sm' : 'bg-gray-50 border-gray-100 text-gray-500 hover:border-gray-300'}`}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

function GoalBtn({ active, onClick, label, desc }: { active: boolean, onClick: () => void, label: string, desc: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full p-4 rounded-xl border text-left transition-all flex justify-between items-center ${active ? 'bg-emerald-50 border-emerald-500 shadow-sm' : 'bg-gray-50 border-gray-100 hover:border-gray-300'}`}
    >
      <div>
        <div className={`font-semibold ${active ? 'text-emerald-900' : 'text-gray-900'}`}>{label}</div>
        <div className="text-xs text-gray-500">{desc}</div>
      </div>
      {active && <div className="w-4 h-4 rounded-full bg-emerald-600 flex items-center justify-center">
        <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="4" className="w-2 h-2"><path d="M20 6L9 17L4 12" /></svg>
      </div>}
    </button>
  );
}

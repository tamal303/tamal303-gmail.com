import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  GraduationCap, ChevronLeft, ChevronRight, Brain, 
  Target, Zap, Sparkles, ShoppingBag, ShieldAlert,
  Wallet, TrendingUp, History
} from 'lucide-react';

interface Lesson {
  id: string;
  type: 'lesson' | 'tip' | 'scenario' | 'myth';
  tag: string;
  titleEn: string;
  titleBn: string;
  situationEn: string;
  situationBn: string;
  coreLessonEn: string;
  coreLessonBn: string;
  insightEn: string;
  insightBn: string;
  actionEn: string;
  actionBn: string;
  reflectionEn: string;
  reflectionBn: string;
}

const lessons: Lesson[] = [
  {
    id: 'salary-1',
    type: 'scenario',
    tag: 'Salary Hack',
    titleEn: 'Why your salary disappears in 10 days',
    titleBn: '১০ দিন যেতেই বেতন শেষ কেন হয়?',
    situationEn: 'You get 30,000 BDT. You pay rent (10k), utilities (3k), and groceries (5k). By the 15th, your balance is 2,000 BDT and you feel stressed.',
    situationBn: 'আপনি ৩০,০০০ টাকা বেতন পেলেন। বাড়ি ভাড়া, বিল এবং বাজার করার পর ১৫ তারিখ আসতে না আসতেই দেখেন হাতে মাত্র ২,০০০ টাকা আছে।',
    coreLessonEn: 'You are paying everyone else first. By the time you get to "Savings", there is nothing left.',
    coreLessonBn: 'আপনি সবাইকে আগে টাকা দিচ্ছেন (বাড়িওয়ালা, দোকানদার)। নিজের জমানোর কথা যখন ভাবছেন, তখন আর টাকা অবশিষ্ট নেই।',
    insightEn: 'Money is not lost in big expenses—it is lost in small uncontrolled spending.',
    insightBn: 'টাকা বড় খরচে হারায় না—হারায় ছোট ছোট অনিয়ন্ত্রিত খরচে।',
    actionEn: 'Transfer 10% (3,000 BDT) to a separate account the MOMENT salary arrives.',
    actionBn: 'বেতন পাওয়ার সাথে সাথেই অন্তত ১০% টাকা একটি আলাদা অ্যাকাউন্টে সরিয়ে ফেলুন।',
    reflectionEn: 'Where did your last 500 BDT go?',
    reflectionBn: 'আপনার শেষ ৫০০ টাকা কোথায় খরচ হয়েছে বলতে পারবেন?'
  },
  {
    id: 'spending-1',
    type: 'tip',
    tag: 'Behavior',
    titleEn: 'The "Tea-Stall" Leakage',
    titleBn: 'টং ঘরের ছোট খরচ, বড় বিপদ',
    situationEn: 'Every day you spend 20 BDT on tea/biscuits and 50 BDT on rickshaws you could have avoided by walking 10 minutes.',
    situationBn: 'প্রতিদিন টং দোকানে ২০ টাকার চা-বিস্কুট আর অলসতার কারণে ৫০ টাকার রিকশা ভাড়া—সব মিলিয়ে মাসে ২,০০০ টাকার উপরে খরচ।',
    coreLessonEn: 'Small recurring costs act like a "leak" in a bucket. You don\'t notice it, but the bucket eventually becomes empty.',
    coreLessonBn: 'ছোট ছোট নিত্য প্রয়োজনীয় নয় এমন খরচ একটা ফুটো বালতির মতো। আপনি টের পাবেন না, কিন্তু বালতি একদিন ঠিকই খালি হয়ে যাবে।',
    insightEn: 'Wealth is built by managing the "ignored" pennies.',
    insightBn: 'উপেক্ষিত ছোট ছোট টাকাগুলো জমিয়েই বড় সম্পদ তৈরি হয়।',
    actionEn: 'Track every expense above 10 BDT for just 3 days.',
    actionBn: 'আগামী ৩ দিন ১০ টাকার উপরের প্রতিটা খরচ লিখে রাখুন।',
    reflectionEn: 'Is your "Rickshaw habit" costing you a future vacation?',
    reflectionBn: 'অপ্রয়োজনীয় রিকশা ভ্রমণ কি আপনার বড় কোনো জমানোর স্বপ্ন নষ্ট করছে?'
  },
  {
    id: 'loan-1',
    type: 'myth',
    tag: 'Loan Trap',
    titleEn: 'EMI is "Not" the Real Price',
    titleBn: 'ইএমআই মানেই আসল দাম নয়',
    situationEn: 'You want a phone worth 40k. The shop says "Only 3,500 BDT per month for 12 months". It sounds cheap.',
    situationBn: 'আপনি ৪০ হাজার টাকার ফোন কিনতে চান। দোকানদার বলল "মাসে মাত্র ৩৫০০ টাকা ১২ মাস দিলেই হবে"। মনে হচ্ছে সস্তা!',
    coreLessonEn: '3,500 x 12 = 42,000. You are paying 2,000 BDT extra for a depreciating asset. You are trading your future freedom for a gadget.',
    coreLessonBn: 'অল্প কিস্তির লোভে আপনি আসলে ফোনের দামের চেয়ে বেশি টাকা দিচ্ছেন এবং ভবিষ্যতের আয়কে বন্দি করছেন।',
    insightEn: 'If you can\'t buy it twice with cash, you can\'t afford it.',
    insightBn: 'যদি কোনো জিনিস নগদ টাকায় দুইবার কেনার সামর্থ্য না থাকে, তবে সেটি আপনার জন্য নয়।',
    actionEn: 'Delete all shopping apps during the last week of the month.',
    actionBn: 'মাসের শেষ সপ্তাহে সব শপিং অ্যাপ মোবাইল থেকে ডিলিট করে দিন।',
    reflectionEn: 'Do you own your gadgets, or do they own your salary?',
    reflectionBn: 'আপনি কি গ্যাজেটের মালিক, নাকি আপনার বেতনের মালিক গ্যাজেট কোম্পানি?'
  }
];

export default function MoneyMasterCoach() {
  const [activeLesson, setActiveLesson] = useState(0);

  const nextLesson = () => setActiveLesson((prev) => (prev + 1) % lessons.length);
  const prevLesson = () => setActiveLesson((prev) => (prev === 0 ? lessons.length - 1 : prev - 1));

  const current = lessons[activeLesson];

  return (
    <div className="pb-10">
      <section className="bg-white rounded-[3rem] p-8 shadow-sm border border-gray-100 overflow-hidden relative">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-900 rounded-2xl flex items-center justify-center text-white">
              <GraduationCap className="w-7 h-7" />
            </div>
            <div>
              <h2 className="text-xl font-black text-gray-900 tracking-tight">Money Master</h2>
              <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">Micro-Learning System</p>
            </div>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={prevLesson}
              className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-5 h-5 text-gray-400" />
            </button>
            <button 
              onClick={nextLesson}
              className="w-10 h-10 rounded-xl border border-gray-100 flex items-center justify-center hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
             key={current.id}
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: -20 }}
             className="space-y-6"
          >
            {/* Header */}
            <div>
              <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${
                current.type === 'myth' ? 'bg-rose-100 text-rose-600' :
                current.type === 'scenario' ? 'bg-blue-100 text-blue-600' :
                current.type === 'tip' ? 'bg-amber-100 text-amber-600' :
                'bg-emerald-100 text-emerald-600'
              }`}>
                {current.tag}
              </span>
              <h3 className="text-2xl font-black text-gray-900 mt-4 leading-tight">
                {current.titleEn}
              </h3>
              <p className="text-xs font-bold text-gray-400 mt-2">{current.titleBn}</p>
            </div>

            {/* 1. Situation */}
            <div className="bg-gray-50 p-6 rounded-[2rem] border border-gray-100">
              <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-400 mb-2">1. Real Life Context (প্রেক্ষাপট)</p>
              <p className="text-sm text-gray-800 font-bold leading-relaxed">{current.situationEn}</p>
              <p className="text-[11px] text-gray-500 mt-2 italic leading-relaxed">{current.situationBn}</p>
            </div>

            {/* 2. Core Lesson */}
            <div className="bg-white p-6 rounded-[2rem] border border-emerald-100 shadow-sm relative overflow-hidden">
               <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center shrink-0">
                    <Brain className="w-5 h-5 text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-[8px] font-black uppercase tracking-[0.2em] text-emerald-600 mb-1">2. Core Lesson (আসল কথা)</p>
                    <p className="text-sm font-black text-gray-900 leading-snug">{current.coreLessonEn}</p>
                    <p className="text-[11px] text-gray-500 mt-1 font-bold">{current.coreLessonBn}</p>
                  </div>
               </div>
               <div className="mt-4 pt-4 border-t border-gray-50 bg-emerald-50/30 -mx-6 -mb-6 p-6">
                  <p className="text-xs font-black italic text-emerald-800 text-center leading-relaxed">
                    " {current.insightEn} "
                  </p>
                  <p className="text-[10px] text-emerald-600 font-bold text-center mt-1">
                    {current.insightBn}
                  </p>
               </div>
            </div>

            {/* 3. Action Step */}
            <div className="bg-gray-900 p-6 rounded-[2.5rem] relative overflow-hidden group">
              <div className="flex items-start gap-4 relative z-10">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-500/20">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-emerald-400 mb-1">3. Practical Action (করণীয়)</p>
                  <p className="text-sm font-black text-white leading-snug">{current.actionEn}</p>
                  <p className="text-[11px] text-gray-400 mt-1 font-bold">{current.actionBn}</p>
                </div>
              </div>
              <Zap className="absolute -right-4 -bottom-4 w-20 h-20 text-white/5" />
            </div>

            {/* Reflection */}
            <div className="text-center p-6 bg-gray-50/50 rounded-[2rem] border border-dashed border-gray-200">
              <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1 font-sans">Reflection Question</p>
              <p className="text-sm font-black text-gray-900 leading-tight font-sans">{current.reflectionEn}</p>
              <p className="text-[11px] text-gray-500 font-bold italic mt-1 leading-tight">{current.reflectionBn}</p>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-8 flex gap-1.5 justify-center">
          {lessons.map((_, i) => (
            <div 
              key={i} 
              className={`h-1.5 rounded-full transition-all duration-300 ${i === activeLesson ? 'w-10 bg-gray-900' : 'w-2 bg-gray-200'}`} 
            />
          ))}
        </div>
      </section>

      {/* Quick Access Modules */}
      <div className="mt-8 grid grid-cols-2 gap-4">
        <button className="bg-white p-5 rounded-[2rem] border border-gray-100 flex flex-col items-center gap-3 text-center group hover:bg-gray-50 transition-colors shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">Roadmap</p>
            <p className="text-[11px] font-black text-gray-900">Wealth Level 1</p>
          </div>
        </button>
        <button className="bg-white p-5 rounded-[2rem] border border-gray-100 flex flex-col items-center gap-3 text-center group hover:bg-gray-50 transition-colors shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:scale-110 transition-transform">
            <History className="w-5 h-5" />
          </div>
          <div>
            <p className="text-[9px] font-black uppercase tracking-widest text-gray-400">Track</p>
            <p className="text-[11px] font-black text-gray-900">12 Concepts Learned</p>
          </div>
        </button>
      </div>

      <div className="mt-8 flex flex-col items-center">
        <p className="text-[10px] text-emerald-600 font-black uppercase tracking-[0.2em] mb-4 bg-emerald-50 px-4 py-1.5 rounded-full">New Content Daily</p>
        <div className="flex -space-x-2">
          {[1,2,3,4].map(i => (
            <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-400">
               {String.fromCharCode(64 + i)}
            </div>
          ))}
          <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-900 flex items-center justify-center text-[10px] font-black text-white shadow-lg">
            +31
          </div>
        </div>
      </div>
    </div>
  );
}

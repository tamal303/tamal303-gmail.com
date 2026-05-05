import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Lightbulb, CheckCircle2, TrendingUp, HandCoins, ShieldCheck, TrendingDown, ChevronDown } from 'lucide-react';

interface Lesson {
  id: number;
  titleEn: string;
  titleBn: string;
  ideaEn: string;
  ideaBn: string;
  insightEn: string;
  insightBn: string;
  reflectionEn: string;
  reflectionBn: string;
  actionEn: string;
  actionBn: string;
  icon: React.ReactNode;
}

const lessons: Lesson[] = [
  {
    id: 1,
    titleEn: "Why you always run out of money before month ends",
    titleBn: "মাস শেষে পকেট কেন খালি থাকে?",
    ideaEn: "It's because we pay others first (shopkeepers, snacks) and ourselves last. 20-30% of your salary often goes to small 'wants' you don't even remember. Thinking 'It's just 50 BDT' every day is the trap.",
    ideaBn: "আমরা আগে অন্যদের টাকা দেই (হকার, দোকানদার) আর নিজেদের কথা ভাবি সবশেষে। বেতনের একটা বড় অংশ ছোটখাটো শখের খরচে চলে যায় যা আমরা মনেও রাখি না। 'মাত্র ৫০ টাকাতো'—এই চিন্তাটাই বড় ফাঁদ।",
    insightEn: "Your problem is not income — it is uncontrolled variable spending.",
    insightBn: "আপনার সমস্যা আয় কম হওয়া নয় — বরং অনিয়ন্ত্রিত প্রতিদিনের খরচ।",
    reflectionEn: "What did you spend last week that you didn’t actually need?",
    reflectionBn: "গত সপ্তাহে এমন কী খরচ করেছেন যা আসলে আপনার প্রয়োজন ছিল না?",
    actionEn: "Track every single expense for the next 3 days. No matter how small.",
    actionBn: "আগামী ৩ দিন আপনার প্রতিটি খরচের হিসাব রাখুন, যত ছোটই হোক না কেন।",
    icon: <HandCoins className="w-5 h-5 text-amber-500" />
  },
  {
    id: 2,
    titleEn: "The 'Extra Cha' Trap",
    titleBn: "অতিরিক্ত চা-নাস্তার গোলকধাঁধা",
    ideaEn: "One singara and tea is just 20 BDT. But if you do it 3 times a day, that's 1,800 BDT a month! That's enough to pay your electricity bill or start a small DPS. Small leaks sink big ships.",
    ideaBn: "একটা সিঙ্গাড়া আর এক কাপ চা মাত্র ২০ টাকা। কিন্তু দিনে ৩ বার মানে মাসে ১,৮০০ টাকা! এই টাকা দিয়ে আপনার কারেন্ট বিল হয়ে যেত অথবা একটা ডিপিএস শুরু করা যেত। ছোট ছিদ্র যেমন নৌকা ডুবিয়ে দেয়, এই খরচগুলোও তেমন।",
    insightEn: "Small daily habits are either building your future or stealing your savings.",
    insightBn: "প্রতিদিনের ছোট অভ্যাসগুলো হয় আপনার ভবিষ্যৎ গড়ছে, নাহয় আপনার সঞ্চয় চুরি করছে।",
    reflectionEn: "What did you spend last week that you didn’t actually need?",
    reflectionBn: "গত সপ্তাহে এমন কী খরচ করেছেন যা আসলে আপনার প্রয়োজন ছিল না?",
    actionEn: "Identify 3 'WANT' purchases you made today that weren't strictly necessary.",
    actionBn: "আজ এমন ৩টি খরচের লিস্ট করুন যা জরুরি ছিল না কিন্তু আপনি করেছেন (যেমন: বাইরের খাবার)।",
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />
  },
  {
    id: 3,
    titleEn: "Your Money is Shrinking Every Day",
    titleBn: "বালিশের তলার টাকা দিন দিন ছোট হচ্ছে",
    ideaEn: "If you keep 10,000 BDT in a box today, next year it will buy only 9,000 BDT worth of fish or rice. Prices are going up, so your idle cash is actually losing power. Profit from a bank helps it grow back.",
    ideaBn: "১০,০০০ টাকা আজ আলমারিতে রাখলে পরের বছর তা দিয়ে মাত্র ৯,০০০ টাকার মাছ বা চাল কেনা যাবে। জিনিসের দাম বাড়ছে, তাই অলস টাকা আসলে শুকিয়ে যাচ্ছে। ডিপিএস বা সঞ্চয়পত্র এই টাকা বড় করতে সাহায্য করে।",
    insightEn: "Saving isn't just about hiding money — it's about making your money work for you.",
    insightBn: "সঞ্চয় মানে শুধু টাকা জমিয়ে রাখা নয় — বরং টাকাকে কাজে লাগিয়ে সেটা বাড়ানো।",
    reflectionEn: "What did you spend last week that you didn’t actually need?",
    reflectionBn: "গত সপ্তাহে এমন কী খরচ করেছেন যা আসলে আপনার প্রয়োজন ছিল না?",
    actionEn: "Set a goal to save exactly 10% of your next income as soon as you receive it.",
    actionBn: "আগামী মাসের বেতন পাওয়ার সাথে সাথে অন্তত ১০% আগে আলাদা করে সঞ্চয় করার সংকল্প নিন।",
    icon: <TrendingUp className="w-5 h-5 text-blue-500" />
  },
  {
    id: 4,
    titleEn: "The 'Offer' Trap",
    titleBn: "অফার বা ডিসকাউন্টের ফাঁদ",
    ideaEn: "Buying a 2,000 BDT shirt for 1,500 BDT just because it's '500 BDT off' doesn't mean you saved 500. It means you spent 1,500 BDT that you didn't plan to.",
    ideaBn: "২,০০০ টাকার জামা ১,৫০০ টাকায় পাওয়া যাচ্ছে বলে কিনে ফেলা '৫০০ টাকা বাঁচানো' নয়, বরং অপ্রয়োজনীয় ১,৫০০ টাকা খরচ করা। অফারের লোভে পকেট খালি করা বোকামি।",
    insightEn: "A discount on something you don't need is still a 100% loss of your money.",
    insightBn: "অপ্রয়োজনীয় জিনিসের উপর ছাড় মানে আসলে আপনার টাকার ১০০% ক্ষতি।",
    reflectionEn: "What did you spend last week that you didn’t actually need?",
    reflectionBn: "গত সপ্তাহে এমন কী খরচ করেছেন যা আসলে আপনার প্রয়োজন ছিল না?",
    actionEn: "Next time you see an offer, wait 24 hours before buying it. Ask: 'Do I really need this?'",
    actionBn: "পরের বার কোনো অফার দেখলে কেনার আগে ২৪ ঘণ্টা অপেক্ষা করুন। নিজেকে প্রশ্ন করুন: 'এটা কি আসলেই দরকার?'",
    icon: <HandCoins className="w-5 h-5 text-purple-500" />
  },
  {
    id: 5,
    titleEn: "The Secret to Growing Wealth",
    titleBn: "সম্পদ বাড়ানোর গোপন রহস্য",
    ideaEn: "Most people save what is 'left over' after spending. Rich people spend what is 'left over' after saving. Even 500 BDT saved first is better than 5,000 BDT 'hoped' for later.",
    ideaBn: "বেশিরভাগ মানুষ খরচ করার পর যা বাঁচে তা জমানোর চেষ্টা করে। কিন্তু বুদ্ধিমানরা আগে সঞ্চয় করে, তারপর বাকি টাকা খরচ করে। মাস শেষে ৫,০০০ জমানোর আশার চেয়ে পহেলা তারিখে ৫০০ জমানো ভালো।",
    insightEn: "Don't save what is left after spending; spend what is left after saving.",
    insightBn: "খরচের পর যা বাকি থাকে তা জমাবেন না; বরং জমানোর পর যা বাকি থাকে তা খরচ করুন।",
    reflectionEn: "What did you spend last week that you didn’t actually need?",
    reflectionBn: "গত সপ্তাহে এমন কী খরচ করেছেন যা আসলে আপনার প্রয়োজন ছিল না?",
    actionEn: "Open a separate 'Savings' box or account and move a small fixed amount the day you get paid.",
    actionBn: "বেতন পাওয়ার দিনেই একটি আলাদা বক্সে বা অ্যাকাউন্টে নির্দিষ্ট পরিমাণ টাকা সরিয়ে রাখুন।",
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />
  },
  {
    id: 6,
    titleEn: "The 'Rainy Day' Buffer",
    titleBn: "বিপদের দিনের বন্ধু",
    ideaEn: "Life is unpredictable. A sudden illness or a broken phone shouldn't force you to borrow money with interest. Even a small buffer of 5,000 BDT can save you from a huge debt crisis.",
    ideaBn: "জীবন অনিশ্চিত। হঠাৎ রোগ-বালাই বা দরকারি জিনিস নষ্ট হলে যাতে ধার করতে না হয়, সেজন্য ছোট একটা তহবিল থাকা জরুরি। মাত্র ৫,০০০ টাকার একটা জমানো তহবিল আপনাকে বড় ঋণ থেকে বাঁচাতে পারে।",
    insightEn: "An emergency fund is not just money; it is insurance for your peace of mind.",
    insightBn: "জরুরি তহবিল শুধু টাকা নয়; এটি আপনার মানসিক শান্তির গ্যারান্টি।",
    reflectionEn: "What did you spend last week that you didn’t actually need?",
    reflectionBn: "গত সপ্তাহে এমন কী খরচ করেছেন যা আসলে আপনার প্রয়োজন ছিল না?",
    actionEn: "Start an 'Emergency Pot'. Move just 500 BDT today and don't touch it unless it's a real crisis.",
    actionBn: "আজই একটি 'জরুরি বাক্স' শুরু করুন। মাত্র ৫০০ টাকা সরিয়ে রাখুন এবং কঠিন বিপদ ছাড়া ওটা ধরবেন না।",
    icon: <ShieldCheck className="w-5 h-5 text-amber-600" />
  },
  {
    id: 7,
    titleEn: "The High-Interest Hook",
    titleBn: "ঋণের মরণফাঁদ",
    ideaEn: "Borrowing money for 'Wants' (a new phone or luxury) is a trap. You pay back much more than you borrowed. High-interest loans from 'Mohajons' or apps can destroy your peace for years.",
    ideaBn: "শখ মেটাতে (যেমন নতুন ফোন বা উৎসব) ঋণ নেওয়া একটি বড় ফাঁদ। আপনি যা ধার করেন তার চেয়ে অনেক বেশি ফেরত দিতে হয়। চড়া সুদের ঋণ আপনার বহু বছরের সুখ-শান্তি কেড়ে নিতে পারে।",
    insightEn: "Interest is the price you pay for things you can't afford yet.",
    insightBn: "সুদ হলো এমন কিছুর জন্য দেওয়া মূল্য, যা কেনার সামর্থ্য আপনার এখনো হয়নি।",
    reflectionEn: "What did you spend last week that you didn’t actually need?",
    reflectionBn: "গত সপ্তাহে এমন কী খরচ করেছেন যা আসলে আপনার প্রয়োজন ছিল না?",
    actionEn: "Commit to never taking a loan for anything that doesn't earn you money back.",
    actionBn: "আজ প্রতিজ্ঞা করুন যে, যা থেকে আয় হয় না এমন কোনো জিনিসের জন্য কখনোই চড়া সুদে ঋণ নেবেন না।",
    icon: <TrendingDown className="w-5 h-5 text-red-500" />
  }
];

export default function FinanceCoach() {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  const toggleLesson = (id: number) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <section className="mb-8">
      <div className="flex items-center gap-2 mb-4 px-2">
        <Lightbulb className="w-5 h-5 text-amber-500 fill-amber-500" />
        <h3 className="font-bold text-gray-900 uppercase text-xs tracking-widest">Money Master coach (আর্থিক শিক্ষা)</h3>
      </div>
      
      <div className="flex flex-col gap-4">
        {lessons.map((lesson) => {
          const isExpanded = expandedId === lesson.id;
          
          return (
            <motion.div 
              key={lesson.id}
              layout
              initial={false}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <button 
                onClick={() => toggleLesson(lesson.id)}
                className="w-full text-left p-5 flex gap-4 hover:bg-gray-50/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center shrink-0">
                  {lesson.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="font-bold text-gray-900 truncate pr-4">{lesson.titleEn}</h4>
                    <motion.div
                      animate={{ rotate: isExpanded ? 180 : 0 }}
                      className="shrink-0"
                    >
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    </motion.div>
                  </div>
                  <p className="text-[10px] text-gray-400 font-bold truncate">{lesson.titleBn}</p>
                </div>
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                  >
                    <div className="px-5 pb-5 ml-14">
                      <div className="space-y-4 pt-2 border-t border-gray-50">
                        <div>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {lesson.ideaEn}
                          </p>
                          <p className="text-xs text-gray-400 mt-1 italic">
                            {lesson.ideaBn}
                          </p>
                        </div>

                        <div className="border-l-4 border-amber-400 pl-3">
                          <p className="text-xs font-black text-gray-900 uppercase tracking-tighter">Key Insight (মূল কথা):</p>
                          <p className="text-sm font-medium text-gray-900">"{lesson.insightEn}"</p>
                          <p className="text-[11px] text-gray-500 mt-0.5 italic">"{lesson.insightBn}"</p>
                        </div>
                        
                        <div className="bg-emerald-50/50 p-3 rounded-xl border border-emerald-50">
                          <p className="text-xs font-bold text-emerald-800 flex items-center gap-2">
                             <CheckCircle2 className="w-3 h-3" />
                             QUICK ACTION (কি করবেন):
                          </p>
                          <p className="text-xs text-emerald-700 mt-1">
                            {lesson.actionEn}
                          </p>
                          <p className="text-[10px] text-emerald-600/70 mt-0.5">
                            {lesson.actionBn}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-gray-50">
                          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1 italic">Reflection Question (নিজেকে প্রশ্ন করুন):</p>
                          <p className="text-xs font-medium text-gray-700 italic">
                            "{lesson.reflectionEn}"
                          </p>
                          <p className="text-[10px] text-gray-400 mt-1">
                            "{lesson.reflectionBn}"
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

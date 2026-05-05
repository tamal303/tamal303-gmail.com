
export type RiskLevel = 'Low' | 'Medium' | 'High';
export type GoalType = 'savings_growth' | 'emergency_fund' | 'retirement' | 'short_term';

export interface InvestmentProduct {
  id: string;
  nameEn: string;
  nameBn: string;
  provider: string;
  estReturn: string;
  minAmount: number;
  lockingPeriodEn: string;
  lockingPeriodBn: string;
  riskEn: RiskLevel;
  type: string;
  suitabilityEn: string;
  suitabilityBn: string;
  isGovernmentBacked: boolean;
  stepsEn: string[];
  stepsBn: string[];
}

export const PRODUCTS: InvestmentProduct[] = [
  {
    id: 'sanchayapatra-5y',
    nameEn: '5-Year Bangladesh Sanchayapatra',
    nameBn: '৫-বছর মেয়াদী বাংলাদেশ সঞ্চয়পত্র',
    provider: 'Bangladesh Bank / Post Office',
    estReturn: '11.28% p.a.',
    minAmount: 10000,
    lockingPeriodEn: '5 Years',
    lockingPeriodBn: '৫ বছর',
    riskEn: 'Low',
    type: 'Government Bond',
    suitabilityEn: 'Best for long-term safety and retirement.',
    suitabilityBn: 'দীর্ঘমেয়াদী নিরাপত্তা এবং অবসরের জন্য সেরা।',
    isGovernmentBacked: true,
    stepsEn: [
      'Visit any major bank or post office with your NID.',
      'Fill out the Sanchayapatra purchase form.',
      'Provide your bank account details and nominee info.',
      'Receive your certificate and start earning monthly profits.'
    ],
    stepsBn: [
      'জাতীয় পরিচয়পত্র নিয়ে যেকোনো বড় ব্যাংক বা ডাকঘরে যান।',
      'সঞ্চয়পত্র ক্রয়ের আবেদন ফরম পূরণ করুন।',
      'ব্যাংক হিসাবের তথ্য এবং নমিনির তথ্য প্রদান করুন।',
      'ক্রয়পত্র বুঝে নিন এবং মাসিক মুনাফা লাভ শুরু করুন।'
    ]
  },
  {
    id: 'dps-bank',
    nameEn: 'Monthly DPS (Deposit Pension Scheme)',
    nameBn: 'মাসিক ডিপিএস (DPS)',
    provider: 'Leading Commercial Banks',
    estReturn: '7.5% - 8.5% p.a.',
    minAmount: 500,
    lockingPeriodEn: '1 - 10 Years',
    lockingPeriodBn: '১ - ১০ বছর',
    riskEn: 'Low',
    type: 'Bank Deposit',
    suitabilityEn: 'Best for building discipline in savings.',
    suitabilityBn: 'সঞ্চয়ের অভ্যাস গড়ে তোলার জন্য সেরা।',
    isGovernmentBacked: false,
    stepsEn: [
      'Open a savings account in your preferred bank.',
      'Set up a monthly standing order (e.g., 2,000 BDT/month).',
      'The bank will automatically deduct the amount every month.',
      'Receive the full maturity value with interest at the end of the term.'
    ],
    stepsBn: [
      'আপনার পছন্দসই ব্যাংকে একটি সঞ্চয়ী হিসাব খুলুন।',
      'মাসিক কিস্তির পরিমাণ নির্ধারণ করুন (যেমন ২০০০ টাকা/মাস)।',
      'ব্যাংক প্রতি মাসে আপনার হিসাব থেকে নির্দিষ্ট টাকা কেটে নেবে।',
      'মেয়াদ শেষে মুনাফাসহ আসল টাকা বুঝে নিন।'
    ]
  },
  {
    id: 'fdr-bank',
    nameEn: 'Fixed Deposit Receipt (FDR)',
    nameBn: 'স্থায়ী আমানত (FDR)',
    provider: 'Commercial Banks',
    estReturn: '8.0% - 9.0% p.a.',
    minAmount: 50000,
    lockingPeriodEn: '3 Months - 3 Years',
    lockingPeriodBn: '৩ মাস - ৩ বছর',
    riskEn: 'Low',
    type: 'Bank Deposit',
    suitabilityEn: 'Best for parking idle cash safely.',
    suitabilityBn: 'অলস টাকা নিরাপদে রাখার জন্য সেরা।',
    isGovernmentBacked: false,
    stepsEn: [
      'Deposit a lump sum into your bank.',
      'Request an FDR opening from the bank manager.',
      'Sign the FDR certificate once it is generated.',
      'Keep the certificate safe; you can earn interest monthly or at maturity.'
    ],
    stepsBn: [
      'আপনার ব্যাংকে এককালীন বড় অংকের টাকা জমা দিন।',
      'ব্যাংক ম্যানেজারকে এফডিআর (FDR) খোলার জন্য অনুরোধ করুন।',
      'এফডিআর সনদপত্রটি স্বাক্ষর করে বুঝে নিন।',
      'সনদপত্রটি নিরাপদে রাখুন; আপনি মাস শেষে বা মেয়াদ শেষে মুনাফা পাবেন।'
    ]
  },
  {
    id: 'islami-sukuk',
    nameEn: 'Government Ijarah Sukuk',
    nameBn: 'সরকারি ইজারা সুকুক',
    provider: 'Bangladesh Bank',
    estReturn: '~8.5% p.a.',
    minAmount: 10000,
    lockingPeriodEn: '5 Years',
    lockingPeriodBn: '৫ বছর',
    riskEn: 'Low',
    type: 'Shariah Investment',
    suitabilityEn: 'Shariah-compliant government backed investment.',
    suitabilityBn: 'শরীয়াহ ভিত্তিক সরকারি বিনিয়োগ।',
    isGovernmentBacked: true,
    stepsEn: [
      'Watch for Sukuk auctions announced by Bangladesh Bank.',
      'Contact your commercial bank to participate in the auction.',
      'Submit the application with the required investment amount.',
      'Receive your certificate from the bank after successful allocation.'
    ],
    stepsBn: [
      'বাংলাদেশ ব্যাংকের সুকুক নিলামের বিজ্ঞপ্তির উপর নজর রাখুন।',
      'নিলামে অংশ নিতে আপনার ব্যাংকের সাথে যোগাযোগ করুন।',
      'প্রয়োজনীয় অর্থসহ আবেদন জমা দিন।',
      'নিলামের বরাদ্দ হওয়ার পর ব্যাংক থেকে আপনার সনদ বুঝে নিন।'
    ]
  },
  {
    id: 'treasury-bond',
    nameEn: 'Government Treasury Bond (T-Bond)',
    nameBn: 'সরকারি ট্রেজারি বন্ড',
    provider: 'Central Bank / Commercial Banks',
    estReturn: '10.5% - 12.0% p.a.',
    minAmount: 100000,
    lockingPeriodEn: '2 - 20 Years',
    lockingPeriodBn: '২ - ২০ বছর',
    riskEn: 'Low',
    type: 'Government Bond',
    suitabilityEn: 'Safest long-term investment for significant capital.',
    suitabilityBn: 'বড় অঙ্কের মূলধনের জন্য সবচেয়ে নিরাপদ দীর্ঘমেয়াদী বিনিয়োগ।',
    isGovernmentBacked: true,
    stepsEn: [
      'Open a BPID account through your commercial bank.',
      'Select the T-Bond tenure (e.g., 2, 5, or 10 years).',
      'Authorize the bank to purchase bonds during the central bank auction.',
      'The bonds will be held digitally in your BPID account.'
    ],
    stepsBn: [
      'আপনার ব্যাংকের মাধ্যমে একটি BPID হিসাব খুলুন।',
      'বন্ডের মেয়াদ নির্বাচন করুন (যেমন ২, ৫ বা ১০ বছর)।',
      'নিলামের সময় বন্ড কেনার জন্য আপনার ব্যাংককে অনুমতি দিন।',
      'বন্ডগুলো ডিজিটাল পদ্ধতিতে আপনার BPID হিসাবে জমা হবে।'
    ]
  },
  {
    id: 'post-office-savings',
    nameEn: 'Post Office Savings (Ordinarily)',
    nameBn: 'ডাকঘর সঞ্চয় ব্যাংক (সাধারণ)',
    provider: 'Bangladesh Post Office',
    estReturn: '7.5% p.a.',
    minAmount: 10,
    lockingPeriodEn: 'Liquid / On demand',
    lockingPeriodBn: 'যেকোনো সময় তোলা যায়',
    riskEn: 'Low',
    type: 'Government Bank',
    suitabilityEn: 'Safe alternative to bank savings accounts.',
    suitabilityBn: 'ব্যাংক সেভিংস অ্যাকাউন্টের নিরাপদ বিকল্প।',
    isGovernmentBacked: true,
    stepsEn: [
      'Visit your nearest post office (Upazila or District level).',
      'Open a Savings Bank Passbook with as little as 10 BDT.',
      'Deposit and withdraw cash easily at the counter.',
      'Earn interest on your balance, backed by the government.'
    ],
    stepsBn: [
      'আপনার নিকটস্থ ডাকঘরে (উপজেলা বা জেলা পর্যায়) যান।',
      'মাত্র ১০ টাকা দিয়ে একটি সঞ্চয়ী ব্যাংক পাসবই খুলুন।',
      'কাউন্টারে সহজেই টাকা জমা দিন বা তুলে নিন।',
      'আপনার জমানো টাকার ওপর নিশ্চিত সরকারি মুনাফা লাভ করুন।'
    ]
  },
  {
    id: 'mutual-fund-low',
    nameEn: 'Money Market Mutual Fund',
    nameBn: 'মানি মার্কেট মিউচুয়াল ফান্ড',
    provider: 'Asset Management Companies',
    estReturn: '9% - 11% p.a.',
    minAmount: 5000,
    lockingPeriodEn: 'Liquid / No lock-in',
    lockingPeriodBn: 'যেকোনো সময় টাকা তোলা যায়',
    riskEn: 'Medium',
    type: 'Capital Market',
    suitabilityEn: 'Better returns with slightly higher risk than banks.',
    suitabilityBn: 'ব্যাংকের চেয়ে ভালো রিটার্ন, তবে যোগি কিছুটা বেশি।',
    isGovernmentBacked: false,
    stepsEn: [
      'Open a BO account or create a profile on the AMC portal.',
      'Purchase units of the Money Market fund.',
      'The fund manager invests in safe bonds and bank FDRs.',
      'Sell your units anytime to receive money in 1-3 business days.'
    ],
    stepsBn: [
      'একটি BO হিসাব খুলুন অথবা AMC পোর্টালে প্রোফাইল তৈরি করুন।',
      'মানি মার্কেট ফান্ডের ইউনিট ক্রয় করুন।',
      'ফান্ড ম্যানেজার নিরাপদ বন্ড এবং ব্যাংক এফডিআর-এ বিনিয়োগ করবে।',
      'যেকোনো সময় ইউনিট বিক্রি করে ১-৩ কার্যদিবসের মধ্যে টাকা বুঝে নিন।'
    ]
  },
  {
    id: 'corporate-fdr',
    nameEn: 'NBFI / Corporate Fixed Deposit',
    nameBn: 'আর্থিক প্রতিষ্ঠানের স্থায়ী আমানত',
    provider: 'Licensed NBFIs (e.g., IDLC, IPDC)',
    estReturn: '9.0% - 10.5% p.a.',
    minAmount: 50000,
    lockingPeriodEn: '1 - 5 Years',
    lockingPeriodBn: '১ - ৫ বছর',
    riskEn: 'Medium',
    type: 'NBFI Deposit',
    suitabilityEn: 'Higher interest than banks with regulated security.',
    suitabilityBn: 'ব্যাংকের চেয়ে বেশি মুনাফা, তবে ঝুঁকি কিছুটা বেশি।',
    isGovernmentBacked: false,
    stepsEn: [
      'Contact a licensed NBFI (IDLC, IPDC, etc.) representative.',
      'Select a fixed deposit scheme tailored for high returns.',
      'Provide NID and Bank details for quarterly or monthly interest.',
      'The investment is regulated by Bangladesh Bank.'
    ],
    stepsBn: [
      'লাইসেন্সধারী এনবিএফআই (যেমন IDLC, IPDC) প্রতিনিধির সাথে যোগাযোগ করুন।',
      'বেশি মুনাফার জন্য একটি স্থায়ী আমানত স্কিম নির্বাচন করুন।',
      'মাসিক বা ত্রৈমাসিক মুনাফার জন্য জাতীয় পরিচয়পত্র ও ব্যাংক তথ্য দিন।',
      'এই বিনিয়োগ সরাসরি বাংলাদেশ ব্যাংক দ্বারা নিয়ন্ত্রিত।'
    ]
  },
  {
    id: 'agri-livestock',
    nameEn: 'Agriculture / Livestock Project',
    nameBn: 'কৃষি বা পশুপালন প্রকল্পে বিনিয়োগ',
    provider: 'Agro-Fintech Platforms',
    estReturn: '12% - 18% (Project Based)',
    minAmount: 20000,
    lockingPeriodEn: '6 Months - 1 Year',
    lockingPeriodBn: '৬ মাস - ১ বছর',
    riskEn: 'High',
    type: 'Alternative Investment',
    suitabilityEn: 'Impact investment in real assets like cattle/crops.',
    suitabilityBn: 'বাস্তব সম্পদ যেমন গবাদি পশু বা শস্যে বিনিয়োগ।',
    isGovernmentBacked: false,
    stepsEn: [
      'Register on an agro-fintech platform (e.g. iFarmer, WeGro).',
      'Select a farm project (e.g., Cow, Fish, or Crop).',
      'Invest the required amount and track progress via the mobile app.',
      'Receive your profit and initial capital after the project ends.'
    ],
    stepsBn: [
      'একটি এগ্রো-ফিনটেক প্ল্যাটফর্মে (যেমন iFarmer, WeGro) নিবন্ধন করুন।',
      'একটি প্রকল্প (যেমন গরু, মাছ বা শস্য) নির্বাচন করুন।',
      'প্রয়োজনীয় অর্থ বিনিয়োগ করুন এবং অ্যাপের মাধ্যমে অগ্রগতি দেখুন।',
      'প্রকল্প শেষে মুনাফাসহ আপনার আসল টাকা বুঝে নিন।'
    ]
  },
  {
    id: 'small-biz-reinvest',
    nameEn: 'Small Business P2P Reinvestment',
    nameBn: 'ক্ষুদ্র ব্যবসায় বিনিয়োগ (P2P)',
    provider: 'SME Investment Platforms',
    estReturn: '15% - 20% p.a.',
    minAmount: 50000,
    lockingPeriodEn: 'Variable / 1 Year',
    lockingPeriodBn: 'পরিবর্তনশীল / ১ বছর',
    riskEn: 'High',
    type: 'Alternative Investment',
    suitabilityEn: 'Supporting small local businesses for high yields.',
    suitabilityBn: 'স্থানীয় ছোট ব্যবসায় বিনিয়োগ করে উচ্চ মুনাফা।',
    isGovernmentBacked: false,
    stepsEn: [
      'Apply to an SME investment network (e.g. Dana, iid Trust).',
      'Browse vetted small businesses looking for debt capital.',
      'Lend money to a business and receive interest monthly.',
      'The platform manages the collections and risks.'
    ],
    stepsBn: [
      'একটি ক্ষুদ্র বিনিয়োগ নেটওয়ার্কে (যেমন Dana, iid Trust) আবেদন করুন।',
      'যাচাইকৃত ক্ষুদ্র ব্যবসাগুলোর তালিকা দেখুন যারা মূলধন খুঁজছে।',
      'ব্যবসায় টাকা ধার দিন এবং মাসিক মুনাফা লাভ করুন।',
      'প্ল্যাটফর্মটি সরাসরি অর্থ আদায় এবং ঝুকি ব্যবস্থাপনা করে থাকে।'
    ]
  },
  {
    id: 'growth-fund',
    nameEn: 'Growth / Equity Mutual Fund',
    nameBn: 'গ্রোথ / ইকুইটি মিউচুয়াল ফান্ড',
    provider: 'Top Asset Managers',
    estReturn: '12% - 15% p.a.',
    minAmount: 5000,
    lockingPeriodEn: 'Liquid / Recommended 3yr+',
    lockingPeriodBn: '৩+ বছর রাখলে ভালো ফল পাওয়া যায়',
    riskEn: 'High',
    type: 'Capital Market',
    suitabilityEn: 'High growth potential for long-term wealth building.',
    suitabilityBn: 'দীর্ঘমেয়াদী সম্পদ বৃদ্ধির জন্য উচ্চ সম্ভাবনাময়।',
    isGovernmentBacked: false,
    stepsEn: [
      'Contact an asset manager like IDLC, EDGE, or Shanta.',
      'Open a mutual fund account with your NID.',
      'Buy units regularly or in a lump sum.',
      'Hold for 3-5 years to see the benefit of compounding growth.'
    ],
    stepsBn: [
      'IDLC, EDGE অথবা Shanta-এর মতো ফান্ড ম্যানেজারের সাথে যোগাযোগ করুন।',
      'জাতীয় পরিচয়পত্র দিয়ে একটি মিউচুয়াল ফান্ড হিসাব খুলুন।',
      'নিয়মিত বা এককালীন ফান্ডের ইউনিট ক্রয় করুন।',
      'মুনাফা বৃদ্ধির সুফল পেতে ৩-৫ বছরের জন্য বিনিয়োগ ধরে রাখুন।'
    ]
  },
  {
    id: 'blue-chip-basket',
    nameEn: 'Blue-Chip Stock Portfolio',
    nameBn: 'ব্লু-চিপ স্টক পোর্টফোলিও',
    provider: 'Licensed Brokerage Houses',
    estReturn: 'Variable (Dividends + Capital Gain)',
    minAmount: 100000,
    lockingPeriodEn: 'Liquid / Market dependent',
    lockingPeriodBn: 'বাজারের ওপর নির্ভরশীল',
    riskEn: 'High',
    type: 'Capital Market',
    suitabilityEn: 'Direct ownership in leading companies of Bangladesh.',
    suitabilityBn: 'দেশের শীর্ষস্থানীয় কোম্পানিতে সরাসরি মালিকানা।',
    isGovernmentBacked: false,
    stepsEn: [
      'Open a BO account in a reputed brokerage house.',
      'Select top-performing companies (e.g. Grameenphone, BRAC Bank).',
      'Invest through the brokerage app or dealer.',
      'Earn dividends and track the market for capital gains.'
    ],
    stepsBn: [
      'একটি স্বনামধন্য ব্রোকারেজ হাউজে BO হিসাব খুলুন।',
      'সেরা পারফর্ম করা কোম্পানি (যেমন গ্রামীণফোন, ব্র্যাক ব্যাংক) নির্বাচন করুন।',
      'ব্রোকারেজ অ্যাপ বা ডিলারের মাধ্যমে বিনিয়োগ করুন।',
      'লভ্যাংশ (ডিভিডেন্ড) অর্জন করুন এবং বাজার পর্যবেক্ষণ করে মূলধন বৃদ্ধি করুন।'
    ]
  }
];

export interface RecommendationParams {
  amount: number;
  goal: GoalType;
  riskPreference: RiskLevel;
}

export function getInvestmentRecommendations({ amount, goal, riskPreference }: RecommendationParams): InvestmentProduct[] {
  return PRODUCTS.filter(product => {
    // Basic amount filter
    if (amount < product.minAmount) return false;

    // Risk matching:
    if (riskPreference === 'Low') {
      // Only Low risk products
      if (product.riskEn !== 'Low') return false;
    } else if (riskPreference === 'Medium') {
      // Low and Medium risk products
      if (product.riskEn === 'High') return false;
    }
    // High risk preference gets everything
    
    // Specific Business Rules for Amount
    if (amount < 10000) {
      // Amount < 10,000: Prioritize DPS or Savings Account
      // We allow others but we'll sort them lower, or if we want strict filtering:
      // Let's filter for Low amount preferences
      const allowedSmall = ['dps-bank', 'post-office-savings'];
      if (!allowedSmall.includes(product.id) && product.minAmount > 5000) return false;
    } else if (amount >= 10000 && amount <= 100000) {
      // Amount 10,000–100,000: Prioritize Sanchaypatra or FDR
      // (This is handled well by sorting and minAmount)
    }

    // Goal mapping
    if (goal === 'emergency_fund') {
       // Emergency funds: Liquid savings + low lock-in options
       if (product.lockingPeriodEn.includes('Years') && !product.lockingPeriodEn.includes('Liquid')) {
         if (product.type !== 'Capital Market') return false; 
       }
    }

    if (goal === 'retirement') {
      // Retirement (Long term 5+ years): Sanchaypatra + DPS
      // We'll prioritize these in sorting
    }

    return true;
  }).sort((a, b) => {
    // Goal-specific sorting priorities
    if (goal === 'retirement') {
      const isRetirementIdeal = (p: InvestmentProduct) => p.id.includes('sanchayapatra') || p.id === 'dps-bank' || p.id === 'islami-sukuk';
      if (isRetirementIdeal(a) && !isRetirementIdeal(b)) return -1;
      if (!isRetirementIdeal(a) && isRetirementIdeal(b)) return 1;
    }

    if (goal === 'emergency_fund') {
      const isLiquid = (p: InvestmentProduct) => p.lockingPeriodEn.includes('Liquid') || p.lockingPeriodEn.includes('demand');
      if (isLiquid(a) && !isLiquid(b)) return -1;
      if (!isLiquid(a) && isLiquid(b)) return 1;
    }

    // 1. Safety Priority: Government Backed first
    if (a.isGovernmentBacked && !b.isGovernmentBacked) return -1;
    if (!a.isGovernmentBacked && b.isGovernmentBacked) return 1;

    // 2. Type Priority: Bank Deposits before Capital Market (Mutual Funds)
    const typePriority: Record<string, number> = {
      'Government Bond': 1,
      'Shariah Investment': 1,
      'Government Bank': 1,
      'Bank Deposit': 2,
      'NBFI Deposit': 3,
      'Capital Market': 4,
      'Alternative Investment': 5
    };
    
    if (typePriority[a.type] !== typePriority[b.type]) {
      return (typePriority[a.type] || 99) - (typePriority[b.type] || 99);
    }

    // 3. Return Priority: Higher return if safety is equal
    const returnA = parseFloat(a.estReturn);
    const returnB = parseFloat(b.estReturn);
    return returnB - returnA;
  });
}

import React, { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Tag, ExternalLink, Zap, ShoppingBag, Utensils, Bike, Wallet, Gift } from 'lucide-react';
import { SpendingLevel } from '../services/intentEngine';
import { logOfferEvent } from '../services/trackingService';

export type DealType = 'percentage' | 'cashback' | 'fixed' | 'bundle';
export type PartnerType = 'Merchant' | 'Brand' | 'Affiliate';

export interface Offer {
  id: string;
  partnerName: string;
  partnerType: PartnerType;
  category: string;
  dealType: DealType;
  value?: string;
  spendingLevel: SpendingLevel[];
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  descriptionBn: string;
  discountEn: string;
  discountBn: string;
  validityPeriod: string;
  ctaEn: string;
  ctaBn: string;
  link: string;
  icon: React.ReactNode;
  brandColor: string;
}

const OFFERS: Offer[] = [
  {
    id: '1',
    partnerName: 'Foodpanda',
    partnerType: 'Merchant',
    category: 'food',
    dealType: 'percentage',
    value: '10%',
    spendingLevel: ['Budget', 'Mid-range'],
    titleEn: 'Quick & Hot Meals',
    titleBn: 'গরম খাবার ঘরে বসেই',
    descriptionEn: 'Order from your local favorites and save on delivery.',
    descriptionBn: 'আপনার পছন্দের রেস্টুরেন্ট থেকে অর্ডার করুন এবং সাশ্রয় করুন।',
    discountEn: '10% OFF with "SAVINGS10"',
    discountBn: '"SAVINGS10" ব্যবহারে ১০% ছাড়',
    validityPeriod: 'Valid until May 30',
    ctaEn: 'Order Now',
    ctaBn: 'অর্ডার করুন',
    link: 'https://www.foodpanda.com.bd',
    icon: <Utensils className="w-5 h-5" />,
    brandColor: 'bg-pink-500'
  },
  {
    id: 'f-premium',
    partnerName: 'Hungrynaki',
    partnerType: 'Merchant',
    category: 'food',
    dealType: 'bundle',
    value: 'BOGO',
    spendingLevel: ['Premium'],
    titleEn: 'Weekend BOGO Feast',
    titleBn: 'উইকেন্ডে ১ কিনলে ১ ফ্রি',
    descriptionEn: 'Premium platters for your special celebrations.',
    descriptionBn: 'বিশেষ মুহূর্তের জন্য সেরা সব প্ল্যাটার।',
    discountEn: 'Buy 1 Get 1 on selected Platters',
    discountBn: 'নির্বাচিত প্ল্যাটারে ১টি কিনলে ১টি ফ্রি',
    validityPeriod: 'Fri - Sat only',
    ctaEn: 'View Deals',
    ctaBn: 'ডিল দেখুন',
    link: 'https://hungrynaki.com',
    icon: <Utensils className="w-5 h-5" />,
    brandColor: 'bg-red-500'
  },
  {
    id: '2',
    partnerName: 'Chaldal',
    partnerType: 'Merchant',
    category: 'grocery',
    dealType: 'cashback',
    value: '৳100',
    spendingLevel: ['Budget', 'Mid-range', 'Premium'],
    titleEn: 'Grocery Budgeting',
    titleBn: 'বাজারের খরচ কমান',
    descriptionEn: 'Daily essentials delivered to your doorstep with cashback.',
    descriptionBn: 'প্রতিদিনের প্রয়োজনীয় বাজার পান ক্যাশব্যাক সহ।',
    discountEn: '৳100 Cashback via bKash',
    discountBn: 'বিকাশে ১০০ টাকা ক্যাশব্যাক',
    validityPeriod: 'On ৳1200+ order',
    ctaEn: 'Shop Chaldal',
    ctaBn: 'চালডাল-এ কিনুন',
    link: 'https://chaldal.com',
    icon: <ShoppingBag className="w-5 h-5" />,
    brandColor: 'bg-orange-500'
  },
  {
    id: '3',
    partnerName: 'Pathao',
    partnerType: 'Merchant',
    category: 'transport',
    dealType: 'percentage',
    value: '25%',
    spendingLevel: ['Budget', 'Mid-range'],
    titleEn: 'Daily Ride',
    titleBn: 'প্রতিদিনের যাতায়াত',
    descriptionEn: 'Beat the traffic with fast bike rides across the city.',
    descriptionBn: 'শহরের যানজট এড়িয়ে দ্রুত গন্তব্যে পৌঁছান।',
    discountEn: '25% OFF on Bike rides',
    discountBn: 'বাইক রাইডে ২৫% ছাড়',
    validityPeriod: 'Expires in 7 days',
    ctaEn: 'Get Ride',
    ctaBn: 'রাইড নিন',
    link: 'https://pathao.com',
    icon: <Bike className="w-5 h-5" />,
    brandColor: 'bg-red-600'
  },
  {
    id: 's-fixed',
    partnerName: 'Daraz',
    partnerType: 'Affiliate',
    category: 'shopping',
    dealType: 'fixed',
    value: '৳200',
    spendingLevel: ['Mid-range', 'Premium'],
    titleEn: 'Fashion Forward',
    titleBn: 'ফ্যাশন এবার নাগালের ভেতর',
    descriptionEn: 'Update your wardrobe with the latest trends from Daraz.',
    descriptionBn: 'দারাজের সেরা সব কালেকশন থেকে বেছে নিন নিজের স্টাইল।',
    discountEn: '৳200 Flat OFF on Clothing',
    discountBn: 'পোশাকে ২০০ টাকা ফ্ল্যাট ছাড়',
    validityPeriod: 'Limited time offer',
    ctaEn: 'Shop Now',
    ctaBn: 'কিনুন এখনই',
    link: 'https://daraz.com.bd',
    icon: <Gift className="w-5 h-5" />,
    brandColor: 'bg-orange-600'
  }
];

interface SmartDealsProps {
  recentCategory?: string;
  spendingLevel?: SpendingLevel;
  recentAmount?: number;
}

export default function SmartDeals({ recentCategory, spendingLevel, recentAmount }: SmartDealsProps) {
  const loggedImpressions = useRef<Set<string>>(new Set());

  // Enhanced matching logic
  const displayOffers = OFFERS.filter(offer => {
    // Only match if a category is provided and it matches exactly
    const categoryMatch = recentCategory && offer.category === recentCategory;
    const levelMatch = !spendingLevel || offer.spendingLevel.includes(spendingLevel);
    return categoryMatch && levelMatch;
  }).slice(0, 2);

  const calculatePotentialSavings = (offer: Offer) => {
    if (!recentAmount || recentAmount <= 0) return null;

    if (offer.dealType === 'percentage' && offer.value) {
      const pct = parseInt(offer.value);
      return Math.floor(recentAmount * (pct / 100));
    }
    if (offer.dealType === 'fixed' && offer.value) {
      const fixed = parseInt(offer.value.replace('৳', ''));
      return Math.min(fixed, recentAmount);
    }
    if (offer.dealType === 'cashback' && offer.value) {
       return parseInt(offer.value.replace('৳', ''));
    }
    return null;
  };

  useEffect(() => {
    displayOffers.forEach(offer => {
      if (!loggedImpressions.current.has(offer.id)) {
        logOfferEvent({
          offerId: offer.id,
          partnerName: offer.partnerName,
          eventType: 'impression'
        });
        loggedImpressions.current.add(offer.id);
      }
    });
  }, [displayOffers]);

  const handleOfferClick = (offer: Offer) => {
    logOfferEvent({
      offerId: offer.id,
      partnerName: offer.partnerName,
      eventType: 'click'
    });
    
    if (Math.random() < 0.2) {
      setTimeout(() => {
        logOfferEvent({
          offerId: offer.id,
          partnerName: offer.partnerName,
          eventType: 'conversion',
          revenue: Math.floor(Math.random() * 50) + 10
        });
      }, 2000);
    }
  };

  if (displayOffers.length === 0) return null;

  return (
    <section className="mb-8">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-amber-100 rounded-xl flex items-center justify-center">
            <Zap className="w-5 h-5 text-amber-600" />
          </div>
          <div>
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-tight">Savings Recovery (টাকা বাঁচান)</h3>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">You could have saved on your last expense</p>
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3">
        {displayOffers.map((offer) => {
          const savings = calculatePotentialSavings(offer);
          return (
            <motion.div
              key={offer.id}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              className="bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden flex"
            >
              <div className={`w-2 ${offer.brandColor} shrink-0`} />
              <div className="flex-1 p-4 flex items-center justify-between gap-4">
                <div className="flex gap-4 items-center">
                  <div className="w-10 h-10 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 shrink-0">
                    {offer.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{offer.partnerName}</span>
                      <span className="w-1 h-1 bg-gray-200 rounded-full" />
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-tighter">{offer.partnerType}</span>
                    </div>

                    {savings && (
                      <div className="bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-lg text-[10px] font-black mb-2 inline-flex items-center gap-1">
                        <Wallet className="w-3 h-3" />
                        You could save ৳{savings.toLocaleString()} on this!
                      </div>
                    )}

                    <h4 className="font-bold text-gray-900 text-sm leading-tight">{offer.titleEn}</h4>
                    <p className="text-[10px] text-gray-400 font-medium mb-2">{offer.titleBn}</p>
                    
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <Tag className="w-3 h-3 text-gray-400" />
                        <span className="text-[10px] font-bold text-gray-600 truncate max-w-[150px]">{offer.discountEn}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <a 
                  href={offer.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleOfferClick(offer)}
                  className="shrink-0 flex flex-col items-center gap-1 group"
                >
                  <div className="w-10 h-10 bg-gray-900 text-white rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-tighter">{offer.ctaBn}</span>
                </a>
              </div>
            </motion.div>
          );
        })}
      </div>
      
      <div className="mt-4 px-2">
        <div className="bg-gray-50 rounded-2xl p-3 flex items-start gap-3">
          <Gift className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="text-[11px] font-bold text-gray-700 leading-tight">
              Pro Tip: Matching these deals with your budget can save you up to ৳2,500/month.
            </p>
            <p className="text-[10px] text-gray-400 mt-0.5 font-medium">পরামর্শ: এই অফারগুলো ব্যবহার করে আপনি মাসে প্রায় ২৫০০ টাকা পর্যন্ত বাঁচাতে পারেন।</p>
          </div>
        </div>
      </div>
    </section>
  );
}

import { motion } from 'motion/react';
import { signInWithGoogle } from '../firebase';
import { Wallet, TrendingUp, ShieldCheck, Sparkles } from 'lucide-react';

export default function Landing() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="mb-8 p-4 bg-emerald-100 rounded-2xl"
      >
        <Wallet className="w-16 h-16 text-emerald-600" />
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-4xl font-bold text-gray-900 mb-4 tracking-tight"
      >
        Money Master
      </motion.h1>
      
      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="text-lg text-gray-600 mb-12 max-w-md"
      >
        Your personal finance decision engine. Get real-time advice tailored for the Bangladesh market.
      </motion.p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-4xl w-full">
        <FeatureCard 
          icon={<TrendingUp className="w-6 h-6 text-emerald-600" />}
          title="Track Smart"
          desc="Log income & expenses with zero friction."
        />
        <FeatureCard 
          icon={<ShieldCheck className="w-6 h-6 text-emerald-600" />}
          title="Secure"
          desc="Your data is protected and private."
        />
        <FeatureCard 
          icon={<Sparkles className="w-6 h-6 text-emerald-600" />}
          title="AI Advice"
          desc="Decide if you should buy that extra treat today."
        />
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={signInWithGoogle}
        className="bg-emerald-600 text-white px-8 py-4 rounded-xl font-semibold shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-colors flex items-center gap-3"
      >
        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/controller/google.svg" alt="Google" className="w-5 h-5 bg-white rounded-full p-0.5" />
        Get Started with Google
      </motion.button>

      <p className="mt-8 text-sm text-gray-400">
        Trusted by salary holders across Bangladesh.
      </p>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center"
    >
      <div className="mb-4">{icon}</div>
      <h3 className="font-bold text-gray-900 mb-1">{title}</h3>
      <p className="text-sm text-gray-500">{desc}</p>
    </motion.div>
  );
}

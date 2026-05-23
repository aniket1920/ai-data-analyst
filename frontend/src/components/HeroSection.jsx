import { motion } from "framer-motion";

function HeroSection({ setStarted }) {

  return (

    <div className="h-screen flex flex-col items-center justify-center text-center px-6">

      <motion.h1
        initial={{ opacity: 0, y: -40 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-6xl font-bold text-cyan-400 mb-8"
      >
        Data Insight AI
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="max-w-3xl text-xl text-gray-300 leading-relaxed"
      >
        Upload CSV or Excel datasets and instantly generate
        AI-powered insights, dashboards, anomalies, trends,
        and business intelligence using modern AI models.
      </motion.p>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setStarted(true)}
        className="mt-10 px-10 py-4 rounded-2xl bg-cyan-500 hover:bg-cyan-400 transition-all text-lg font-semibold"
      >
        Get Started
      </motion.button>

    </div>
  );
}

export default HeroSection;
function InsightSection({ insights }) {

  return (

    <div className="mt-12 bg-white/5 rounded-3xl p-8">

      <h2 className="text-3xl font-bold text-cyan-400 mb-6">
        AI Insights
      </h2>

      <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">
        {insights}
      </div>

    </div>
  );
}

export default InsightSection;
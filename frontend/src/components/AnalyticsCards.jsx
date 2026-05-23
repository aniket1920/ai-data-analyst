function AnalyticsCards({ data }) {

  if (!data?.metadata) return null;

  const metadata = data.metadata;

  const missingValues = Object.values(
    metadata.missing_values || {}
  ).reduce((a, b) => a + b, 0);

  const numericColumns = Object.values(
    metadata.data_types || {}
  ).filter(type =>
    type.includes("int") ||
    type.includes("float")
  ).length;

  const categoricalColumns =
    metadata.columns - numericColumns;

  const cards = [
    {
      title: "Rows",
      value: metadata.rows
    },
    {
      title: "Columns",
      value: metadata.columns
    },
    {
      title: "Missing Values",
      value: missingValues
    },
    {
      title: "Numeric Columns",
      value: numericColumns
    },
    {
      title: "Categorical Columns",
      value: categoricalColumns
    }
  ];

  return (
    <div className="mt-10">

      <h2 className="text-3xl font-bold text-cyan-400 mb-6">
        Dataset Analytics
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-6">

        {cards.map((card, index) => (

          <div
            key={index}
            className="
              bg-[#111827]
              border
              border-cyan-500/20
              rounded-3xl
              p-6
              shadow-lg
              hover:scale-105
              transition-all
            "
          >

            <h3 className="text-gray-400 text-sm mb-2">
              {card.title}
            </h3>

            <p className="text-3xl font-bold text-cyan-400">
              {card.value}
            </p>

          </div>

        ))}

      </div>

    </div>
  );
}

export default AnalyticsCards;
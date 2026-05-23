import { saveAs } from "file-saver";

function InsightCards({ data }) {

  if (
    !data ||
    !data.metadata ||
    !data.metadata.sample_rows
  ) {
    return null;
  }

  const metadata = data.metadata;

  const rows = metadata.sample_rows;

  const dataTypes = metadata.data_types || {};

  const numericColumns = [];
  const categoricalColumns = [];

  Object.entries(dataTypes).forEach(([key, type]) => {

    if (
      type.includes("int") ||
      type.includes("float")
    ) {
      numericColumns.push(key);
    } else {
      categoricalColumns.push(key);
    }

  });

  // HIGHEST VALUE DETECTION
  let highestInsight = null;

  if (
    rows.length > 0 &&
    numericColumns.length > 0 &&
    categoricalColumns.length > 0
  ) {

    const numCol = numericColumns[0];
    const catCol = categoricalColumns[0];

    const highest = [...rows].sort(
      (a, b) =>
        Number(b[numCol]) - Number(a[numCol])
    )[0];

    highestInsight =
      `${highest[catCol]} has highest ${numCol}: ${highest[numCol]}`;
  }

  const insights = [

    highestInsight,

    `Dataset contains ${metadata.rows} rows and ${metadata.columns} columns.`,

    `${numericColumns.length} numeric columns detected.`,

    `${categoricalColumns.length} categorical columns detected.`,

    metadata.rows > 1000
      ? "Large dataset detected."
      : "Small dataset detected.",

    Object.values(
      metadata.missing_values || {}
    ).reduce((a, b) => a + b, 0) === 0
      ? "Dataset quality looks excellent."
      : "Dataset contains missing values."

  ].filter(Boolean);

  const downloadInsights = () => {

    const text = insights.join("\n\n");

    const blob = new Blob(
        [text],
        { type: "text/plain;charset=utf-8" }
        );

        saveAs(blob, "ai_insights.txt");

    };

  return (

    <div className="mt-16">

      <div className="flex items-center justify-between mb-8">

  <h2 className="text-4xl font-bold text-cyan-400">
    AI Insights
  </h2>

  <button
    onClick={downloadInsights}
    className="
      px-5
      py-3
      bg-cyan-500
      hover:bg-cyan-400
      rounded-xl
      font-semibold
      transition-all
    "
  >
    Download Insights
  </button>

</div>

      <div className="grid md:grid-cols-2 gap-6">

        {insights.map((insight, index) => (

          <div
            key={index}
            className="
              bg-[#111827]
              border
              border-cyan-500/20
              rounded-3xl
              p-6
              hover:scale-[1.02]
              transition-all
            "
          >

            <div className="flex items-start gap-4">

              <div
                className="
                  w-3
                  h-3
                  mt-2
                  rounded-full
                  bg-cyan-400
                "
              />

              <p className="text-gray-300 leading-relaxed">
                {insight}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default InsightCards;
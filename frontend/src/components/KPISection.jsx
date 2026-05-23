function KPISection({ data }) {

  if (
    !data ||
    !data.metadata ||
    !data.metadata.sample_rows
  ) {
    return null;
  }

  const rows = data.metadata.sample_rows;

  const sample = rows[0];

  const numericColumns = [];

  Object.keys(sample).forEach((key) => {

    const value = sample[key];

    if (
      typeof value === "number" ||
      !isNaN(Number(value))
    ) {
      numericColumns.push(key);
    }
  });

  const kpis = numericColumns.slice(0, 4).map((col) => {

    const values = rows
      .map((row) => Number(row[col]))
      .filter((v) => !isNaN(v));

    const total =
      values.reduce((a, b) => a + b, 0);

    const avg =
      total / values.length;

    const max =
      Math.max(...values);

    return {
      column: col,
      total: total.toFixed(2),
      avg: avg.toFixed(2),
      max: max.toFixed(2)
    };
  });

  return (

    <div className="mt-12">

      <h2 className="
        text-4xl
        font-bold
        text-cyan-400
        mb-8
      ">
        Smart KPIs
      </h2>

      <div className="
        grid
        md:grid-cols-2
        lg:grid-cols-4
        gap-6
      ">

        {kpis.map((kpi, index) => (

          <div
            key={index}
            className="
              bg-[#111827]
              border
              border-cyan-500/20
              rounded-3xl
              p-6
            "
          >

            <h3 className="
              text-lg
              text-gray-300
              mb-4
            ">
              {kpi.column}
            </h3>

            <div className="space-y-3">

              <div>
                <p className="text-sm text-gray-400">
                  Total
                </p>

                <p className="
                  text-2xl
                  font-bold
                  text-cyan-400
                ">
                  {kpi.total}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-400">
                  Average
                </p>

                <p className="
                  text-xl
                  text-white
                ">
                  {kpi.avg}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-400">
                  Maximum
                </p>

                <p className="
                  text-xl
                  text-green-400
                ">
                  {kpi.max}
                </p>
              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default KPISection;
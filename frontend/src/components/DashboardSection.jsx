import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
  ScatterChart,
  Scatter,
  AreaChart,
  Area,
  Legend
} from "recharts";

const COLORS = [
  "#00E5FF",
  "#7C4DFF",
  "#00C853",
  "#FFD600",
  "#FF5252",
  "#FF6D00"
];

function DashboardSection({ dashboard, data }) {

  if (
    !dashboard ||
    !dashboard.charts ||
    !data ||
    !data.metadata ||
    !data.metadata.sample_rows
  ) {
    return null;
  }

  const previewData =
    data.metadata.sample_rows;

  if (previewData.length === 0) {
    return null;
  }

  return (

    <div className="mt-16">

      <h2 className="
        text-4xl
        font-bold
        text-cyan-400
        mb-10
      ">
        AI Generated Dashboard
      </h2>

      <div className="
        grid
        lg:grid-cols-2
        gap-8
      ">

        {dashboard.charts.map(
          (chart, index) => {

            // ======================
            // BAR CHART
            // ======================

            if (
              chart.chart_type === "bar"
            ) {

              return (

                <div
                  key={index}
                  className="
                    bg-[#111827]
                    p-6
                    rounded-3xl
                    border
                    border-cyan-500/20
                    shadow-xl
                  "
                >

                  <h3 className="
                    text-2xl
                    text-white
                    mb-6
                  ">
                    {chart.title}
                  </h3>

                  <div className="w-full h-[350px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <BarChart data={previewData}>

                        <CartesianGrid
                          strokeDasharray="3 3"
                        />

                        <XAxis
                          dataKey={chart.x}
                        />

                        <YAxis />

                        <Tooltip />

                        <Legend />

                        <Bar
                          dataKey={chart.y}
                          fill="#00E5FF"
                          radius={[6, 6, 0, 0]}
                        />

                      </BarChart>

                    </ResponsiveContainer>

                  </div>

                </div>
              );
            }

            // ======================
            // PIE CHART
            // ======================

            if (
              chart.chart_type === "pie"
            ) {

              return (

                <div
                  key={index}
                  className="
                    bg-[#111827]
                    p-6
                    rounded-3xl
                    border
                    border-cyan-500/20
                    shadow-xl
                  "
                >

                  <h3 className="
                    text-2xl
                    text-white
                    mb-6
                  ">
                    {chart.title}
                  </h3>

                  <div className="w-full h-[350px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <PieChart>

                        <Pie
                          data={previewData}
                          dataKey={chart.y}
                          nameKey={chart.x}
                          outerRadius={120}
                          label
                        >

                          {previewData.map(
                            (_, i) => (

                              <Cell
                                key={i}
                                fill={
                                  COLORS[
                                    i %
                                    COLORS.length
                                  ]
                                }
                              />

                            )
                          )}

                        </Pie>

                        <Tooltip />

                      </PieChart>

                    </ResponsiveContainer>

                  </div>

                </div>
              );
            }

            // ======================
            // HISTOGRAM
            // ======================

            if (
              chart.chart_type === "histogram"
            ) {

              const histogramData =
                previewData
                  .map((row, i) => ({
                    name: i + 1,
                    value:
                      Number(
                        row[chart.x]
                      ) || 0
                  }))
                  .filter(
                    item =>
                      !isNaN(item.value)
                  );

              return (

                <div
                  key={index}
                  className="
                    bg-[#111827]
                    p-6
                    rounded-3xl
                    border
                    border-cyan-500/20
                    shadow-xl
                  "
                >

                  <h3 className="
                    text-2xl
                    text-white
                    mb-6
                  ">
                    {chart.title}
                  </h3>

                  <div className="w-full h-[350px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <BarChart
                        data={histogramData}
                      >

                        <CartesianGrid
                          strokeDasharray="3 3"
                        />

                        <XAxis
                          dataKey="name"
                        />

                        <YAxis />

                        <Tooltip />

                        <Bar
                          dataKey="value"
                          fill="#FF6D00"
                        />

                      </BarChart>

                    </ResponsiveContainer>

                  </div>

                </div>
              );
            }

            // ======================
            // LINE CHART
            // ======================

            if (
              chart.chart_type === "line"
            ) {

              return (

                <div
                  key={index}
                  className="
                    bg-[#111827]
                    p-6
                    rounded-3xl
                    border
                    border-cyan-500/20
                    shadow-xl
                  "
                >

                  <h3 className="
                    text-2xl
                    text-white
                    mb-6
                  ">
                    {chart.title}
                  </h3>

                  <div className="w-full h-[350px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <LineChart
                        data={previewData}
                      >

                        <CartesianGrid
                          strokeDasharray="3 3"
                        />

                        <XAxis
                          dataKey={chart.x}
                        />

                        <YAxis />

                        <Tooltip />

                        <Legend />

                        <Line
                          type="monotone"
                          dataKey={chart.y}
                          stroke="#7C4DFF"
                          strokeWidth={3}
                        />

                      </LineChart>

                    </ResponsiveContainer>

                  </div>

                </div>
              );
            }

            // ======================
            // SCATTER CHART
            // ======================

            if (
              chart.chart_type === "scatter"
            ) {

              return (

                <div
                  key={index}
                  className="
                    bg-[#111827]
                    p-6
                    rounded-3xl
                    border
                    border-cyan-500/20
                    shadow-xl
                  "
                >

                  <h3 className="
                    text-2xl
                    text-white
                    mb-6
                  ">
                    {chart.title}
                  </h3>

                  <div className="w-full h-[350px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <ScatterChart>

                        <CartesianGrid />

                        <XAxis
                          dataKey={chart.x}
                          name={chart.x}
                        />

                        <YAxis
                          dataKey={chart.y}
                          name={chart.y}
                        />

                        <Tooltip />

                        <Scatter
                          data={previewData}
                          fill="#00C853"
                        />

                      </ScatterChart>

                    </ResponsiveContainer>

                  </div>

                </div>
              );
            }

            // ======================
            // AREA CHART
            // ======================

            if (
              chart.chart_type === "area"
            ) {

              return (

                <div
                  key={index}
                  className="
                    bg-[#111827]
                    p-6
                    rounded-3xl
                    border
                    border-cyan-500/20
                    shadow-xl
                  "
                >

                  <h3 className="
                    text-2xl
                    text-white
                    mb-6
                  ">
                    {chart.title}
                  </h3>

                  <div className="w-full h-[350px]">

                    <ResponsiveContainer
                      width="100%"
                      height="100%"
                    >

                      <AreaChart
                        data={previewData}
                      >

                        <CartesianGrid
                          strokeDasharray="3 3"
                        />

                        <XAxis
                          dataKey={chart.x}
                        />

                        <YAxis />

                        <Tooltip />

                        <Area
                          type="monotone"
                          dataKey={chart.y}
                          stroke="#FFD600"
                          fill="#FFD600"
                        />

                      </AreaChart>

                    </ResponsiveContainer>

                  </div>

                </div>
              );
            }

            return null;
          }
        )}

      </div>

    </div>
  );
}

export default DashboardSection;
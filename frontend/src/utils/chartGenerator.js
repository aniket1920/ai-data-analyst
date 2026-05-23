export function generateCharts(data) {

  if (!data?.metadata) return [];

  const metadata = data.metadata;

  const sampleRows =
    metadata.sample_rows || [];

  const dataTypes =
    metadata.data_types || {};

  const columns =
    metadata.column_names || [];

  const charts = [];

  if (sampleRows.length === 0) {
    return [];
  }

  const numericColumns = [];
  const categoricalColumns = [];
  const dateColumns = [];

  // DETECT COLUMN TYPES
  columns.forEach((column) => {

    const type =
      String(dataTypes[column]).toLowerCase();

    const sampleValue =
      sampleRows[0][column];

    // NUMERIC
    if (
      type.includes("int") ||
      type.includes("float") ||
      typeof sampleValue === "number" ||
      !isNaN(Number(sampleValue))
    ) {

      numericColumns.push(column);
    }

    // DATE
    else if (
      typeof sampleValue === "string" &&
      !isNaN(Date.parse(sampleValue))
    ) {

      dateColumns.push(column);
    }

    // CATEGORICAL
    else {

      categoricalColumns.push(column);
    }

  });

  // =========================
  // BAR CHARTS
  // =========================

  if (
    categoricalColumns.length > 0 &&
    numericColumns.length > 0
  ) {

    charts.push({
      chart_type: 'bar',
      title:
        `${numericColumns[0]} by ${categoricalColumns[0]}`,
      x: categoricalColumns[0],
      y: numericColumns[0]
    });
  }

  // =========================
  // PIE CHART
  // =========================

  if (
    categoricalColumns.length > 0 &&
    numericColumns.length > 0
  ) {

    const uniqueCategories = [
      ...new Set(
        sampleRows.map(
          row => row[categoricalColumns[0]]
        )
      )
    ];

    // ONLY CREATE PIE FOR SMALL CATEGORY SETS
    if (uniqueCategories.length <= 8) {

      charts.push({
        chart_type: 'pie',
        title:
          `${categoricalColumns[0]} Distribution`,
        x: categoricalColumns[0],
        y: numericColumns[0]
      });

    }
  }

  // =========================
  // HISTOGRAMS
  // =========================

  numericColumns
    .slice(0, 2)
    .forEach((column) => {

      charts.push({
        chart_type: 'histogram',
        title:
          `${column} Distribution`,
        x: column
      });

    });

  // =========================
  // SCATTER PLOT
  // =========================

  if (numericColumns.length >= 2) {

    charts.push({
      chart_type: 'scatter',
      title:
        `${numericColumns[0]} vs ${numericColumns[1]}`,
      x: numericColumns[0],
      y: numericColumns[1]
    });
  }

  // =========================
  // LINE CHART
  // =========================

  if (
    dateColumns.length > 0 &&
    numericColumns.length > 0
  ) {

    charts.push({
      chart_type: 'line',
      title:
        `${numericColumns[0]} Trend Over Time`,
      x: dateColumns[0],
      y: numericColumns[0]
    });
  }

  // =========================
  // AREA CHART
  // =========================

  if (numericColumns.length >= 2) {

    charts.push({
      chart_type: 'area',
      title:
        `${numericColumns[0]} & ${numericColumns[1]} Analysis`,
      x: numericColumns[0],
      y: numericColumns[1]
    });
  }

  // =========================
  // REMOVE DUPLICATES
  // =========================

  const uniqueCharts =
    charts.filter(
      (chart, index, self) =>
        index ===
        self.findIndex(
          c =>
            c.chart_type === chart.chart_type &&
            c.title === chart.title
        )
    );

  return uniqueCharts;
}
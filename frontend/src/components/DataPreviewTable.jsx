function DataPreviewTable({ data }) {

  if (!data?.metadata?.sample_rows) return null;

  const rows = data.metadata.sample_rows;

  const columns = Object.keys(rows[0] || {});

  return (

    <div className="mt-12">

      <h2 className="text-3xl font-bold text-cyan-400 mb-6">
        Dataset Preview
      </h2>

      <div
        className="
          overflow-x-auto
          rounded-3xl
          border
          border-cyan-500/20
          bg-[#111827]
          p-4
        "
      >

        <table className="w-full text-left">

          <thead>

            <tr className="border-b border-cyan-500/20">

              {columns.map((column, index) => (

                <th
                  key={index}
                  className="
                    p-4
                    text-cyan-400
                    font-semibold
                  "
                >
                  {column}
                </th>

              ))}

            </tr>

          </thead>

          <tbody>

            {rows.map((row, rowIndex) => (

              <tr
                key={rowIndex}
                className="
                  border-b
                  border-white/5
                  hover:bg-white/5
                "
              >

                {columns.map((column, colIndex) => (

                  <td
                    key={colIndex}
                    className="p-4 text-gray-300"
                  >
                    {String(row[column])}
                  </td>

                ))}

              </tr>

            ))}

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default DataPreviewTable;
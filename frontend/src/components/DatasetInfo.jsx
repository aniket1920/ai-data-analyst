function DatasetInfo({ data }) {

  return (

    <div className="mt-12 grid md:grid-cols-3 gap-6">

      <div className="bg-white/5 p-6 rounded-2xl">
        <h3 className="text-gray-400">
          Rows
        </h3>

        <p className="text-3xl font-bold text-cyan-400 mt-2">
          {data.metadata.rows}
        </p>
      </div>

      <div className="bg-white/5 p-6 rounded-2xl">
        <h3 className="text-gray-400">
          Columns
        </h3>

        <p className="text-3xl font-bold text-cyan-400 mt-2">
          {data.metadata.columns}
        </p>
      </div>

      <div className="bg-white/5 p-6 rounded-2xl">
        <h3 className="text-gray-400">
          File
        </h3>

        <p className="text-lg text-cyan-400 mt-2">
          {data.filename}
        </p>
      </div>

    </div>
  );
}

export default DatasetInfo;
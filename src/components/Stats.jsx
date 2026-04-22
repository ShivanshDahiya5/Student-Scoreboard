function Stats({ total, passed, failed }) {
  return (
    <div className="flex justify-between mb-4 text-center">

      <div className="flex-1 bg-blue-100 p-3 rounded-lg mx-1">
        <h2 className="text-lg font-bold text-blue-700">{total}</h2>
        <p>Total Students</p>
      </div>

      <div className="flex-1 bg-green-100 p-3 rounded-lg mx-1">
        <h2 className="text-lg font-bold text-green-700">{passed}</h2>
        <p>Passed</p>
      </div>

      <div className="flex-1 bg-red-100 p-3 rounded-lg mx-1">
        <h2 className="text-lg font-bold text-red-700">{failed}</h2>
        <p>Failed</p>
      </div>

    </div>
  );
}

export default Stats;
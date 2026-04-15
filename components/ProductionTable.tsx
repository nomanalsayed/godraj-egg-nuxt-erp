interface ProductionTableProps {
  metrics: {
    dailyYield: number;
    weeklyAverage: number;
    feedEfficiency: number;
    mortalityRate: number;
  };
  tableData: Array<{
    house: string;
    eggs: number;
    size: string;
    defects: number;
  }>;
  columns: string[];
}

export default function ProductionTable({ 
  metrics,
  tableData,
  columns 
}: ProductionTableProps) {
  return (
    <div className="space-y-6">
      {/* Metrics Cards */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {Object.entries(metrics).map(([key, value]) => (
          <div key={key} className="egg-primary p-4 rounded-lg">
            <h3 className="text-sm font-semibold uppercase">{key}</h3>
            <p className="text-2xl mt-2">{value.toLocaleString()}</p>
          </div>
        ))}
      </div>

      {/* Data Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="egg-secondary">
              {columns.map((col) => (
                <th key={col} className="p-3 text-left">{col}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {tableData.map((row, index) => (
              <tr key={index} className="border-b border-stroke">
                {columns.map((col) => (
                  <td key={col} className="p-3">{row[col.toLowerCase() as keyof typeof row]}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

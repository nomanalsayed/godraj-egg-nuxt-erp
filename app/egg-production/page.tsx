'use client'
import { useState } from 'react'
import ProductionTable from '@/components/ProductionTable'

export default function EggProduction() {
  const [eggMetrics] = useState({
    dailyYield: 24500,
    weeklyAverage: 23140,
    feedEfficiency: 2.1,
    mortalityRate: 0.8
  })

  const productionData = [
    { house: 'A-1', eggs: 8500, size: 'Large', defects: 12 },
    { house: 'B-2', eggs: 9200, size: 'Extra Large', defects: 8 },
    { house: 'C-3', eggs: 7800, size: 'Medium', defects: 15 }
  ]

  return (
    <div className="rounded-sm border border-stroke bg-white p-4 shadow-default dark:border-strokedark dark:bg-boxdark md:p-6 xl:p-9">
      <h2 className="text-2xl font-bold text-primary mb-6">
        🐔 Poultry House Production
      </h2>
      <ProductionTable 
        metrics={eggMetrics}
        tableData={productionData}
        columns={['House', 'Eggs', 'Size', 'Defects']}
      />
    </div>
  )
}

import React from 'react'
import { PieChart, Pie, Cell, Tooltip, Legend } from 'recharts'

export default function DonutWidget({ data }){
  const safe = Array.isArray(data) && data.length ? data : []
  const total = safe.reduce((s, d) => s + (d.value||0), 0)
  return (
    <div style={{height:220, display:'flex', alignItems:'center'}}>
      <PieChart width={360} height={220}>
        <Pie data={safe} dataKey="value" nameKey="name" cx="35%" cy="50%" innerRadius={60} outerRadius={90} labelLine={false}>
          {safe.map((entry, idx) => <Cell key={idx} fill={entry.color || '#ccc'} />)}
        </Pie>
        <Tooltip />
        <Legend verticalAlign="middle" align="right" layout="vertical" />
        <text x="26%" y="50%" textAnchor="middle" dominantBaseline="middle" fontSize="20" fontWeight="700">{total}</text>
        <text x="26%" y="66%" textAnchor="middle" dominantBaseline="middle" fontSize="12">Total</text>
      </PieChart>
    </div>
  )
}

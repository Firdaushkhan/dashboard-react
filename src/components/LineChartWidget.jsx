import React from 'react'
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts'

export default function LineChartWidget({ data }){
  const safe = Array.isArray(data) && data.length ? data : [
    { name: 'Jan', value: 30 }, { name: 'Feb', value: 45 }, { name: 'Mar', value: 40 },
    { name: 'Apr', value: 60 }, { name: 'May', value: 55 }, { name: 'Jun', value: 70 }
  ]
  return (
    <div style={{height:200}}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={safe}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="value" stroke="#2563eb" strokeWidth={2} dot={{r:2}} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  )
}

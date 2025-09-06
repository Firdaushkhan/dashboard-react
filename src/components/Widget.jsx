import React from 'react'
import { useDispatch } from 'react-redux'
import { removeWidget } from '../store/dashboardSlice'
import LineChartWidget from './LineChartWidget'
import DonutWidget from './DonutWidget'

export default function Widget({ widget, categoryId }){
  const dispatch = useDispatch()
  return (
    <div className="widget-card" role="article" aria-label={widget.title}>
      <button className="widget-remove" title="Remove" onClick={() => dispatch(removeWidget({ categoryId, widgetId: widget.id }))}>✕</button>
      <h3 className="widget-title">{widget.title}</h3>

      {widget.type === 'line' && <div className="chart-wrapper"><LineChartWidget data={widget.data} /></div>}
      {widget.type === 'donut' && <div className="chart-wrapper"><DonutWidget data={widget.data} /></div>}
      {(!widget.type || widget.type === 'text') && <div className="widget-text">{widget.text}</div>}
    </div>
  )
}

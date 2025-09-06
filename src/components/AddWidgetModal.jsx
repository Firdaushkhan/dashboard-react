import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addWidget } from '../store/dashboardSlice'

export default function AddWidgetModal({ categoryId, onClose }){
  const [title, setTitle] = useState('')
  const [type, setType] = useState('text')
  const [text, setText] = useState('')
  const dispatch = useDispatch()

  function handleAdd(){
    if(!title.trim()) { alert('Enter widget name'); return }
    const id = 'w_' + Math.random().toString(36).slice(2,9)
    const widget = { id, title: title.trim(), type }
    if(type === 'text') widget.text = text
    if(type === 'line') {
      widget.data = [
        { name: 'Jan', value: Math.floor(Math.random()*60)+20 },
        { name: 'Feb', value: Math.floor(Math.random()*60)+20 },
        { name: 'Mar', value: Math.floor(Math.random()*60)+20 },
        { name: 'Apr', value: Math.floor(Math.random()*60)+20 },
        { name: 'May', value: Math.floor(Math.random()*60)+20 },
        { name: 'Jun', value: Math.floor(Math.random()*60)+20 }
      ]
    }
    if(type === 'donut') {
      widget.data = [
        { name: 'Failed', value: Math.floor(Math.random()*2000)+200, color:'#ef4444' },
        { name: 'Warning', value: Math.floor(Math.random()*800)+50, color:'#facc15' },
        { name: 'Not available', value: Math.floor(Math.random()*100)+1, color:'#9ca3af' },
        { name: 'Passed', value: Math.floor(Math.random()*8000)+1000, color:'#22c55e' }
      ]
    }

    dispatch(addWidget({ categoryId, widget }))
    onClose()
  }

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <h3>Add Widget</h3>
        <div style={{marginTop:8}}>
          <label>Widget Name</label>
          <input className="input" value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Cloud Risk"/>
        </div>

        <div style={{marginTop:8}}>
          <label>Type</label>
          <select className="input" value={type} onChange={e=>setType(e.target.value)}>
            <option value="text">Text</option>
            <option value="line">Line Chart</option>
            <option value="donut">Donut Chart</option>
          </select>
        </div>

        {type==='text' && <div style={{marginTop:8}}>
          <label>Text</label>
          <textarea className="input" value={text} onChange={e=>setText(e.target.value)} rows={4}/>
        </div>}

        <div style={{display:'flex',justifyContent:'flex-end',gap:8,marginTop:12}}>
          <button className="btn ghost" onClick={onClose}>Cancel</button>
          <button className="btn primary" onClick={handleAdd}>Add</button>
        </div>
      </div>
    </div>
  )
}

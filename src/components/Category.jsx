import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Widget from './Widget'
import AddWidgetModal from './AddWidgetModal'

export default function Category({ categoryId, searchQuery }){
  const cat = useSelector(s => s.dashboard.categories.find(c => c.id === categoryId))
  const [showLocalAdd, setShowLocalAdd] = useState(false)
  if (!cat) return null
  const q = (searchQuery || '').toLowerCase()
  const filtered = cat.widgets.filter(w => (w.title + ' ' + (w.text || '')).toLowerCase().includes(q))
  return (
    <div>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:12}}>
        <div>
          <strong style={{fontSize:18}}>{cat.name}</strong>
          <div style={{fontSize:13,color:'#6b7280'}}>{cat.widgets.length} widgets</div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="add-btn" onClick={() => setShowLocalAdd(true)}>+ Add Widget</button>
        </div>
      </div>

      <div className="widgets-grid">
        {filtered.map(w => <Widget key={w.id} widget={w} categoryId={cat.id} />)}
      </div>

      {showLocalAdd && <AddWidgetModal categoryId={cat.id} onClose={() => setShowLocalAdd(false)} />}
    </div>
  )
}

import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import Category from './components/Category'
import SearchBar from './components/SearchBar'
import AddWidgetModal from './components/AddWidgetModal'

export default function App(){
  const categories = useSelector(s => s.dashboard.categories)
  const [selected, setSelected] = useState(categories[0]?.id ?? null)
  const [query, setQuery] = useState('')
  const [showAdd, setShowAdd] = useState(false)

  return (
    <div className="app-root">
      <aside className="sidebar">
        <div className="brand">CSPM Dashboard</div>
        <div className="categories-list">
          {categories.map(c => (
            <button key={c.id} className={`cat-btn ${selected===c.id ? 'active' : ''}`} onClick={() => setSelected(c.id)}>
              {c.name}
            </button>
          ))}
        </div>
      </aside>

      <main className="main">
        <div className="main-header">
          <div style={{display:'flex',alignItems:'center',gap:12}}>
            <h2 className="category-title">{categories.find(c => c.id===selected)?.name ?? 'Select a category'}</h2>
            <div style={{color:'#6b7280'}}>{categories.find(c => c.id===selected)?.widgets.length ?? 0} widgets</div>
          </div>

          <div style={{display:'flex',alignItems:'center',gap:8}}>
            <SearchBar value={query} onChange={setQuery} />
            <button className="add-global" onClick={() => setShowAdd(true)}>+ Add Widget</button>
          </div>
        </div>

        <div className="category-area">
          {selected && <Category categoryId={selected} searchQuery={query} />}
        </div>

        <footer className="footer">Merged dashboard — text, line charts, donut charts. Vite + React + Redux</footer>

        {showAdd && <AddWidgetModal categoryId={selected} onClose={() => setShowAdd(false)} />}
      </main>
    </div>
  )
}

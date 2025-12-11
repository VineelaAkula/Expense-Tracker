import React, { useState } from 'react'
import { CATEGORIES } from '../data/categories'

export default function Transactions({ state, setState }){
  const [query, setQuery] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const combined = [...state.income.map(i=>({...i, type:'income'})), ...state.expenses.map(e=>({...e, type:'expense'}))]

  const filtered = combined.filter(t => {
    if (categoryFilter !== 'all' && t.category !== categoryFilter) return false
    if (query && !t.title.toLowerCase().includes(query.toLowerCase())) return false
    return true
  }).sort((a,b)=> new Date(b.date) - new Date(a.date))

  function removeFromState(item){
    if (item.type === 'income'){
      setState(prev=>({ ...prev, income: prev.income.filter(i=> !(i.title===item.title && i.amount===item.amount && i.date===item.date)) }))
    } else {
      setState(prev=>({ ...prev, expenses: prev.expenses.filter(i=> !(i.title===item.title && i.amount===item.amount && i.date===item.date)) }))
    }
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-4">
      <div className="flex items-center gap-3">
        <input placeholder="Search by title" value={query} onChange={e=>setQuery(e.target.value)} className="p-3 rounded-md flex-1 bg-gray-50 dark:bg-gray-900" />
        <select value={categoryFilter} onChange={e=>setCategoryFilter(e.target.value)} className="p-3 rounded-md bg-gray-50 dark:bg-gray-900">
          <option value="all">All</option>
          {CATEGORIES.map(c=> <option key={c.id} value={c.id}>{c.label}</option>)}
        </select>
      </div>

      <div className="card p-4">
        <ul className="space-y-3">
          {filtered.map((t,idx)=> (
            <li key={idx} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-md bg-gray-100 dark:bg-gray-900 flex items-center justify-center">{CATEGORIES.find(c=>c.id===t.category)?.icon || '🔖'}</div>
                <div>
                  <div className="font-medium">{t.title} <span className="text-xs text-gray-500">• {t.type}</span></div>
                  <div className="text-xs text-gray-500">{new Date(t.date).toLocaleString()} • {t.note || ''}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className={`font-semibold ${t.type==='income' ? 'text-green-600' : 'text-red-500'}`}>{t.type==='income' ? '+' : '-'} ₹{t.amount}</div>
                <button onClick={()=> removeFromState(t)} className="px-3 py-1 rounded-md border">Delete</button>
              </div>
            </li>
          ))}

          {filtered.length===0 && <li className="text-gray-500">No transactions found.</li>}
        </ul>
      </div>
    </div>
  )
}

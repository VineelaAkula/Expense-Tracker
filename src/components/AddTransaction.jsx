import React, { useState } from 'react'
import { CATEGORIES } from '../data/categories'

function defaultDate(){ return new Date().toISOString().slice(0,10) }

export default function AddTransaction({ state, setState }) {
  const [type, setType] = useState('expense')
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')
  const [category, setCategory] = useState(CATEGORIES[0].id)
  const [date, setDate] = useState(defaultDate())
  const [note, setNote] = useState('')

  function reset(){ setTitle(''); setAmount(''); setCategory(CATEGORIES[0].id); setDate(defaultDate()); setNote(''); setType('expense') }

  function handleSubmit(e){
    e.preventDefault()
    const entry = { title: title || (type==='expense' ? 'Expense' : 'Income'), amount: +amount || 0, category, date, note }
    if (type === 'expense') {
      setState(prev => ({ ...prev, expenses: [...prev.expenses, entry] }))
    } else {
      setState(prev => ({ ...prev, income: [...prev.income, entry] }))
    }
    reset()
  }

  function handleBudget(e){
    const b = +e.target.value || 0
    setState(prev => ({ ...prev, budget: b }))
  }

  return (
    <div className="max-w-3xl mx-auto p-6 card">
      <h2 className="text-xl font-semibold mb-4">Add Transaction</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="flex gap-3">
          <label className={`flex-1 p-3 rounded-md border ${type==='expense' ? 'border-red-200' : 'border-green-200'} bg-gray-50 dark:bg-gray-900`}>
            <input type="radio" name="type" value="expense" checked={type==='expense'} onChange={()=>setType('expense')} /> <span className="ml-2">Expense</span>
          </label>
          <label className={`flex-1 p-3 rounded-md border ${type==='income' ? 'border-green-200' : 'border-red-200'} bg-gray-50 dark:bg-gray-900`}>
            <input type="radio" name="type" value="income" checked={type==='income'} onChange={()=>setType('income')} /> <span className="ml-2">Income</span>
          </label>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="Title (e.g. Groceries)" className="p-3 rounded-md bg-gray-50 dark:bg-gray-900" />
          <input required value={amount} onChange={e=>setAmount(e.target.value)} type="number" placeholder="Amount" className="p-3 rounded-md bg-gray-50 dark:bg-gray-900" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <select value={category} onChange={e=>setCategory(e.target.value)} className="p-3 rounded-md bg-gray-50 dark:bg-gray-900">
            {CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.label}</option>)}
          </select>

          <input type="date" value={date} onChange={e=>setDate(e.target.value)} className="p-3 rounded-md bg-gray-50 dark:bg-gray-900" />

          <input placeholder="Note (optional)" value={note} onChange={e=>setNote(e.target.value)} className="p-3 rounded-md bg-gray-50 dark:bg-gray-900" />
        </div>

        <div className="flex gap-3 items-center">
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-md">Save</button>
          <button type="button" onClick={reset} className="px-4 py-2 border rounded-md">Reset</button>
        </div>

        <hr className="my-2" />

        <div>
          <label className="text-sm text-gray-600 dark:text-gray-300">Set Monthly Budget</label>
          <div className="mt-2 flex gap-2">
            <input type="number" defaultValue={state.budget||0} onBlur={handleBudget} className="p-3 rounded-md bg-gray-50 dark:bg-gray-900" />
            <div className="text-sm text-gray-500">(Enter number and click outside the box)</div>
          </div>
        </div>
      </form>
    </div>
  )
}

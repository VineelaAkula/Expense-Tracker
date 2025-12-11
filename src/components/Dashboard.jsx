import React, { useMemo } from 'react'
import { CATEGORIES } from '../data/categories'

function currency(n){ return '₹' + Number(n).toLocaleString() }

export default function Dashboard({ state }) {
  const { income = [], expenses = [], budget = 0 } = state

  const totalIncome = useMemo(() => income.reduce((s,i)=> s + (+i.amount || 0), 0), [income])
  const totalExpense = useMemo(() => expenses.reduce((s,i)=> s + (+i.amount || 0), 0), [expenses])
  const remaining = budget - totalExpense

  const categoryTotals = useMemo(() => {
    const map = {}
    CATEGORIES.forEach(c => map[c.id] = 0)
    expenses.forEach(e => {
      if (map[e.category] !== undefined) map[e.category] += (+e.amount || 0)
      else map.other += (+e.amount || 0)
    })
    return map
  }, [expenses])

  const highestCategory = useMemo(() => {
    const entries = Object.entries(categoryTotals)
    const max = entries.reduce((best, cur) => cur[1] > (best[1] || 0) ? cur : best, ['',0])
    return max[0]
  }, [categoryTotals])

  const monthly = useMemo(() => {
    const now = new Date()
    const res = Array.from({length:6}).map(()=>0)
    expenses.forEach(e => {
      const d = new Date(e.date)
      const diff = (now.getMonth() - d.getMonth()) + (12*(now.getFullYear()-d.getFullYear()))
      if (diff >=0 && diff <6) res[5-diff] += (+e.amount || 0)
    })
    return res
  }, [expenses])

  return (
    <div className="container-max grid grid-cols-1 lg:grid-cols-3 gap-6 px-0">
      <div className="lg:col-span-2 space-y-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-3">Budget</h3>
          <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-3 overflow-hidden">
            <div
              style={{ width: `${Math.min(100, (totalExpense / Math.max(1, budget)) * 100)}%` }}
              className={`h-3 ${totalExpense > budget ? 'bg-red-500' : 'bg-green-500'}`}
            />
          </div>
          <div className="flex justify-between mt-3 text-sm text-gray-600 dark:text-gray-300">
            <div>{currency(totalExpense)} spent</div>
            <div>{currency(Math.max(0, remaining))} remaining</div>
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Categories</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {CATEGORIES.map(cat => (
              <div key={cat.id} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-900 shadow-inner">
                <div className="flex items-center gap-3">
                  <div className="text-2xl">{cat.icon}</div>
                  <div>
                    <div className="text-sm font-medium">{cat.label}</div>
                    <div className="mt-1 text-sm text-gray-600 dark:text-gray-300">{currency(categoryTotals[cat.id] || 0)}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-4">Recent Transactions</h3>
          <ul className="space-y-3">
            {expenses.slice().reverse().slice(0,6).map((t,i)=> (
              <li key={i} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-md bg-gray-100 dark:bg-gray-900 flex items-center justify-center">{CATEGORIES.find(c=>c.id===t.category)?.icon || '🔖'}</div>
                  <div>
                    <div className="font-medium">{t.title}</div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">{new Date(t.date).toLocaleDateString()} • {t.note || ''}</div>
                  </div>
                </div>
                <div className="text-sm font-semibold">{currency(t.amount)}</div>
              </li>
            ))}
            {expenses.length === 0 && <li className="text-sm text-gray-500">No expenses yet — add your first expense.</li>}
          </ul>
        </div>
      </div>

      <aside className="space-y-6">
        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-2">Insights</h3>
          <div className="text-sm text-gray-600 dark:text-gray-300">Highest Spending Category</div>
          <div className="font-medium mb-3 mt-1">{(CATEGORIES.find(c=>c.id===highestCategory)?.label) || '—'}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Total Income</div>
          <div className="font-semibold text-xl mb-2">{currency(totalIncome)}</div>
          <div className="text-sm text-gray-600 dark:text-gray-300">Total Expenses</div>
          <div className="font-semibold text-xl">{currency(totalExpense)}</div>
        </div>

        <div className="card p-6">
          <h3 className="text-lg font-semibold mb-2">Monthly Summary</h3>
          <div className="text-4xl font-bold">{currency(totalIncome - totalExpense)}</div>
          <div className="mt-4 space-y-2">
            <div className="flex items-end gap-2 h-28">
              {monthly.map((v,idx)=> (
                <div key={idx} className="flex-1 flex items-end justify-center">
                  <div style={{ height: `${Math.min(100, (v / Math.max(1, Math.max(...monthly))) * 100)}%` }} className="w-7 rounded-md bg-blue-400" />
                </div>
              ))}
            </div>
            <div className="text-xs text-gray-500">Last 6 months</div>
          </div>
        </div>

        <div className="card p-4 text-sm">
          <div className="font-medium mb-1">Budget</div>
          <div className="text-sm text-gray-600">Set your monthly budget on the Add page.</div>
        </div>
      </aside>
    </div>
  )
}

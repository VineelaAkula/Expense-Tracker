import React, { useEffect, useState } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import Header from './components/Header'
import Dashboard from './components/Dashboard'
import AddTransaction from './components/AddTransaction'
import Transactions from './components/Transactions'
import { loadState, saveState } from './utils/localStorage'

const initial = {
  budget: 5000,
  income: [ { title: 'Salary', amount: 5000, category: 'other', date: new Date().toISOString().slice(0,10) } ],
  expenses: [
    { title: 'Groceries', amount: 1200, category: 'shopping', date: new Date().toISOString().slice(0,10), note: 'weekly' },
    { title: 'Lunch', amount: 200, category: 'food', date: new Date().toISOString().slice(0,10), note: 'canteen' },
  ]
}

export default function App(){
  const [state, setState] = useState(() => loadState() || initial)
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  const navigate = useNavigate()

  useEffect(() => {
    saveState(state)
  }, [state])

  useEffect(()=>{
    function onKey(e){ if(e.key === 'a') navigate('/add') }
    window.addEventListener('keydown', onKey)
    return ()=> window.removeEventListener('keydown', onKey)
  }, [navigate])

  return (
    <div className="min-h-screen">
      <Header dark={dark} setDark={setDark} />

      <main className="py-6">
        <Routes>
          <Route path="/" element={<Dashboard state={state} />} />
          <Route path="/add" element={<AddTransaction state={state} setState={setState} />} />
          <Route path="/transactions" element={<Transactions state={state} setState={setState} />} />
        </Routes>
      </main>

      <footer className="text-center py-6 text-sm text-gray-500">Built with React • Tailwind • LocalStorage</footer>
    </div>
  )
}

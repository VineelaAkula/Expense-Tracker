import React from 'react'
import { Link, useLocation } from 'react-router-dom'

export default function Header({ dark, setDark }) {
  const location = useLocation()
  return (
    <header className="py-6 px-6 md:px-10 bg-transparent">
      <div className="container-max flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg shadow">
            SET
          </div>
          <div>
            <h1 className="text-2xl font-semibold">Smart Expense Tracker</h1>
            <p className="text-xs text-gray-500 dark:text-gray-400">Personal finance dashboard</p>
          </div>
        </div>

        <nav className="flex items-center gap-4">
          <Link className={`px-3 py-2 rounded-md ${location.pathname==='/'? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`} to="/">Home</Link>
          <Link className={`px-3 py-2 rounded-md ${location.pathname==='/add'? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`} to="/add">Add</Link>
          <Link className={`px-3 py-2 rounded-md ${location.pathname==='/transactions'? 'bg-gray-100 dark:bg-gray-800' : 'hover:bg-gray-100 dark:hover:bg-gray-800'}`} to="/transactions">Transactions</Link>

          <button
            onClick={() => {
              setDark(!dark)
              document.documentElement.classList.toggle('dark', !dark)
            }}
            className="ml-3 inline-flex items-center gap-2 px-3 py-2 rounded-md bg-gray-100 dark:bg-gray-800"
          >
            {dark ? '🌙 Dark' : '☀️ Light'}
          </button>
        </nav>
      </div>
    </header>
  )
}

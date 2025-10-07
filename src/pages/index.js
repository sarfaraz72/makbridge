
import React from 'react'
import Link from 'next/link'
export default function Home(){
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-sky-50 p-8">
      <header className="max-w-5xl mx-auto flex items-center justify-between py-6">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-full bg-indigo-500 flex items-center justify-center text-white font-bold">MB</div>
          <div>
            <h1 className="text-xl font-semibold">MakBridge</h1>
            <p className="text-sm text-slate-600">Bridging education quality for every school</p>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <Link href="#features"><a className="text-sm">Features</a></Link>
          <Link href="/license"><a className="px-4 py-2 rounded-md border text-sm">Buy License</a></Link>
        </nav>
      </header>

      <main className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12">
        <section>
          <h2 className="text-3xl font-extrabold leading-tight">Affordable CBSE-quality lessons for local schools</h2>
          <p className="mt-4 text-slate-700">MakBridge helps small private and state-board schools teach CBSE-standard topics with simple lessons, printable worksheets, and an AI "Explain in simple terms" assistant — at a price every school can afford.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/license"><a className="bg-indigo-600 text-white px-5 py-3 rounded-md">Buy License — ₹1 (Demo)</a></Link>
            <a className="border px-5 py-3 rounded-md" href="#features">See Features</a>
          </div>
        </section>

        <section className="bg-white rounded-2xl p-6 shadow-md">
          <h3 className="text-lg font-semibold">Try a demo explanation</h3>
          <DemoExplain />
        </section>
      </main>

      <section id="features" className="max-w-5xl mx-auto py-12">
        <h3 className="text-2xl font-semibold">Key Features</h3>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <h4 className="font-medium">AI Simplify</h4>
            <p className="text-sm text-slate-600 mt-2">Explain complex topics in simple language with one click.</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <h4 className="font-medium">Printable Worksheets</h4>
            <p className="text-sm text-slate-600 mt-2">Download PDFs for classrooms that are offline.</p>
          </div>
          <div className="p-4 bg-white rounded-lg shadow-sm">
            <h4 className="font-medium">Teacher Dashboard</h4>
            <p className="text-sm text-slate-600 mt-2">Track progress and assign lessons easily.</p>
          </div>
        </div>
      </section>

      <footer className="max-w-5xl mx-auto py-8 text-sm text-slate-500">© {new Date().getFullYear()} MakBridge</footer>
    </div>
  )
}

function DemoExplain(){
  const [loading,setLoading]=React.useState(false)
  const [result,setResult]=React.useState('')
  async function run(){
    setLoading(true)
    const res = await fetch('/api/explain', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ prompt: 'What is photosynthesis?' }) })
    const j = await res.json()
    setResult(j.text || 'No response')
    setLoading(false)
  }
  return (
    <div>
      <button onClick={run} className="mt-4 w-full px-4 py-2 rounded-md border">{loading? 'Thinking...' : 'Explain in simple terms'}</button>
      <div className="mt-3 text-sm text-slate-700">{result}</div>
    </div>
  )
}

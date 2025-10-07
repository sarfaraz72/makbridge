
import React from 'react'

export default function LicensePage(){
  async function startCheckout(){
    const res = await fetch('/api/create_order', { method:'POST' })
    const j = await res.json()
    const { orderId, amount, razorpayKey } = j
    const options = {
      key: razorpayKey,
      amount: amount,
      currency: 'INR',
      name: 'MakBridge Demo License',
      description: '₹1 demo license',
      order_id: orderId,
      handler: function (response){
        fetch('/api/verify_payment', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(response) })
          .then(()=> alert('Payment processed (demo)'))
      }
    }
    const rzp = new window.Razorpay(options)
    rzp.open()
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-8">
      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="text-lg font-medium">Buy Demo License — ₹1</h3>
        <p className="mt-2 text-sm text-slate-600">Test Razorpay flow in sandbox mode. No real charges.</p>
        <button onClick={startCheckout} className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded">Pay ₹1 (Demo)</button>
      </div>
    </div>
  )
}

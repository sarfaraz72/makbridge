
import fetch from 'node-fetch'
export default async function handler(req,res){
  if (req.method !== 'POST') return res.status(405).end()
  const amount = 100 // paise (₹1)
  // NOTE: implement real Razorpay order creation here using RAZORPAY_KEY_ID & SECRET
  // For demo we return a mock order
  res.status(200).json({ orderId: 'order_mock_123', amount, razorpayKey: process.env.RAZORPAY_KEY_ID || 'rzp_test_mock' })
}

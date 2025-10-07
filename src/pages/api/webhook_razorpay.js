
import crypto from 'crypto'
export default async function handler(req,res){
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || ''
  const body = JSON.stringify(req.body)
  const signature = req.headers['x-razorpay-signature']
  const expected = crypto.createHmac('sha256', webhookSecret).update(body).digest('hex')
  if (!signature || signature !== expected) return res.status(403).end()
  // handle payment.captured event -> mark payment and issue license
  res.status(200).json({ok:true})
}

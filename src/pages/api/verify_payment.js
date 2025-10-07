
export default async function handler(req,res){
  // receive razorpay_payment_id razorpay_order_id razorpay_signature
  // verify signature server-side using RAZORPAY_KEY_SECRET
  // If verified, create license in Firestore (use firebaseAdmin)
  res.status(200).json({ success: true })
}

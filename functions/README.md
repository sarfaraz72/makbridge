
# Firebase Functions (MakBridge)
This folder contains sample Firebase Functions using Razorpay (order creation and webhook).

Steps to deploy:
1. cd functions
2. npm install firebase-admin firebase-functions razorpay
3. Set environment variables in Firebase or Vercel for RAZORPAY_KEY_ID, RAZORPAY_KEY_SECRET, RAZORPAY_WEBHOOK_SECRET
4. firebase deploy --only functions:createOrder,functions:razorpayWebhook

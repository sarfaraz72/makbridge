
const functions = require('firebase-functions');
const admin = require('firebase-admin');
const Razorpay = require('razorpay');
const crypto = require('crypto');

admin.initializeApp();
const firestore = admin.firestore();

const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET
});

exports.createOrder = functions.https.onRequest(async (req, res) => {
  // Body: { amountPaise: 100, schoolId: 'xyz' }
  try {
    const amount = req.body.amountPaise || 100;
    const order = await razorpay.orders.create({ amount, currency: 'INR', receipt: `rcpt_${Date.now()}` });
    res.json({ orderId: order.id, amount: order.amount, currency: order.currency });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'order creation failed' });
  }
});

exports.razorpayWebhook = functions.https.onRequest(async (req, res) => {
  const webhookSecret = process.env.RAZORPAY_WEBHOOK_SECRET || '';
  const signature = req.headers['x-razorpay-signature'] || '';
  const body = JSON.stringify(req.body);
  const expected = crypto.createHmac('sha256', webhookSecret).update(body).digest('hex');
  if (signature !== expected) {
    return res.status(403).send('invalid signature');
  }
  const event = req.body.event;
  if (event === 'payment.captured') {
    const payload = req.body.payload.payment.entity;
    // Issue license: create license document in Firestore
    const schoolId = payload.notes && payload.notes.schoolId ? payload.notes.schoolId : 'unknown';
    const license = { key: 'LICENSE_' + Math.random().toString(36).slice(2,10).toUpperCase(), createdAt: admin.firestore.FieldValue.serverTimestamp(), expiresAt: null, used: false };
    await firestore.collection('licenses').add({ ...license, paymentId: payload.id, schoolId });
    // mark payment
    await firestore.collection('payments').add({ paymentId: payload.id, amount: payload.amount, status: 'captured', createdAt: admin.firestore.FieldValue.serverTimestamp(), schoolId });
  }
  res.status(200).send('ok');
});

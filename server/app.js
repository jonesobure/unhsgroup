const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const sgMail = require('@sendgrid/mail');

const {
  SENDGRID_API_KEY,
  FROM_EMAIL,
  TO_EMAIL,
  DISABLE_EMAIL = '0',
  ALLOWED_ORIGIN = '*'
} = process.env;

if (SENDGRID_API_KEY) {
  sgMail.setApiKey(SENDGRID_API_KEY);
}

const app = express();
app.use(bodyParser.json({ limit: '1mb' }));
app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true);
    const allowed = ALLOWED_ORIGIN.split(',').map(s => s.trim());
    if (allowed.includes('*') || allowed.includes(origin)) return cb(null, true);
    return cb(new Error('Not allowed by CORS'));
  }
}));

// Health check
app.get('/api/health', (req, res) => res.json({ ok: true, status: 'healthy' }));

// Contact form
app.post('/api/contact', async (req, res) => {
  try {
    const { name, email, message } = req.body || {};
    if (!name || !email || !message) {
      return res.status(400).json({ ok: false, message: 'Invalid input' });
    }
    if (DISABLE_EMAIL === '1') {
      return res.status(201).json({ ok: true, stubbed: true });
    }
    if (!SENDGRID_API_KEY || !FROM_EMAIL || !TO_EMAIL) {
      return res.status(500).json({ ok: false, message: 'Email provider not configured' });
    }

    await sgMail.send({
      to: TO_EMAIL,
      from: FROM_EMAIL,
      subject: 'UNHS Contact Form',
      text: `From: ${name} <${email}>\n\n${message}`
    });
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ ok: false, message: 'Email provider error' });
  }
});

// Newsletter (stub)
app.post('/api/newsletter', async (req, res) => {
  const { email } = req.body || {};
  if (!email) return res.status(400).json({ ok: false, message: 'Email required' });
  if (DISABLE_EMAIL === '1') return res.json({ ok: true, stubbed: true });
  return res.json({ ok: true });
});

module.exports = app;

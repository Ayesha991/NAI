import nodemailer from 'nodemailer'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.hostinger.com',
  port: Number(process.env.SMTP_PORT) || 465,
  secure: process.env.SMTP_SECURE !== 'false',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const { name, phone, projectType, message } = req.body ?? {}

  if (!name?.trim() || !phone?.trim()) {
    return res.status(400).json({ error: 'Name and phone are required.' })
  }

  try {
    await transporter.sendMail({
      from: `"NAI Technical Website" <${process.env.MAIL_FROM || process.env.SMTP_USER}>`,
      to: process.env.MAIL_TO || process.env.SMTP_USER,
      subject: `New Quote Request: ${projectType || 'General Inquiry'} — ${name.trim()}`,
      text: [
        `Name: ${name.trim()}`,
        `Phone: ${phone.trim()}`,
        `Project Type: ${projectType || 'N/A'}`,
        `Message:`,
        message?.trim() || '(No message provided)',
      ].join('\n'),
      html: `
        <h2>New Quote Request</h2>
        <p><strong>Name:</strong> ${escapeHtml(name.trim())}</p>
        <p><strong>Phone:</strong> ${escapeHtml(phone.trim())}</p>
        <p><strong>Project Type:</strong> ${escapeHtml(projectType || 'N/A')}</p>
        <p><strong>Message:</strong></p>
        <p>${escapeHtml(message?.trim() || '(No message provided)').replace(/\n/g, '<br>')}</p>
      `,
    })

    return res.status(200).json({ ok: true })
  } catch (err) {
    console.error('Failed to send email:', err)
    return res.status(500).json({ error: 'Failed to send message. Please try again later.' })
  }
}

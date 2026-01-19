# 🚀 Social Media Automation - Brand Onboarding Form

A beautiful, modern form to test your N8n webhook for the Social Media Agentic Workflow.

## 📋 What This Form Collects

| Field | Description |
|-------|-------------|
| **Email** | User's email address |
| **Company Name** | Brand/Company name |
| **Brand Guidelines File ID** | Google Drive file ID for PDF/DOCX |
| **Logo File ID** | Google Drive file ID for PNG/SVG |
| **Website URL** | Company website link |
| **Webhook URL** | Your N8n webhook endpoint |

## 🛠️ How to Get Google Drive File IDs

1. Open your file in Google Drive
2. The URL looks like: `https://drive.google.com/file/d/1abc123xyz.../view`
3. Copy the `1abc123xyz...` part - that's your File ID!

## 🚀 Deploy to Vercel

### Option 1: Deploy via CLI
```bash
npm i -g vercel
cd webhook-test-form
vercel
```

### Option 2: Deploy via GitHub
1. Push this folder to a GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Import the repository
4. Deploy!

## 📡 Webhook Payload Format

When submitted, the form sends this JSON to your N8n webhook:

```json
{
  "user_email": "client@example.com",
  "company_name": "ABC Company",
  "brand_guidelines_file_id": "1abc123xyz...",
  "logo_file_id": "1xyz789abc...",
  "website_url": "https://abccompany.com",
  "submitted_at": "2024-01-19T10:30:00.000Z"
}
```

## 🔧 N8n Webhook Setup

1. In N8n, add a **Webhook** node
2. Set HTTP Method to `POST`
3. Copy the webhook URL (test or production)
4. Paste it in the form's "N8n Webhook URL" field

## 📁 File Structure

```
webhook-test-form/
├── index.html      # Main HTML file
├── styles.css      # Styling
├── script.js       # Form logic
├── vercel.json     # Vercel config
└── README.md       # This file
```

## ✨ Features

- 🎨 Modern dark theme with gradients
- 📱 Fully responsive design
- ✅ Multi-step form with validation
- 🔄 Real-time error feedback
- 🚀 Loading states
- ✨ Smooth animations

---

Made with ❤️ for Social Media Automation

# 📧 EmailJS Contact Form Setup Guide

## Step 1: Create EmailJS Account

1. Go to [EmailJS.com](https://www.emailjs.com/)
2. Sign up for a free account
3. Connect your email service (Gmail recommended)

## Step 2: Set up Email Service

1. In EmailJS dashboard, go to **Email Services**
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred provider)
4. Follow the connection steps
5. Note down your **Service ID** (e.g., `service_abc123`)

## Step 3: Create Email Template

1. Go to **Email Templates** in EmailJS dashboard
2. Click **Create New Template**
3. Use this template content:

```html
Subject: New Contact from {{from_name}}

Hello,

You have received a new message from your portfolio website:

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}

---
Sent from your portfolio contact form
```

4. Save and note down your **Template ID** (e.g., `template_xyz789`)

## Step 4: Get Public Key

1. Go to **Account** settings in EmailJS
2. Copy your **Public Key** (e.g., `user_abc123xyz`)

## Step 5: Add Environment Variables

Add these to your `.env.local` file:

```bash
# EmailJS Configuration
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id_here
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id_here  
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key_here
```

## Step 6: Install Package

```bash
npm install @emailjs/browser
```

## Step 7: Test the Setup

Once everything is configured, you'll be able to:
- Send emails directly from your contact form
- Receive messages in your connected email
- Track email delivery in EmailJS dashboard

## ✅ Success Checklist:
- [ ] EmailJS account created
- [ ] Email service connected (Gmail/etc)
- [ ] Email template created
- [ ] Environment variables added
- [ ] Package installed
- [ ] Contact form working

---
**Next:** We'll create the contact form component and integrate it into your site!
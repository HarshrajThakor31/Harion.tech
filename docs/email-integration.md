# Email & Contact Integration

## Options for Contact Forms

### Option 1: EmailJS (Client-side, Free)
```bash
npm install @emailjs/browser
```

**Setup:**
1. Sign up at https://www.emailjs.com/
2. Create email service (Gmail/Outlook)
3. Create email template
4. Get public key, service ID, template ID

```bash
# Add to .env.local
NEXT_PUBLIC_EMAILJS_SERVICE_ID=your_service_id
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=your_template_id
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=your_public_key
```

### Option 2: Resend API (Server-side)
```bash
npm install resend
```

```bash
# Add to .env.local
RESEND_API_KEY=your_resend_api_key
```

**Benefits:**
- Server-side (more secure)
- Professional email delivery
- Good free tier (3,000 emails/month)

### Option 3: Nodemailer with Gmail
```bash
npm install nodemailer
```

**Setup:**
- Use Gmail App Passwords
- Server-side email sending
- Free but requires Gmail setup

## Recommended: Start with EmailJS
- Easiest to implement
- No server-side configuration needed
- Good for portfolio contact forms
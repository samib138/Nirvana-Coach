# Nirvana Movement AI Coach — Deployment Guide

## Files in this folder:
- `public/index.html` — the coach UI
- `api/chat.js` — secure backend (hides your API key)
- `vercel.json` — deployment config

---

## STEP 1: Get Your Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign up (free credits included)
3. Go to API Keys → Create Key
4. Copy the key (starts with sk-ant-...)

---

## STEP 2: Deploy to Vercel (Free)
1. Go to https://vercel.com → sign up with GitHub
2. Click "Add New Project"
3. Choose "Upload" (drag and drop this whole folder)
4. Before deploying, click "Environment Variables" and add:
   - Name: ANTHROPIC_API_KEY
   - Value: your sk-ant-... key
5. Click Deploy
6. You'll get a URL like: https://nirvana-coach.vercel.app

---

## STEP 3: Embed on Your Wix Site
1. Open your Wix Editor
2. Click the blue "+" button to add an element
3. Search for "HTML iFrame" or go to Embed → Custom Embeds → Embed a Widget
4. Paste this code (replace YOUR-URL with your Vercel URL):

<iframe
  src="https://YOUR-VERCEL-URL.vercel.app"
  width="100%"
  height="600px"
  style="border:none; border-radius:12px;"
  title="Nirvana Movement AI Coach"
></iframe>

5. Resize the iframe box on your page to fit
6. Publish your Wix site

---

## That's it! 
The coach will now be live on your website, fully branded, with your API key kept safe on the server.

For help: sami@nirvanamovement.com

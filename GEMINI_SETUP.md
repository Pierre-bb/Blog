# Gemini AI Chatbot Setup Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Get Your Free Gemini API Key

1. Visit: **https://aistudio.google.com/app/apikey**
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the generated key (starts with `AIza...`)

### Step 2: Add API Key to Your Project

1. Open the `.env` file in your project root
2. Replace `your_api_key_here` with your actual API key:

```
VITE_GEMINI_API_KEY=AIzaSyC_your_actual_key_here
```

3. Save the file

### Step 3: Restart Your Development Server

```bash
# Stop the current server (Ctrl+C)
# Then restart:
npm run dev
```

### Step 4: Test the Chatbot

1. Open your blog in the browser
2. Click the chat button (bottom right)
3. Ask: "What is RA 9003?"
4. You should get an AI-generated response!

---

## ✨ Features

### What the AI Chatbot Can Do:

- **Answer questions** about Philippine environmental laws (RA 9003, EPR Act)
- **Explain complex topics** in simple terms
- **Provide context** from your blog content
- **Cite sources** from your articles
- **Understand natural language** - users can ask in their own words
- **Learn from context** - knows about all your blog topics

### Example Questions Users Can Ask:

- "What is RA 9003 and why is it important?"
- "How can I start composting at home?"
- "Tell me about biodiversity in the Philippines"
- "What organizations can I join to help the environment?"
- "How does climate change affect food security?"
- "What's the difference between EPR and circular economy?"

---

## 💰 Pricing (Free Tier)

Google Gemini offers a **generous free tier**:

- **60 requests per minute**
- **1,500 requests per day**
- **1 million tokens per month**

For a blog chatbot, this is more than enough! Most blogs get 100-500 questions per day.

---

## 🔒 Security

✅ Your API key is stored in `.env` (not committed to Git)
✅ The `.env` file is in `.gitignore`
✅ API calls are made from the browser (client-side)

⚠️ **Important**: For production, consider moving API calls to a backend server to hide your API key completely.

---

## 🛠️ Customization

### Adjust AI Personality

Edit `src/geminiService.js` - look for the `Guidelines` section:

```javascript
Guidelines:
1. Answer in simple, conversational Filipino-English style
2. Keep responses concise (2-3 paragraphs max)
3. Always cite sources when available
```

### Change Response Length

In `src/geminiService.js`, adjust `maxOutputTokens`:

```javascript
generationConfig: {
  maxOutputTokens: 500,  // Increase for longer responses
}
```

### Add More Context

The AI automatically knows about all your blog topics. To add more:

1. Update `src/data.js` with new topics
2. The AI will automatically include them in responses

---

## 🐛 Troubleshooting

### "API key not configured" error
- Make sure you added the key to `.env`
- Restart your dev server after adding the key
- Check that the key starts with `AIza`

### "API Error: 400"
- Your API key might be invalid
- Generate a new key at https://aistudio.google.com/app/apikey

### "API Error: 429"
- You've hit the rate limit (60 requests/minute)
- Wait a minute and try again
- Consider upgrading to paid tier if needed

### Chatbot not responding
- Check browser console for errors (F12)
- Verify your internet connection
- Make sure the API key is correct

---

## 📊 Monitoring Usage

Track your API usage at:
**https://aistudio.google.com/app/apikey**

You can see:
- Requests per day
- Tokens used
- Rate limit status

---

## 🚀 Next Steps

### Optional Enhancements:

1. **Add conversation memory** - Remember previous messages in the chat
2. **Multi-language support** - Respond in Tagalog/English based on user preference
3. **Voice input** - Let users speak their questions
4. **Suggested follow-up questions** - Based on AI response
5. **Export chat history** - Let users save conversations

### Production Deployment:

For better security in production:

1. Create a backend API endpoint (Firebase Functions, Vercel Serverless, etc.)
2. Move the Gemini API call to the backend
3. Call your backend from the chatbot instead of calling Gemini directly
4. This hides your API key from the browser

---

## 📝 Notes

- The chatbot uses **Gemini Pro** model (best balance of speed and quality)
- Responses are generated in real-time (1-3 seconds)
- The AI has context about all your blog topics
- Safety filters are enabled to prevent harmful content

---

## 🆘 Need Help?

If you encounter issues:
1. Check the browser console (F12) for error messages
2. Verify your API key is correct
3. Make sure you restarted the dev server
4. Check your internet connection

Enjoy your AI-powered Eco-Assistant! 🌱

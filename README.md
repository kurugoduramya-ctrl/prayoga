# Sahaay: customer-support demo

A small React + Vite website for a classroom. All of its data is fictional, and it uses no real AI or logins. The FAQ cards come from a Supabase database.

## What's on the page
- A "DEMO DATA" label that stays at the top
- A "RAMYA" button at the top right that shows a holiday greeting with confetti
- A search box and topic links that filter the FAQ cards
- FAQ cards from Supabase (their "Ask in chat" button sends the question to the chat)
- A chat window with a message box. Replies come from simple keyword rules in `src/data.js`.

## Run it
You need Node.js installed. Then, inside this folder:

```
npm install
npm run dev
```

Open http://localhost:5173 in your browser. Press Ctrl+C in the terminal to stop the site.

## Connect Supabase (once)
1. In Supabase, open the SQL Editor, paste in `supabase/setup.sql` and run it.
2. Copy the project's publishable key (starts with `sb_publishable_`) into `.env.local`, then restart the site.

`.env.local` isn't shared through Git. On a new computer, create it with `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY`. Never put a database password or secret key there.

If Supabase can't be reached, the page shows the three built-in FAQs from `src/data.js`.

## Where to change things
- Supabase Table Editor, `faqs` table: the FAQ cards
- `src/data.js`: built-in FAQ text, starting chat messages and keyword replies
- `src/Greeting.jsx`: the RAMYA button, greeting text and confetti
- `src/App.jsx`: page layout and chat behaviour
- `src/App.css` and `src/index.css`: colours and styling

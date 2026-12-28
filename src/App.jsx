import { useEffect, useRef, useState } from 'react'
import { faqs as builtInFaqs, starterMessages, replyRules, fallbackReply } from './data.js'
import { loadFaqs } from './supabase.js'
import Greeting from './Greeting.jsx'
import './App.css'

// Picks a canned reply by looking for keywords in the message (no AI involved).
function getReply(message) {
  const words = message.toLowerCase().match(/[a-z]+/g) || []
  const rule = replyRules.find((r) => r.keywords.some((k) => words.includes(k)))
  return rule ? rule.reply : fallbackReply
}

function App() {
  const [faqs, setFaqs] = useState(builtInFaqs)
  const [messages, setMessages] = useState(starterMessages)
  const [draft, setDraft] = useState('')
  const chatRef = useRef(null)
  const chatWindowRef = useRef(null)

  // Show the FAQs from Supabase. If that fails, the built-in ones stay on the page.
  useEffect(() => {
    loadFaqs()
      .then((rows) => {
        setFaqs(rows)
        console.info(`Sahaay: loaded ${rows.length} FAQs from Supabase`)
      })
      .catch((error) => console.warn('Sahaay: using built-in FAQs.', error.message))
  }, [])

  // Keep the newest chat message in view.
  useEffect(() => {
    const box = chatWindowRef.current
    box.scrollTop = box.scrollHeight
  }, [messages])

  function askInChat(faq) {
    sendMessage(faq.question, faq.answer)
    // On small screens the chat sits below the FAQs, so bring it into view.
    chatRef.current.scrollIntoView({ block: 'nearest' })
  }

  function sendMessage(text, reply) {
    const clean = text.trim()
    if (!clean) return
    setMessages((prev) => [
      ...prev,
      { from: 'user', text: clean },
      { from: 'bot', text: reply ?? getReply(clean) },
    ])
    setDraft('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    sendMessage(draft)
  }

  return (
    <div className="page">
      <div className="top">
        <div className="demo-label" role="note">
          DEMO DATA · All names, orders and answers on this page are fictional
        </div>
        <nav className="topbar" aria-label="Main">
          <span className="logo">Sahaay</span>
          <Greeting />
        </nav>
      </div>

      <header className="hero">
        <div className="hero-inner">
          <h1>Friendly support, whenever you need a hand.</h1>
          <p>Browse the common questions, or ask Sahaay Bot about orders, returns and refunds.</p>
        </div>
      </header>

      <main className="content">
        <section className="faq" aria-labelledby="faq-title">
          <h2 id="faq-title">Common questions</h2>
          <div className="faq-grid">
            {faqs.map((faq) => (
              <article className="faq-card" key={faq.question}>
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
                <button type="button" onClick={() => askInChat(faq)}>
                  Ask in chat
                </button>
              </article>
            ))}
          </div>
        </section>

        <section className="chat" ref={chatRef} aria-labelledby="chat-title">
          <h2 id="chat-title">Chat with Sahaay Bot</h2>
          <div className="chat-window" ref={chatWindowRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`bubble ${m.from}`}>
                <span className="sender">{m.from === 'bot' ? 'Sahaay Bot' : 'You'}</span>
                {m.text}
              </div>
            ))}
          </div>
          <form className="chat-input" onSubmit={handleSubmit}>
            <label htmlFor="message" className="visually-hidden">
              Your message
            </label>
            <input
              id="message"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Type a message, e.g. Where is my order?"
              autoComplete="off"
            />
            <button type="submit">Send</button>
          </form>
        </section>
      </main>

      <footer className="footer">Sahaay is a classroom demo. It does not use real AI or real data.</footer>
    </div>
  )
}

export default App

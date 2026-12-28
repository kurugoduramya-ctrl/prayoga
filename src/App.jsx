import { useEffect, useRef, useState } from 'react'
import { faqs as builtInFaqs, starterMessages, replyRules, fallbackReply } from './data.js'
import { loadFaqs } from './supabase.js'
import Greeting from './Greeting.jsx'
import './App.css'

// Quick links under the top bar. Each one searches the FAQs for its word.
const topics = ['Order', 'Delivery', 'Return', 'Refund', 'Payment', 'Coupon']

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
  const [search, setSearch] = useState('')
  const faqRef = useRef(null)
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

  const term = search.trim().toLowerCase()
  const shownFaqs = faqs.filter((f) => `${f.question} ${f.answer}`.toLowerCase().includes(term))

  function showTopic(topic) {
    setSearch(topic)
    faqRef.current.scrollIntoView()
  }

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
        <div className="topbar">
          <span className="logo">Sahaay</span>
          <form
            className="search"
            role="search"
            onSubmit={(e) => {
              e.preventDefault()
              faqRef.current.scrollIntoView()
            }}
          >
            <label htmlFor="search" className="visually-hidden">
              Search common questions
            </label>
            <input
              id="search"
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search common questions"
              autoComplete="off"
            />
            <button type="submit" aria-label="Search">
              <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.5" />
                <path d="M15.5 15.5 21 21" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </button>
          </form>
          <Greeting />
        </div>
      </div>

      <nav className="topics" aria-label="Topics">
        <button type="button" onClick={() => showTopic('')}>
          All
        </button>
        {topics.map((topic) => (
          <button type="button" key={topic} onClick={() => showTopic(topic)}>
            {topic === 'Delivery' ? topic : `${topic}s`}
          </button>
        ))}
        <button type="button" onClick={() => chatRef.current.scrollIntoView()}>
          Chat
        </button>
      </nav>

      <header className="hero">
        <div className="hero-inner">
          <h1>Hello. What can we help you with?</h1>
          <p>Search the common questions, or ask Sahaay Bot about orders, returns and refunds.</p>
        </div>
      </header>

      <main className="content">
        <section className="faq" ref={faqRef} aria-labelledby="faq-title">
          <h2 id="faq-title">Common questions</h2>
          <p className="result-count" role="status">
            {term && `${shownFaqs.length} of ${faqs.length} questions match "${search.trim()}"`}
          </p>
          <div className="faq-grid">
            {shownFaqs.map((faq) => (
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

      <button type="button" className="back-to-top" onClick={() => window.scrollTo({ top: 0 })}>
        Back to top
      </button>
      <footer className="footer">Sahaay is a classroom demo. It does not use real AI or real data.</footer>
    </div>
  )
}

export default App

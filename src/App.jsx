import { useEffect, useRef, useState } from 'react'
import { faqs as builtInFaqs, starterMessages, replyRules, fallbackReply } from './data.js'
import { loadFaqs } from './supabase.js'
import Greeting from './Greeting.jsx'
import './App.css'

// Quick links under the search box. Each one searches the FAQs for its word.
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
          <strong>DEMO DATA</strong> All names, orders and answers on this page are fictional
        </div>
        <div className="topbar">
          <span className="logo">
            <img src="/favicon.svg" alt="" width="30" height="30" />
            Sahaay
          </span>
          <button type="button" className="chat-link" onClick={() => chatRef.current.scrollIntoView()}>
            Chat
          </button>
          <Greeting />
        </div>
      </div>

      <header className="hero">
        <h1>Hello. What can we help you with?</h1>
        <p>Search the common questions, or ask Sahaay Bot about orders, returns and refunds.</p>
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
            placeholder="Search questions"
            autoComplete="off"
          />
          <button type="submit">Search</button>
        </form>
        <nav className="topics" aria-label="Topics">
          <button type="button" aria-pressed={term === ''} onClick={() => showTopic('')}>
            All
          </button>
          {topics.map((topic) => (
            <button
              type="button"
              key={topic}
              aria-pressed={term === topic.toLowerCase()}
              onClick={() => showTopic(topic)}
            >
              {topic === 'Delivery' ? topic : `${topic}s`}
            </button>
          ))}
        </nav>
      </header>

      <main className="content">
        <section className="faq" ref={faqRef} aria-labelledby="faq-title">
          <div className="faq-head">
            <h2 id="faq-title">Common questions</h2>
            <p className="result-count" role="status">
              {term && `${shownFaqs.length} of ${faqs.length} questions match "${search.trim()}"`}
            </p>
          </div>
          {shownFaqs.map((faq) => (
            <article className="faq-item" key={faq.question}>
              <h3>{faq.question}</h3>
              <div>
                <p>{faq.answer}</p>
                <button type="button" onClick={() => askInChat(faq)}>
                  Ask in chat
                </button>
              </div>
            </article>
          ))}
          {shownFaqs.length === 0 && (
            <div className="no-results">
              <p>No questions match that search. Try a shorter word, or ask in the chat.</p>
              <button type="button" onClick={() => setSearch('')}>
                Show all questions
              </button>
            </div>
          )}
        </section>

        <section className="chat" ref={chatRef} aria-labelledby="chat-title">
          <div className="chat-head">
            <h2 id="chat-title">Chat with Sahaay Bot</h2>
            <p>Automatic demo replies</p>
          </div>
          <div className="chat-window" ref={chatWindowRef} aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={`message ${m.from}`}>
                <span className="sender">{m.from === 'bot' ? 'Sahaay Bot' : 'You'}</span>
                <div className="bubble">{m.text}</div>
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
              placeholder="Where is my order?"
              autoComplete="off"
            />
            <button type="submit">Send</button>
          </form>
        </section>
      </main>

      <footer className="footer">
        <p>Sahaay is a classroom demo. It does not use real AI or real data.</p>
        <button type="button" onClick={() => window.scrollTo({ top: 0 })}>
          Back to top
        </button>
      </footer>
    </div>
  )
}

export default App

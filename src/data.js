// All text here is FICTIONAL demo data. No real people, companies or contact details.

export const faqs = [
  {
    question: 'How do I track my order?',
    answer:
      'Open "My Orders" and choose the order. You will see its status, from Packed to Shipped to Delivered.',
  },
  {
    question: 'Can I return a product?',
    answer:
      'Yes. Most items can be returned within 10 days of delivery if they are unused and in the original box.',
  },
  {
    question: 'When will I get my refund?',
    answer:
      'Refunds usually reach your original payment method 5 to 7 working days after we receive the return.',
  },
]

export const starterMessages = [
  { from: 'bot', text: 'Namaste! I am Sahaay Bot. How can I help you today?' },
  { from: 'user', text: 'Hi, my order #DEMO-1042 has not arrived yet.' },
  {
    from: 'bot',
    text: 'Sorry about the wait! Demo order #DEMO-1042 is shipped and should arrive in 2 days.',
  },
]

// Simple keyword replies. This is NOT real AI: the first rule whose keyword appears wins.
export const replyRules = [
  { keywords: ['track', 'order', 'deliver', 'where'], reply: faqs[0].answer },
  { keywords: ['return', 'exchange'], reply: faqs[1].answer },
  { keywords: ['refund', 'money'], reply: faqs[2].answer },
  { keywords: ['hello', 'hi', 'namaste'], reply: 'Hello! Ask me about orders, returns or refunds.' },
]

export const fallbackReply =
  'Thanks for your message! In this demo I can answer questions about orders, returns and refunds.'

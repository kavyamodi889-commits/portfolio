import { useState, useEffect, useRef, useCallback } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  profile,
  skills,
  projects,
  education,
  experience,
  certifications,
  achievements,
  languages,
} from '../../data/portfolioData'
import './KavyaConcierge.css'

const STORAGE_KEY = 'km_concierge_v1'

const LANG_COPY = {
  en: {
    welcome: `Hello! I'm **KAVYA AI** — Kavya Modi's personal assistant. Ask about his **17 projects** (including MY-HISAB, PRMS, AURA, BizBot AI, Inquiro CRM), **Prazeon AI & Pattern LLC experience**, **9.55 CGPA & 6 certificates**, or start an **inquiry**.`,
    quick: [
      { label: 'Submit an Inquiry', query: 'I want to submit an inquiry' },
      { label: 'Explore Projects', query: 'Show featured projects and GitHub repos' },
      { label: 'Prazeon AI & Experience', query: 'Tell me about experience at Prazeon AI and Pattern LLC' },
      { label: '9.55 CGPA & Certs', query: 'Education, 9.55 CGPA and certificates' },
      { label: 'Download CV', query: 'Download CV / Open Resume Studio' },
    ],
    placeholder: 'Ask in English, Hindi, or Gujarati...',
    speechLang: 'en-IN',
  },
  hi: {
    welcome: `नमस्ते! मैं **KAVYA AI** हूँ — काव्या मोदी का पर्सनल असिस्टेंट। आप उनके **17 प्रोजेक्ट्स** (MY-HISAB, PRMS, AURA, BizBot AI, Inquiro CRM), **Prazeon AI और Pattern LLC अनुभव**, **9.55 CGPA और सर्टिफिकेट्स** के बारे में पूछ सकते हैं या **इंक्वायरी** भेज सकते हैं।`,
    quick: [
      { label: 'इंक्वायरी भेजें', query: 'I want to submit an inquiry' },
      { label: 'प्रोजेक्ट्स देखें', query: 'Show featured projects and GitHub repos' },
      { label: 'अनुभव (Prazeon AI)', query: 'Tell me about experience at Prazeon AI and Pattern LLC' },
      { label: 'शिक्षा व सर्टिफिकेट्स', query: 'Education, 9.55 CGPA and certificates' },
      { label: 'CV डाउनलोड करें', query: 'Download CV / Open Resume Studio' },
    ],
    placeholder: 'हिन्दी या English में पूछें...',
    speechLang: 'hi-IN',
  },
  gu: {
    welcome: `નમસ્તે! હું **KAVYA AI** છું — કાવ્ય મોદીનો પર્સનલ આસિસ્ટન્ટ. તમે તેમના **17 પ્રોજેક્ટ્સ** (MY-HISAB, PRMS, AURA, BizBot AI, Inquiro CRM), **Prazeon AI અને Pattern LLC અનુભવ**, **9.55 CGPA અને સર્ટિફિકેટ્સ** વિશે પૂછી શકો છો અથવા **ઇન્ક્વાયરી** મોકલી શકો છો.`,
    quick: [
      { label: 'ઇન્ક્વાયરી મોકલો', query: 'I want to submit an inquiry' },
      { label: 'પ્રોજેક્ટ્સ જુઓ', query: 'Show featured projects and GitHub repos' },
      { label: 'અનુભવ (Prazeon AI)', query: 'Tell me about experience at Prazeon AI and Pattern LLC' },
      { label: 'શિક્ષણ અને સર્ટિફિકેટ', query: 'Education, 9.55 CGPA and certificates' },
      { label: 'CV ડાઉનલોડ કરો', query: 'Download CV / Open Resume Studio' },
    ],
    placeholder: 'ગુજરાતી અથવા English માં પૂછો...',
    speechLang: 'gu-IN',
  },
}

const INITIAL_MESSAGE = {
  id: 'welcome',
  sender: 'bot',
  text: LANG_COPY.en.welcome,
  actions: [
    { label: 'Start Inquiry', type: 'prompt', value: 'I want to submit an inquiry' },
    { label: 'View Projects', type: 'scroll', value: '#projects' },
    { label: 'Resume Studio', type: 'route', value: '/resume' },
  ],
  timestamp: new Date().toISOString(),
}

function formatTime(iso) {
  try {
    return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  } catch {
    return ''
  }
}

function renderFormattedText(text) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>
    }
    return <span key={i}>{part}</span>
  })
}

export default function KavyaConcierge() {
  const navigate = useNavigate()
  const location = useLocation()

  const [isOpen, setIsOpen] = useState(false)
  const [lang, setLang] = useState('en') // 'en' | 'hi' | 'gu'
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [inquiryDraft, setInquiryDraft] = useState(null) // { step: 'name'|'contact'|'service'|'details', data: {} }

  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY)
      if (saved) {
        const parsed = JSON.parse(saved)
        if (Array.isArray(parsed) && parsed.length > 0) return parsed
      }
    } catch {}
    return [INITIAL_MESSAGE]
  })

  const messagesEndRef = useRef(null)
  const inputRef = useRef(null)
  const recognitionRef = useRef(null)

  const hasSpeechRecognition =
    typeof window !== 'undefined' &&
    Boolean(window.SpeechRecognition || window.webkitSpeechRecognition)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(messages.slice(-30)))
    } catch {}
  }, [messages])

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
      setTimeout(() => inputRef.current?.focus(), 120)
    }
  }, [messages, isOpen, isTyping])

  useEffect(() => {
    const onKey = (e) => {
      if (e.altKey && e.key.toLowerCase() === 'c') {
        e.preventDefault()
        setIsOpen((prev) => !prev)
      } else if (e.key === 'Escape' && isOpen) {
        setIsOpen(false)
      }
    }
    const onOpenConcierge = () => setIsOpen(true)
    window.addEventListener('keydown', onKey)
    window.addEventListener('km:open-concierge', onOpenConcierge)
    return () => {
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('km:open-concierge', onOpenConcierge)
    }
  }, [isOpen])

  const speakText = useCallback(
    (text) => {
      if (!voiceEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return
      try {
        window.speechSynthesis.cancel()
        const clean = text.replace(/\*\*/g, '').replace(/\n+/g, '. ')
        const utter = new SpeechSynthesisUtterance(clean)
        utter.rate = 1.02
        utter.pitch = 1
        window.speechSynthesis.speak(utter)
      } catch {}
    },
    [voiceEnabled]
  )

  const executeAction = useCallback(
    (action) => {
      if (!action) return
      if (action.type === 'scroll') {
        if (location.pathname !== '/') {
          navigate(`/${action.value}`)
        } else {
          document.querySelector(action.value)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      } else if (action.type === 'route') {
        navigate(action.value)
        setIsOpen(false)
      } else if (action.type === 'download') {
        const a = document.createElement('a')
        a.href = '/Kavya-Modi-Resume.pdf'
        a.download = profile.resumeFilename || 'Kavya-Modi-Resume.pdf'
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
      } else if (action.type === 'replay') {
        setIsOpen(false)
        window.dispatchEvent(new CustomEvent('km:replay-intro'))
      } else if (action.type === 'external') {
        window.open(action.value, '_blank', 'noopener,noreferrer')
      }
    },
    [location.pathname, navigate]
  )

  const buildInquiryReceipt = (data) => {
    const ticketId = `KM-INQ-${Math.floor(1000 + Math.random() * 9000)}`
    fetch('/api/inquiries', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: data.name,
        contact: data.contact,
        category: data.service,
        message: data.details,
        source: 'kavya_ai_concierge',
      }),
    }).catch(() => {})
    const waBody = encodeURIComponent(
      `Hello Kavya,\n\nNew Inquiry (${ticketId}):\n• Name: ${data.name}\n• Contact: ${data.contact}\n• Service / Role: ${data.service}\n• Details: ${data.details}`
    )
    const mailSubject = encodeURIComponent(`[${ticketId}] Portfolio Inquiry — ${data.service}`)
    const mailBody = encodeURIComponent(
      `Hi Kavya,\n\nTicket: ${ticketId}\nName: ${data.name}\nContact: ${data.contact}\nService / Role: ${data.service}\n\nDetails:\n${data.details}`
    )

    return {
      text: `Your inquiry **${ticketId}** is ready! Choose how you'd like to dispatch it directly to Kavya:`,
      inquiryReceipt: {
        ticketId,
        ...data,
        waUrl: `https://wa.me/917041116223?text=${waBody}`,
        mailUrl: `mailto:${profile.email}?subject=${mailSubject}&body=${mailBody}`,
      },
      actions: [
        { label: 'Go to Contact Form', type: 'scroll', value: '#contact' },
      ],
    }
  }

  const resolveReply = useCallback(
    (rawText) => {
      const q = rawText.trim()
      const lower = q.toLowerCase()

      // 1. Handle active multi-step inquiry capture
      if (inquiryDraft) {
        if (['cancel', 'stop', 'exit', 'nevermind'].includes(lower)) {
          setInquiryDraft(null)
          return {
            text: 'Inquiry flow cancelled. Feel free to ask anything else about Kavya’s projects, skills, or experience!',
          }
        }

        const nextData = { ...inquiryDraft.data }

        if (inquiryDraft.step === 'name') {
          if (q.length < 2) {
            return { text: 'Please share your **full name** so I can address your inquiry properly (or type `cancel`).' }
          }
          nextData.name = q
          setInquiryDraft({ step: 'contact', data: nextData })
          return {
            text: `Nice to meet you, **${q}**! What is your **email address or WhatsApp number** so Kavya can reply?`,
          }
        }

        if (inquiryDraft.step === 'contact') {
          const looksValid = q.includes('@') || /\d{7,}/.test(q)
          if (!looksValid) {
            return { text: 'Please enter a valid **email address** or **phone/WhatsApp number**.' }
          }
          nextData.contact = q
          setInquiryDraft({ step: 'service', data: nextData })
          return {
            text: 'Got it! What type of **service or opportunity** is this about?',
            actions: [
              { label: 'Full-Stack Web App', type: 'prompt', value: 'Full-Stack Web App' },
              { label: 'AI / WhatsApp Bot', type: 'prompt', value: 'AI / WhatsApp Automation' },
              { label: 'Hire / Job Role', type: 'prompt', value: 'Hiring / Job Opportunity' },
              { label: 'Business Website', type: 'prompt', value: 'Business Website / Portfolio' },
            ],
          }
        }

        if (inquiryDraft.step === 'service') {
          nextData.service = q
          setInquiryDraft({ step: 'details', data: nextData })
          return {
            text: `Great — **${q}**. Briefly describe your **requirements, timeline, or role details**:`,
          }
        }

        if (inquiryDraft.step === 'details') {
          nextData.details = q
          setInquiryDraft(null)
          return buildInquiryReceipt(nextData)
        }
      }

      // 2. Direct Navigation / Utility Commands
      if (/\b(replay|intro|film|loader)\b/.test(lower)) {
        return {
          text: 'Replaying the **2.39:1 Luxury Cinema Intro** for you now!',
          autoAction: { type: 'replay' },
        }
      }

      if (/\b(download cv|download resume|pdf|resume studio|cv)\b/.test(lower)) {
        return {
          text: `You can download Kavya Modi's verified **A4 PDF Résumé** or customize templates in the **Résumé Studio**.`,
          actions: [
            { label: 'Download Verified PDF', type: 'download' },
            { label: 'Open Résumé Studio', type: 'route', value: '/resume' },
          ],
        }
      }

      // 3. Start Automated Inquiry Flow
      if (
        /\b(inquir|hire|freelance|quote|pricing|cost|book|schedule|call|consult|collaborat|work together|contact kavya|submit)\b/.test(
          lower
        )
      ) {
        // Check if user already included an email inline
        const emailMatch = q.match(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/)
        if (emailMatch) {
          setInquiryDraft({
            step: 'name',
            data: { contact: emailMatch[0], details: q },
          })
          return {
            text: `I spotted your contact (**${emailMatch[0]}**). What is your **full name** so I can prepare your inquiry ticket?`,
          }
        }
        setInquiryDraft({ step: 'name', data: {} })
        return {
          text: `I can set up an **instant inquiry ticket** and dispatch it to Kavya via WhatsApp or Email.\n\nFirst, what is your **full name**? *(Type \`cancel\` anytime to exit)*`,
        }
      }

      // 4. Experience & Companies (Prazeon AI, Pattern LLC, Anugrah)
      if (/\b(experience|intern|work|job|company|prazeon|pattern|anugrah)\b/.test(lower)) {
        const expLines = experience
          .map((e) => `• **${e.role}** at **${e.company}** (${e.startDate} – ${e.endDate})`)
          .join('\n')
        return {
          text: `Kavya Modi's verified work & internship experience:\n\n${expLines}`,
          actions: [{ label: 'View Experience Timeline', type: 'scroll', value: '#education' }],
        }
      }

      // 5. Education, CGPA, Certificates, Achievements
      if (/\b(educat|bca|semcom|cgpa|gpa|grade|degree|cert|achiev|award|gold|brainybeam|hackathon|techathon)\b/.test(lower)) {
        const eduSummary = education.map((e) => `• **${e.degree}** — ${e.institution} (${e.score})`).join('\n')
        const achSummary = achievements.map((a) => `• **${a.title}** (${a.year})`).join('\n')
        return {
          text: `**Education & Distinctions:**\n${eduSummary}\n\n**Achievements:**\n${achSummary}\n\n**Certifications (${certifications.length}):** Python (Basic & Selection/Iteration), Foundations of Cybersecurity, Generative AI Chatbot (DevTown), Anugrah Web Internship, and **BrainyBeam Info-Tech** Industrial Training.`,
          actions: [{ label: 'Inspect Credentials', type: 'scroll', value: '#education' }],
        }
      }

      // 6. Skills & Tech Stack
      if (/\b(skill|stack|tech|language|framework|database|tool|know)\b/.test(lower) && !projects.some((p) => lower.includes(p.title.toLowerCase().split(' ')[0]))) {
        const skillLines = skills.map((s) => `• **${s.category}:** ${s.items.join(', ')}`).join('\n')
        return {
          text: `**Kavya Modi's Technical Stack:**\n\n${skillLines}`,
          actions: [{ label: 'Explore Skills Matrix', type: 'scroll', value: '#skills' }],
        }
      }

      // 7. Specific Project or Technology Search across all 15 projects
      const matchedProjects = projects.filter((p) => {
        const haystack = `${p.id} ${p.title} ${p.shortDescription} ${p.category} ${p.tech.join(' ')}`.toLowerCase()
        const tokens = lower.split(/\s+/).filter((w) => w.length > 2 && !['show', 'projects', 'project', 'with', 'about', 'tell', 'repos', 'repo', 'github', 'and', 'the', 'what', 'have', 'built'].includes(w))
        return tokens.some((t) => haystack.includes(t))
      })

      if (matchedProjects.length > 0 || /\b(project|projects|github|repo|repos|portfolio|built|work)\b/.test(lower)) {
        const list = (matchedProjects.length > 0 ? matchedProjects : projects).slice(0, 4)
        return {
          text:
            matchedProjects.length > 0
              ? `Found **${matchedProjects.length}** matching project${matchedProjects.length > 1 ? 's' : ''} (showing top ${list.length}):`
              : `Kavya Modi has **${projects.length} verified projects** across full-stack SaaS, AI automation, and enterprise systems. Here are the highlights:`,
          projectCards: list,
          actions: [{ label: 'Explore All 15 Projects', type: 'scroll', value: '#projects' }],
        }
      }

      // 8. Contact / Socials / Location / Languages
      if (/\b(email|phone|whatsapp|linkedin|github|location|where|reach|number|speak|language)\b/.test(lower)) {
        const langList = languages.map((l) => `${l.name} (${l.proficiency})`).join(', ')
        return {
          text: `**Direct Contact & Profiles:**\n• **Email:** ${profile.email}\n• **Phone / WhatsApp:** ${profile.phone}\n• **Location:** ${profile.location}\n• **Languages:** ${langList}`,
          actions: [
            { label: 'WhatsApp Kavya ↗', type: 'external', value: 'https://wa.me/917041116223' },
            { label: 'GitHub ↗', type: 'external', value: profile.github },
            { label: 'LinkedIn ↗', type: 'external', value: profile.linkedin },
          ],
        }
      }

      // 9. Greetings & General Overview
      if (/^(hi|hello|hey|hola|namaste|good\s*(morning|afternoon|evening))\b/i.test(lower)) {
        return {
          text: `Hello! I'm **Kavya AI Concierge**. Ask me about Kavya's **15 projects** (like AURA, BizBot AI, Inquiro CRM, Sanskruti CRM, Anand Broker), his **Prazeon AI** & **Pattern LLC** experience, **9.55 CGPA**, or say **"Submit an inquiry"** to connect directly!`,
        }
      }

      // 10. Intelligent Fallback with helpful options
      return {
        text: `I can help with anything related to **Kavya Modi**:\n• **Projects & GitHub:** Ask about AURA, BizBot AI, Inquiro CRM, Sanskruti CRM, SEMCOM, Anand Broker, or Anand Overseas\n• **Experience & Education:** Prazeon AI, Pattern LLC, Semcom BCA (9.55 CGPA), & 6 certificates\n• **Automated Inquiry:** Say **"Submit an inquiry"** to send a project or hiring request directly!`,
        actions: [
          { label: 'Submit an Inquiry', type: 'prompt', value: 'I want to submit an inquiry' },
          { label: 'Explore Projects', type: 'scroll', value: '#projects' },
        ],
      }
    },
    [inquiryDraft]
  )

  const sendMessage = useCallback(
    (overrideText) => {
      const textToSend = (overrideText ?? input).trim()
      if (!textToSend || isTyping) return

      const userMsg = {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: textToSend,
        timestamp: new Date().toISOString(),
      }

      setMessages((prev) => [...prev, userMsg])
      if (!overrideText) setInput('')
      setIsTyping(true)

      setTimeout(async () => {
        let reply = null
        const lower = textToSend.toLowerCase()
        const isLocalCommand =
          Boolean(inquiryDraft) ||
          /\b(replay|intro|film|loader|download cv|download resume|pdf|resume studio|inquir|hire|freelance|quote|book|schedule|submit)\b/.test(
            lower
          )

        if (!isLocalCommand) {
          try {
            const apiRes = await fetch('/api/ai/chat', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                message: textToSend,
                language: lang,
                history: messages.slice(-6),
              }),
            })
            if (apiRes.ok) {
              const payload = await apiRes.json()
              if (payload?.reply) {
                reply = {
                  text: payload.reply,
                  projectCards: payload.matchedProjects,
                }
              }
            }
          } catch {
            // Seamless fallback to verified local RAG engine
          }
        }

        if (!reply) {
          reply = resolveReply(textToSend)
        }

        const botMsg = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          ...reply,
          timestamp: new Date().toISOString(),
        }
        setMessages((prev) => [...prev, botMsg])
        setIsTyping(false)
        speakText(reply.text)
        if (reply.autoAction) {
          setTimeout(() => executeAction(reply.autoAction), 450)
        }
      }, 320)
    },
    [input, isTyping, inquiryDraft, lang, messages, resolveReply, speakText, executeAction]
  )

  const toggleVoiceInput = () => {
    if (!hasSpeechRecognition) return
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
      return
    }
    try {
      const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition
      const rec = new SpeechRec()
      rec.lang = LANG_COPY[lang]?.speechLang || 'en-IN'
      rec.interimResults = false
      rec.maxAlternatives = 1
      rec.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript
        if (transcript) {
          sendMessage(transcript)
        }
      }
      rec.onend = () => setIsListening(false)
      rec.onerror = () => setIsListening(false)
      recognitionRef.current = rec
      setIsListening(true)
      rec.start()
    } catch {
      setIsListening(false)
    }
  }

  const clearChat = () => {
    setInquiryDraft(null)
    setMessages([
      {
        ...INITIAL_MESSAGE,
        id: `welcome-${Date.now()}`,
        timestamp: new Date().toISOString(),
      },
    ])
  }

  return (
    <div className="concierge-root">
      {/* Floating Luxury Launcher */}
      <button
        type="button"
        className={`concierge-launcher ${isOpen ? 'concierge-launcher--open' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Close Kavya AI Concierge' : 'Open Kavya AI Concierge (Alt+C)'}
        aria-expanded={isOpen}
      >
        <span className="concierge-launcher__pulse" aria-hidden="true" />
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {isOpen ? (
            <>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </>
          ) : (
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
          )}
        </svg>
        <span className="concierge-launcher__label">
          {isOpen ? 'Close Assistant' : 'Kavya AI'}
        </span>
        {!isOpen && <span className="concierge-launcher__kbd font-mono">Alt+C</span>}
      </button>

      {/* Concierge Window */}
      {isOpen && (
        <section
          className="concierge-panel"
          role="dialog"
          aria-label="Kavya AI Concierge"
        >
          {/* Header */}
          <header className="concierge-header">
            <div className="concierge-header__id">
              <div className="concierge-avatar" aria-hidden="true">KM</div>
              <div>
                <h3 className="concierge-title">Kavya AI Concierge</h3>
                <p className="concierge-status font-mono">
                  <span className="concierge-status__dot" />
                  AUTO-INQUIRY &amp; PORTFOLIO AGENT
                </p>
              </div>
            </div>

            <div className="concierge-header__tools">
              <div className="concierge-lang-group" role="group" aria-label="Select language">
                {[
                  { id: 'en', label: 'EN' },
                  { id: 'hi', label: 'हिं' },
                  { id: 'gu', label: 'ગુજ' },
                ].map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    className={`concierge-lang-btn ${lang === l.id ? 'concierge-lang-btn--active' : ''}`}
                    onClick={() => {
                      setLang(l.id)
                      setMessages((prev) => [
                        ...prev,
                        {
                          id: `lang-${Date.now()}`,
                          sender: 'bot',
                          text: LANG_COPY[l.id].welcome,
                          timestamp: new Date().toISOString(),
                        },
                      ])
                    }}
                  >
                    {l.label}
                  </button>
                ))}
              </div>
              <button
                type="button"
                className={`concierge-tool-btn ${voiceEnabled ? 'concierge-tool-btn--active' : ''}`}
                onClick={() => setVoiceEnabled((v) => !v)}
                title={voiceEnabled ? 'Mute voice replies' : 'Speak replies aloud'}
                aria-label={voiceEnabled ? 'Mute voice replies' : 'Speak replies aloud'}
              >
                {voiceEnabled ? '🔊' : '🔇'}
              </button>
              <button
                type="button"
                className="concierge-tool-btn"
                onClick={clearChat}
                title="Clear conversation"
                aria-label="Clear conversation"
              >
                ↺
              </button>
              <button
                type="button"
                className="concierge-tool-btn"
                onClick={() => setIsOpen(false)}
                title="Close (Esc)"
                aria-label="Close concierge"
              >
                ✕
              </button>
            </div>
          </header>

          {/* Messages */}
          <div className="concierge-messages">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`concierge-msg concierge-msg--${msg.sender}`}
              >
                <div className="concierge-bubble">
                  <div className="concierge-text">
                    {msg.text.split('\n').map((line, idx) => (
                      <p key={idx}>{renderFormattedText(line)}</p>
                    ))}
                  </div>

                  {/* Embedded Project Cards */}
                  {msg.projectCards?.length > 0 && (
                    <div className="concierge-projects">
                      {msg.projectCards.map((proj) => (
                        <div key={proj.id} className="concierge-proj-card">
                          <div className="concierge-proj-card__top">
                            <span className="concierge-proj-card__title">{proj.title}</span>
                            <span className="concierge-proj-card__year font-mono">{proj.year}</span>
                          </div>
                          <p className="concierge-proj-card__desc">{proj.shortDescription}</p>
                          <div className="concierge-proj-card__links">
                            {proj.live && (
                              <a href={proj.live} target="_blank" rel="noopener noreferrer" className="concierge-proj-link">
                                Live ↗
                              </a>
                            )}
                            {proj.github && (
                              <a href={proj.github} target="_blank" rel="noopener noreferrer" className="concierge-proj-link">
                                GitHub ↗
                              </a>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Inquiry Receipt Card */}
                  {msg.inquiryReceipt && (
                    <div className="concierge-receipt">
                      <div className="concierge-receipt__head font-mono">
                        <span>TICKET {msg.inquiryReceipt.ticketId}</span>
                        <span>READY</span>
                      </div>
                      <div className="concierge-receipt__rows">
                        <div><strong>Name:</strong> {msg.inquiryReceipt.name}</div>
                        <div><strong>Contact:</strong> {msg.inquiryReceipt.contact}</div>
                        <div><strong>Topic:</strong> {msg.inquiryReceipt.service}</div>
                      </div>
                      <div className="concierge-receipt__btns">
                        <a
                          href={msg.inquiryReceipt.waUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="concierge-dispatch concierge-dispatch--wa"
                        >
                          WhatsApp Dispatch ↗
                        </a>
                        <a
                          href={msg.inquiryReceipt.mailUrl}
                          className="concierge-dispatch concierge-dispatch--mail"
                        >
                          Email Dispatch ↗
                        </a>
                      </div>
                    </div>
                  )}

                  {/* Quick Action Buttons */}
                  {msg.actions?.length > 0 && (
                    <div className="concierge-actions">
                      {msg.actions.map((act, aIdx) => (
                        <button
                          key={aIdx}
                          type="button"
                          className="concierge-action-chip"
                          onClick={() =>
                            act.type === 'prompt' ? sendMessage(act.value) : executeAction(act)
                          }
                        >
                          {act.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
                <span className="concierge-time font-mono">{formatTime(msg.timestamp)}</span>
              </div>
            ))}

            {isTyping && (
              <div className="concierge-msg concierge-msg--bot">
                <div className="concierge-bubble concierge-typing" aria-label="Assistant is typing">
                  <span />
                  <span />
                  <span />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Prompt Bar */}
          <div className="concierge-quick-bar">
            {LANG_COPY[lang].quick.map((qp) => (
              <button
                key={qp.label}
                type="button"
                className="concierge-quick-chip"
                onClick={() => sendMessage(qp.query)}
              >
                {qp.label}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            className="concierge-input-bar"
            onSubmit={(e) => {
              e.preventDefault()
              sendMessage()
            }}
          >
            {hasSpeechRecognition && (
              <button
                type="button"
                className={`concierge-mic-btn ${isListening ? 'concierge-mic-btn--active' : ''}`}
                onClick={toggleVoiceInput}
                title={isListening ? 'Stop listening' : 'Speak your question'}
                aria-label={isListening ? 'Stop voice input' : 'Start voice input'}
              >
                🎙️
              </button>
            )}
            <input
              ref={inputRef}
              type="text"
              className="concierge-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                inquiryDraft
                  ? `Enter ${inquiryDraft.step} (or "cancel")...`
                  : LANG_COPY[lang].placeholder
              }
              aria-label="Message Kavya AI Concierge"
            />
            <button
              type="submit"
              className="concierge-send-btn"
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              ↑
            </button>
          </form>
        </section>
      )}
    </div>
  )
}

import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  profile,
  projects,
  skills,
  certifications,
  achievements,
  experience,
} from '../data/portfolioData'
import './AdminPortal.css'

export default function AdminPortal() {
  const [authStatus, setAuthStatus] = useState('checking') // checking | unauthenticated | authenticated
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [health, setHealth] = useState(null)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    fetch('/api/admin/auth')
      .then((r) => setAuthStatus(r.ok ? 'authenticated' : 'unauthenticated'))
      .catch(() => setAuthStatus('unauthenticated'))

    fetch('/api/health')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setHealth(d))
      .catch(() => setHealth(null))
  }, [])

  const handleLogin = async (e) => {
    e.preventDefault()
    setError('')
    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = await res.json()
      if (!res.ok) {
        setError(data.message || 'Authentication failed')
        return
      }
      setAuthStatus('authenticated')
    } catch {
      setError('Admin API endpoint is only active when deployed on Vercel or running with serverless API.')
    }
  }

  const handleLogout = async () => {
    await fetch('/api/admin/auth', { method: 'DELETE' }).catch(() => {})
    setAuthStatus('unauthenticated')
  }

  if (authStatus === 'checking') {
    return (
      <div className="admin-shell admin-shell--center">
        <p className="admin-muted">Verifying administrator session...</p>
      </div>
    )
  }

  if (authStatus !== 'authenticated') {
    return (
      <div className="admin-shell admin-shell--center">
        <div className="admin-login-card">
          <Link to="/" className="admin-back">← Back to Portfolio</Link>
          <span className="admin-kicker font-mono">KAVYA OS // CONTROL CENTER</span>
          <h1 className="admin-title">Administrator Sign In</h1>
          <p className="admin-muted">
            Protected via server-side HttpOnly session cookies and environment credentials.
          </p>

          {error && <div className="admin-error">{error}</div>}

          <form onSubmit={handleLogin} className="admin-form">
            <input
              type="email"
              required
              placeholder="Administrator Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="admin-input"
            />
            <input
              type="password"
              required
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="admin-input"
            />
            <button type="submit" className="admin-btn-primary">
              Authenticate
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div className="admin-shell">
      <header className="admin-topbar">
        <div>
          <span className="admin-kicker font-mono">KAVYA OS // ADMIN</span>
          <h1 className="admin-topbar__title">Control Center</h1>
        </div>
        <div className="admin-topbar__actions">
          <Link to="/" className="admin-btn-secondary">Public Site</Link>
          <button type="button" onClick={handleLogout} className="admin-btn-secondary">Sign Out</button>
        </div>
      </header>

      <div className="admin-tabs">
        {[
          { id: 'overview', label: 'System Overview' },
          { id: 'knowledge', label: 'AI Knowledge Base' },
          { id: 'credentials', label: 'Certificates & Projects' },
        ].map((t) => (
          <button
            key={t.id}
            type="button"
            className={`admin-tab ${activeTab === t.id ? 'admin-tab--active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {activeTab === 'overview' && (
        <div className="admin-grid">
          <div className="admin-stat-card">
            <span className="admin-stat-label font-mono">VERIFIED PROJECTS</span>
            <p className="admin-stat-val">{projects.length}</p>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label font-mono">CERTIFICATES &amp; HONORS</span>
            <p className="admin-stat-val">{certifications.length + achievements.length}</p>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label font-mono">EXPERIENCE ROLES</span>
            <p className="admin-stat-val">{experience.length}</p>
          </div>
          <div className="admin-stat-card">
            <span className="admin-stat-label font-mono">LLM / DB RUNTIME</span>
            <p className="admin-stat-val" style={{ fontSize: '1rem' }}>
              {health?.features?.llmConfigured ? 'LLM Active' : 'RAG Fallback'} ·{' '}
              {health?.features?.databaseConfigured ? 'PG Connected' : 'Env Pending'}
            </p>
          </div>
        </div>
      )}

      {activeTab === 'knowledge' && (
        <div className="admin-panel-card">
          <h2>Verified RAG Knowledge Source</h2>
          <p className="admin-muted">
            KAVYA AI retrieves verified entities from <code>portfolioData.js</code> ({skills.length} skill groups, {projects.length} projects, {experience.length} roles, {certifications.length} certifications) for <strong>{profile.name}</strong>.
          </p>
        </div>
      )}

      {activeTab === 'credentials' && (
        <div className="admin-panel-card">
          <h2>Published Certificates ({certifications.length})</h2>
          <ul className="admin-list">
            {certifications.map((c) => (
              <li key={c.id}>
                <strong>{c.title}</strong> — {c.issuer} ({c.date})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

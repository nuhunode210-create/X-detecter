import React, { useState } from 'react'
import '../styles/SearchPage.css'

function SearchPage({ onSearch }) {
  const [handle, setHandle] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!handle.trim()) {
      setError('Please enter an X handle')
      return
    }

    setLoading(true)
    setError('')

    try {
      const cleanHandle = handle.trim().replace('@', '')
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ handle: cleanHandle })
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to analyze profile')
      }

      const data = await response.json()
      onSearch(cleanHandle, data)
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <div className="search-page">
      <div className="search-container">
        <h1>X Bot Detector</h1>
        <p className="subtitle">Instantly analyze X profiles for bot-like behavior</p>
        
        <form onSubmit={handleSubmit} className="search-form">
          <div className="input-wrapper">
            <span className="handle-prefix">@</span>
            <input
              type="text"
              value={handle}
              onChange={(e) => setHandle(e.target.value)}
              placeholder="username"
              disabled={loading}
              className="handle-input"
            />
            <button 
              type="submit" 
              disabled={loading}
              className="search-btn"
            >
              {loading ? (
                <div className="loading">
                  <div className="dot"></div>
                  <div className="dot"></div>
                  <div className="dot"></div>
                </div>
              ) : (
                'Analyze'
              )}
            </button>
          </div>
        </form>

        {error && <div className="error-message">{error}</div>}

        <div className="features">
          <div className="feature">
            <span className="icon">📊</span>
            <span>Followers & Following</span>
          </div>
          <div className="feature">
            <span className="icon">📝</span>
            <span>Total Posts</span>
          </div>
          <div className="feature">
            <span className="icon">❤️</span>
            <span>Engagement Metrics</span>
          </div>
          <div className="feature">
            <span className="icon">🤖</span>
            <span>Bot Detection</span>
          </div>
        </div>

        <p className="disclaimer">
          No API keys or login required. Analyzes public data only.
        </p>
      </div>
    </div>
  )
}

export default SearchPage
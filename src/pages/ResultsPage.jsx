import React from 'react'
import '../styles/ResultsPage.css'

function ResultsPage({ handle, data, onBack }) {
  if (!data) return null

  const getBotLikelihood = () => {
    if (data.botScore >= 75) return { level: 'Very High', color: '#d32f2f', icon: '🔴' }
    if (data.botScore >= 50) return { level: 'High', color: '#f57c00', icon: '🟠' }
    if (data.botScore >= 25) return { level: 'Moderate', color: '#fbc02d', icon: '🟡' }
    return { level: 'Low', color: '#388e3c', icon: '🟢' }
  }

  const botLikelihood = getBotLikelihood()

  const formatNumber = (num) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M'
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K'
    return num.toString()
  }

  return (
    <div className="results-page">
      <button className="back-btn" onClick={onBack}>← Back</button>

      <div className="results-container">
        <div className="profile-header">
          <div className="profile-avatar">
            {data.profileImage ? (
              <img src={data.profileImage} alt={handle} />
            ) : (
              <div className="avatar-placeholder">{handle[0].toUpperCase()}</div>
            )}
          </div>
          <div className="profile-info">
            <h1>@{handle}</h1>
            {data.name && <p className="real-name">{data.name}</p>}
            {data.bio && <p className="bio">{data.bio}</p>}
          </div>
        </div>

        <div className="bot-likelihood-card">
          <div className="bot-score-display">
            <div className="score-circle" style={{ borderColor: botLikelihood.color }}>
              <div className="score-value">{data.botScore}%</div>
            </div>
            <div className="bot-info">
              <p className="bot-level">Bot Likelihood: <span style={{ color: botLikelihood.color }}>{botLikelihood.icon} {botLikelihood.level}</span></p>
              <p className="bot-explanation">{data.botExplanation}</p>
            </div>
          </div>
        </div>

        <div className="metrics-grid">
          <div className="metric-card">
            <div className="metric-label">Followers</div>
            <div className="metric-value">{formatNumber(data.followers)}</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">Following</div>
            <div className="metric-value">{formatNumber(data.following)}</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">Total Posts</div>
            <div className="metric-value">{formatNumber(data.totalPosts)}</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">Account Age</div>
            <div className="metric-value">{data.accountAge}</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">Posts per Day</div>
            <div className="metric-value">{data.postsPerDay.toFixed(2)}</div>
          </div>

          <div className="metric-card">
            <div className="metric-label">F/F Ratio</div>
            <div className="metric-value">{data.followerFollowingRatio.toFixed(2)}</div>
          </div>
        </div>

        {data.engagement && (
          <div className="engagement-section">
            <h2>Engagement Metrics</h2>
            <div className="engagement-grid">
              <div className="engagement-item">
                <span className="engagement-label">Avg Likes</span>
                <span className="engagement-value">{data.engagement.avgLikes}</span>
              </div>
              <div className="engagement-item">
                <span className="engagement-label">Avg Replies</span>
                <span className="engagement-value">{data.engagement.avgReplies}</span>
              </div>
              <div className="engagement-item">
                <span className="engagement-label">Avg Reposts</span>
                <span className="engagement-value">{data.engagement.avgReposts}</span>
              </div>
              <div className="engagement-item">
                <span className="engagement-label">Engagement Rate</span>
                <span className="engagement-value">{data.engagement.engagementRate}%</span>
              </div>
            </div>
          </div>
        )}

        <div className="bot-indicators">
          <h2>Bot Detection Factors</h2>
          <div className="indicators-list">
            <div className="indicator" style={{ opacity: data.indicators.highFollowerFollowingRatio ? 1 : 0.5 }}>
              <span className={`indicator-status ${data.indicators.highFollowerFollowingRatio ? 'suspicious' : 'normal'}`}>
                {data.indicators.highFollowerFollowingRatio ? '⚠️' : '✓'}
              </span>
              <span>High Follower/Following Ratio</span>
            </div>

            <div className="indicator" style={{ opacity: data.indicators.highPostFrequency ? 1 : 0.5 }}>
              <span className={`indicator-status ${data.indicators.highPostFrequency ? 'suspicious' : 'normal'}`}>
                {data.indicators.highPostFrequency ? '⚠️' : '✓'}
              </span>
              <span>High Posting Frequency</span>
            </div>

            <div className="indicator" style={{ opacity: data.indicators.lowEngagement ? 1 : 0.5 }}>
              <span className={`indicator-status ${data.indicators.lowEngagement ? 'suspicious' : 'normal'}`}>
                {data.indicators.lowEngagement ? '⚠️' : '✓'}
              </span>
              <span>Low Engagement Rate</span>
            </div>

            <div className="indicator" style={{ opacity: data.indicators.newAccount ? 1 : 0.5 }}>
              <span className={`indicator-status ${data.indicators.newAccount ? 'suspicious' : 'normal'}`}>
                {data.indicators.newAccount ? '⚠️' : '✓'}
              </span>
              <span>New Account</span>
            </div>

            <div className="indicator" style={{ opacity: data.indicators.noBio ? 1 : 0.5 }}>
              <span className={`indicator-status ${data.indicators.noBio ? 'suspicious' : 'normal'}`}>
                {data.indicators.noBio ? '⚠️' : '✓'}
              </span>
              <span>No Bio</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResultsPage
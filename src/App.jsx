import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [teams, setTeams] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchIPLData()
  }, [])

  const fetchIPLData = async () => {
    try {
      setLoading(true)
      const response = await fetch('https://my-json-server.typicode.com/FreSauce/json-ipl/data')

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`)
      }

      const data = await response.json()

      // Sort teams by Points in descending order (highest points first)
      // If points are equal, then sort by NRR in descending order
      const sortedTeams = data.sort((a, b) => {
        if (parseInt(b.Points) !== parseInt(a.Points)) {
          return parseInt(b.Points) - parseInt(a.Points)
        }
        return parseFloat(b.NRR) - parseFloat(a.NRR)
      })

      setTeams(sortedTeams)
      setLoading(false)
    } catch (err) {
      console.error('Error fetching IPL data:', err)
      setError(err.message)
      setLoading(false)
    }
  }

  const getPositionStyle = (position) => {
    if (position === 1) return 'position-gold'
    if (position === 2) return 'position-silver'
    if (position === 3) return 'position-bronze'
    if (position <= 4) return 'position-qualified'
    return 'position-normal'
  }

  const getQualificationBadge = (position) => {
    if (position === 1) {
      return <span className="badge bg-warning text-dark fw-bold">🏆 Champion</span>
    }
    if (position === 2) {
      return <span className="badge bg-info text-dark fw-bold">🥈 Runner-up</span>
    }
    if (position <= 4) {
      return <span className="badge bg-success fw-bold">✅ Qualified</span>
    }
    return <span className="badge bg-secondary">❌ Eliminated</span>
  }

  const getTeamInfo = (teamName) => {
    const teamData = {
      'Gujarat Titans': { code: 'GT', color: '#1e3a8a', logo: '🦁' },
      'Rajasthan Royals': { code: 'RR', color: '#ec4899', logo: '👑' },
      'Lucknow Super Giants': { code: 'LSG', color: '#0ea5e9', logo: '⚡' },
      'Royal Challengers Bangalore': { code: 'RCB', color: '#dc2626', logo: '🔥' },
      'Delhi Capitals': { code: 'DC', color: '#1d4ed8', logo: '🏛️' },
      'Punjab Kings': { code: 'PBKS', color: '#f59e0b', logo: '🦁' },
      'Kolkata Knight Riders': { code: 'KKR', color: '#7c3aed', logo: '⚔️' },
      'Sunrisers Hyderabad': { code: 'SRH', color: '#ea580c', logo: '☀️' },
      'Chennai Super Kings': { code: 'CSK', color: '#eab308', logo: '🦁' },
      'Mumbai Indians': { code: 'MI', color: '#1e40af', logo: '🔱' }
    }

    return teamData[teamName] || { code: teamName.substring(0, 3).toUpperCase(), color: '#6b7280', logo: '🏏' }
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-content">
          <div className="cricket-ball">🏏</div>
          <div className="loading-spinner"></div>
          <h3 className="mt-3 text-white">Loading IPL 2022 Points Table...</h3>
          <p className="text-light">Fetching latest team standings</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-container">
        <div className="error-content">
          <div className="error-icon">⚠️</div>
          <h3 className="text-white mb-3">Oops! Something went wrong</h3>
          <p className="text-light mb-4">Failed to load IPL data: {error}</p>
          <button className="btn btn-outline-light btn-lg" onClick={fetchIPLData}>
            <i className="bi bi-arrow-clockwise me-2"></i>
            Try Again
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="cricket-elements">
          <div className="cricket-ball-bg">🏏</div>
          <div className="cricket-ball-bg">🏏</div>
          <div className="cricket-ball-bg">🏏</div>
        </div>
      </div>

      <div className="container-fluid px-3 py-4">
        {/* Header Section */}
        <div className="header-section text-center mb-5">
          <div className="ipl-logo mb-3">
            <span className="logo-text">IPL</span>
            <span className="season-text">2022</span>
          </div>
          <h1 className="main-title">
            <span className="title-gradient">Points Table</span>
          </h1>
          <p className="subtitle">Indian Premier League • Season 15</p>
          <div className="header-stats">
            <div className="stat-item">
              <span className="stat-number">{teams.length}</span>
              <span className="stat-label">Teams</span>
            </div>
            <div className="stat-divider">•</div>
            <div className="stat-item">
              <span className="stat-number">74</span>
              <span className="stat-label">Matches</span>
            </div>
            <div className="stat-divider">•</div>
            <div className="stat-item">
              <span className="stat-number">4</span>
              <span className="stat-label">Playoff Spots</span>
            </div>
          </div>
        </div>

        {/* Main Points Table */}
        <div className="row justify-content-center">
          <div className="col-12 col-xl-10">
            <div className="points-table-card">
              <div className="table-header">
                <h3 className="table-title">
                  <i className="bi bi-trophy-fill me-2"></i>
                  Team Standings
                </h3>
                <div className="sort-indicator">
                  <i className="bi bi-sort-down me-1"></i>
                  Sorted by Points
                </div>
              </div>

              <div className="table-container">
                <div className="table-responsive">
                  <table className="points-table">
                    <thead>
                      <tr>
                        <th className="pos-col">Pos</th>
                        <th className="team-col">Team</th>
                        <th className="stat-col">M</th>
                        <th className="stat-col">W</th>
                        <th className="stat-col">L</th>
                        <th className="stat-col">Pts</th>
                        <th className="stat-col">NRR</th>
                        <th className="status-col">Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teams.map((team, index) => {
                        const position = index + 1
                        const teamInfo = getTeamInfo(team.Team)

                        return (
                          <tr key={team.id || index} className={`team-row ${getPositionStyle(position)}`}>
                            <td className="position-cell">
                              <div className="position-number">
                                {position}
                              </div>
                            </td>
                            <td className="team-cell">
                              <div className="team-info">
                                <div className="team-logo" style={{ backgroundColor: teamInfo.color }}>
                                  <span className="team-emoji">{teamInfo.logo}</span>
                                  <span className="team-code">{teamInfo.code}</span>
                                </div>
                                <div className="team-details">
                                  <div className="team-name">{team.Team}</div>
                                  <div className="team-subtitle">
                                    {position <= 4 ? 'Playoff Team' : 'League Stage'}
                                  </div>
                                </div>
                              </div>
                            </td>
                            <td className="stat-cell">
                              <span className="stat-value">{team.Matches}</span>
                            </td>
                            <td className="stat-cell">
                              <span className="stat-value win-stat">{team.Won}</span>
                            </td>
                            <td className="stat-cell">
                              <span className="stat-value loss-stat">{team.Lost}</span>
                            </td>
                            <td className="stat-cell">
                              <div className="points-badge">
                                {team.Points}
                              </div>
                            </td>
                            <td className="stat-cell">
                              <span className={`nrr-value ${parseFloat(team.NRR) >= 0 ? 'positive' : 'negative'}`}>
                                {parseFloat(team.NRR) >= 0 ? '+' : ''}{team.NRR}
                              </span>
                            </td>
                            <td className="status-cell">
                              {getQualificationBadge(position)}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="table-footer">
                <div className="footer-info">
                  <div className="info-item">
                    <i className="bi bi-info-circle me-1"></i>
                    Top 4 teams advance to playoffs
                  </div>
                  <div className="info-item">
                    <i className="bi bi-calendar-event me-1"></i>
                    Updated: Season 2022 Final
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Section */}
        <div className="row mt-5">
          <div className="col-12">
            <div className="stats-section">
              <h4 className="stats-title text-center mb-4">Season Highlights</h4>
              <div className="row g-4">
                <div className="col-md-3 col-sm-6">
                  <div className="stat-card champion-card">
                    <div className="stat-icon">🏆</div>
                    <div className="stat-content">
                      <h5>Champions</h5>
                      <p>{teams.length > 0 ? teams[0]?.Team : 'Loading...'}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="stat-card points-card">
                    <div className="stat-icon">📊</div>
                    <div className="stat-content">
                      <h5>Highest Points</h5>
                      <p>{teams.length > 0 ? Math.max(...teams.map(t => parseInt(t.Points))) : 0}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="stat-card nrr-card">
                    <div className="stat-icon">📈</div>
                    <div className="stat-content">
                      <h5>Best NRR</h5>
                      <p>+{teams.length > 0 ? Math.max(...teams.map(t => parseFloat(t.NRR))).toFixed(3) : 0}</p>
                    </div>
                  </div>
                </div>
                <div className="col-md-3 col-sm-6">
                  <div className="stat-card matches-card">
                    <div className="stat-icon">🏏</div>
                    <div className="stat-content">
                      <h5>Total Matches</h5>
                      <p>{teams.length > 0 ? teams.reduce((sum, team) => sum + parseInt(team.Matches), 0) / 2 : 0}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
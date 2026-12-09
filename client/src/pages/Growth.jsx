import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getWeeklyAnalytics } from '../api/habits'
import StatCard from '../components/StatCard'
import ProgressBar from '../components/ProgressBar'

// Get today's date using the computer's local date
function getTodayDate() {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}


function formatDay(date) {
  return new Date(`${date}T00:00:00`).toLocaleDateString(
    'en-US',
    { weekday: 'short' }
  )
}

function Growth() {

  // Store the analytics received from the backend
  const [analytics, setAnalytics] = useState(null)

  // Track loading and errors
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Retrieve weekly analytics when the page opens
  useEffect(() => {

    async function loadAnalytics() {
      try {
        const data = await getWeeklyAnalytics(getTodayDate())

        setAnalytics(data)

      } catch (error) {
        setError(error.message)

      } finally {
        setLoading(false)
      }
    }

    loadAnalytics()

  }, [])

  return (
    <div className="page-content">

      {/* Page introduction */}
      <section className="page-intro">

        <p className="eyebrow">YOUR PERSONAL JOURNEY</p>

        <h1 className="page-title">
          Your growth is <span>worth celebrating.</span>
        </h1>

        <p className="welcome-description">
          Every small action contributes to something bigger.
          Take a look at your progress and keep moving forward.
        </p>

      </section>

      {/* Loading message */}
      {loading && (
        <div className="empty-state">
          <p>Loading your weekly growth...</p>
        </div>
      )}

      {/* Error message */}
      {!loading && error && (
        <div className="empty-state">
          <p className="error-message">{error}</p>
        </div>
      )}

      {/* Display analytics after successful retrieval */}
      {!loading && !error && analytics && (
        <>

          {/* Weekly overview */}
          <section className="growth-stats">

            <StatCard
              className="growth-stat-card"
              icon="◉"
              label="WEEKLY COMPLETION"
              value={`${analytics.completionRate}%`}
              description="Your weekly consistency"
            />

            <StatCard
              className="growth-stat-card"
              icon="✳"
              label="ACTIVE HABITS"
              value={analytics.totalHabits}
              description="Habits in your routine"
            />

            <StatCard
              className="growth-stat-card"
              icon="↗"
              label="WEEKLY CHECK-INS"
              value={analytics.totalCompletionsThisWeek}
              description="Completed habit activities"
            />

          </section>

          {/* Weekly progress chart */}
          <section className="analytics-card">

            <div className="analytics-heading">

              <div>
                <p className="eyebrow">YOUR CONSISTENCY</p>
                <h2>Seven days of progress.</h2>
              </div>

              <span className="analytics-badge">
                WEEKLY OVERVIEW
              </span>

            </div>

            <div className="weekly-chart">

              {analytics.daily.map((item) => (
                <ProgressBar
                  key={item.date}
                  day={formatDay(item.date)}
                  percentage={item.completionRate}
                />
              ))}

            </div>

            <p className="chart-description">
              Your daily habit completion over the last seven days.
            </p>

          </section>

          {/* Habit streaks */}
          <section className="streak-section">

            <div className="analytics-heading">

              <div>
                <p className="eyebrow">KEEP YOUR MOMENTUM</p>
                <h2>Your habit streaks.</h2>
              </div>

            </div>

            <div className="streak-grid">

              <article className="streak-card">
                <span className="streak-icon">✦</span>

                <p>CURRENT STREAK</p>

                <strong>
                  {analytics.longestCurrentStreak} days
                </strong>

                <small>
                  Your highest active habit streak
                </small>

              </article>

              <article className="streak-card">
                <span className="streak-icon">♛</span>

                <p>BEST STREAK</p>

                <strong>
                  {analytics.longestBestStreak} days
                </strong>

                <small>
                  Your longest historical habit streak
                </small>

              </article>

            </div>

          </section>

          {/* Individual habit streaks */}
          <section className="streak-section">

            <div className="analytics-heading">
              <div>
                <p className="eyebrow">YOUR DAILY ROUTINES</p>
                <h2>Progress by habit.</h2>
              </div>
            </div>

            <div className="habit-list">

              {analytics.habits.map((habit) => (
                <article className="habit-item" key={habit.id}>

                  <div className="habit-information">
                    <div className="habit-icon">✦</div>

                    <div>
                      <h3>{habit.name}</h3>

                      <p>
                        {habit.totalCheckIns} total check-ins
                      </p>
                    </div>
                  </div>

                  <div className="habit-streak-details">
                    <span>
                      Current: {habit.currentStreak} days
                    </span>

                    <span>
                      Best: {habit.bestStreak} days
                    </span>
                  </div>

                </article>
              ))}

            </div>

          </section>

        </>
      )}

      {/* Motivational reminder */}
      <section className="growth-preview">

        <div>
          <p className="eyebrow">A NOTE FOR YOUR JOURNEY</p>

          <h2>Progress over perfection.</h2>

          <p>
            Building better habits takes time.
            Celebrate your small wins, learn from each day,
            and remember that every step matters.
          </p>

          <Link to="/" className="back-link">
            ← Return to Your Day
          </Link>
        </div>

        <span className="growth-symbol">✧</span>

      </section>

    </div>
  )
}

export default Growth
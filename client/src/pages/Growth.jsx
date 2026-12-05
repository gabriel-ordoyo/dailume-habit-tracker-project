import { Link } from 'react-router-dom'

function Growth() {
  const weeklyProgress = [
    { day: 'Saturday', percentage: 0 },
    { day: 'Sunday', percentage: 0 },
    { day: 'Monday', percentage: 0 },
    { day: 'Tuesday', percentage: 0 },
    { day: 'Wednesday', percentage: 0 },
    { day: 'Thursday', percentage: 0 },
    { day: 'Friday', percentage: 0 },
  ]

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

      {/* Weekly overview */}
      <section className="growth-stats">

        <article className="growth-stat-card">
          <span className="stat-icon">◉</span>
          <p>WEEKLY COMPLETION</p>
          <strong>0%</strong>
          <small>Your weekly consistency</small>
        </article>

        <article className="growth-stat-card">
          <span className="stat-icon">✳</span>
          <p>ACTIVE HABITS</p>
          <strong>0</strong>
          <small>Habits in your routine</small>
        </article>

        <article className="growth-stat-card">
          <span className="stat-icon">↗</span>
          <p>WEEKLY CHECK-INS</p>
          <strong>0</strong>
          <small>Completed habit activities</small>
        </article>

      </section>

      {/* Weekly chart */}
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

          {weeklyProgress.map((item) => (
            <div className="chart-column" key={item.day}>

              <div className="chart-bar-area">

                <div
                  className="chart-bar"
                  style={{
                    height: `${item.percentage}%`,
                  }}
                  title={`${item.percentage}% completed`}
                ></div>

              </div>

              <span className="chart-day">
                {item.day.substring(0, 3)}
              </span>

            </div>
          ))}

        </div>

        <p className="chart-description">
          Your daily habit completion will appear here
          as you build your routine.
        </p>

      </section>

      {/* Streaks */}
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
            <strong>0 days</strong>
            <small>Start building your consistency</small>
          </article>

          <article className="streak-card">
            <span className="streak-icon">♛</span>
            <p>BEST STREAK</p>
            <strong>0 days</strong>
            <small>Your personal record</small>
          </article>

        </div>

      </section>

      {/* Empty growth message */}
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
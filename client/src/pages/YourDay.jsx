import { Link } from 'react-router-dom'

function YourDay() {
  return (
    <div className="page-content">

      {/* Welcome section */}
      <section className="welcome-section">
        <div>
          <p className="eyebrow">WELCOME TO DAILUME</p>

          <h1>
            Make room for <span>growth.</span>
          </h1>

          <p className="welcome-description">
            Every day is another opportunity to become
            the person you want to be.
          </p>
        </div>

        <div className="focus-card">
          <span>TODAY'S FOCUS</span>
          <strong>Start small.</strong>
          <p>One meaningful action at a time.</p>
        </div>
      </section>

      {/* Welcome banner */}
      <section className="hero-card">
        <div className="hero-copy">
          <span className="hero-label">
            YOUR DAY, INTENTIONALLY
          </span>

          <h2>
            Progress isn't built in a day.
            It's built <em>day by day.</em>
          </h2>

          <p>
            Build positive routines, celebrate your small
            wins, and keep moving toward a better you.
          </p>

        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="art-orbit orbit-one"></div>
          <div className="art-orbit orbit-two"></div>
          <div className="art-sun">✦</div>
          <div className="art-caption">
            GROW AT YOUR OWN PACE
          </div>
        </div>
      </section>

      {/* Summary cards */}
      <section className="stats-grid">

        <article className="stat-card">
          <span className="stat-icon">✳</span>
          <p>HABITS CREATED</p>
          <strong>0</strong>
          <small>Your journey starts here</small>
        </article>

        <article className="stat-card">
          <span className="stat-icon">◉</span>
          <p>TODAY'S PROGRESS</p>
          <strong>0%</strong>
          <small>Every small win counts</small>
        </article>

        <article className="stat-card">
          <span className="stat-icon">↗</span>
          <p>CURRENT MOMENTUM</p>
          <strong>Start today</strong>
          <small>Consistency takes practice</small>
        </article>

      </section>

      {/* Daily habits */}
      <section className="content-section">

        <div className="section-heading">
          <div>
            <p className="eyebrow">YOUR DAILY ROUTINE</p>
            <h2>Small actions, big change.</h2>
          </div>

          <span className="section-caption">
            YOUR HABITS
          </span>
        </div>

        <div className="empty-state">
          <div className="empty-icon">✦</div>

          <h3>Your habit journey starts here.</h3>

          <p>
            Think of one small thing you'd like to improve.
            We'll help you turn it into a daily habit.
          </p>

          <Link to="/habits" className="primary-button">
            Create your first habit →
          </Link>

          <div className="empty-note">
            YOUR NEXT CHAPTER STARTS WITH ONE STEP
          </div>
        </div>

      </section>

      {/* Growth preview */}
      <section className="growth-preview">
        <div>
          <p className="eyebrow">YOUR PERSONAL JOURNEY</p>

          <h2>Your growth is worth celebrating.</h2>

          <p>
            As you build your habits, your weekly progress
            and consistency insights will appear here.
          </p>
        </div>

        <span className="growth-symbol">✧</span>
      </section>

      {/* Footer */}
      <footer className="footer">
        <span>dailume.</span>
        <p>Grow into who you want to be.</p>
      </footer>

    </div>
  )
}
export default YourDay
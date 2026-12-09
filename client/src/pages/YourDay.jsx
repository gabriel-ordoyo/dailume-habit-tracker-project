import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getHabits } from '../api/habits'
import StatCard from '../components/StatCard'
import HabitCard from '../components/HabitCard'

function getTodayDate() {
  const today = new Date()

  const year = today.getFullYear()
  const month = String(today.getMonth() + 1).padStart(2, '0')
  const day = String(today.getDate()).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function YourDay() {
  const [habits, setHabits] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
  async function loadHabits() {
    try {
      const data = await getHabits()

      setHabits(data)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  loadHabits()
}, [])


const todayDate = getTodayDate()


const completedToday = habits.filter((habit) =>
  (habit.completedDates || []).includes(todayDate)
).length

// Calculate today's completion percentage
const todayProgress = habits.length === 0
  ? 0
  : Math.round((completedToday / habits.length) * 100)

// Update the habit displayed in the dashboard
function handleHabitUpdated(updatedHabit) {
  setHabits((currentHabits) =>
    currentHabits.map((habit) =>
      habit._id === updatedHabit._id
        ? updatedHabit
        : habit
    )
  )
}

// Remove the deleted habit from the dashboard
function handleHabitDeleted(deletedHabitId) {
  setHabits((currentHabits) =>
    currentHabits.filter(
      (habit) => habit._id !== deletedHabitId
    )
  )
}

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

  <StatCard
    icon="✳"
    label="HABITS CREATED"
    value={habits.length}
    description="Habits in your routine"
  />

  <StatCard
    icon="◉"
    label="TODAY'S PROGRESS"
    value={`${todayProgress}%`}
    description={`${completedToday} of ${habits.length} habits completed`}
  />

  <StatCard
    icon="↗"
    label="CURRENT MOMENTUM"
    value={completedToday}
    description="Habits completed today"
  />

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

        
{loading ? (
  <div className="empty-state">
    <p>Loading your habits...</p>
  </div>
) : error ? (
  <div className="empty-state">
    <p className="error-message">{error}</p>
  </div>
) : habits.length === 0 ? (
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
) : (
  <div className="habit-list">
  {habits.map((habit) => (
    <HabitCard
      key={habit._id}
      habit={habit}
      onUpdate={handleHabitUpdated}
      onDelete={handleHabitDeleted}
    />
  ))}
</div>
)}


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
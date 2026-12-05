import { useState } from 'react'
import { Link } from 'react-router-dom'

function AddHabit() {
  const [habitName, setHabitName] = useState('')
  const [previewName, setPreviewName] = useState('')

  // Suggested habits
  const suggestions = [
    'Read for 15 minutes',
    'Exercise for 30 minutes',
    'Drink 8 glasses of water',
    'Study for one hour',
  ]

  
  function handleSubmit(event) {
    event.preventDefault()

    const trimmedName = habitName.trim()

    if (!trimmedName) {
      return
    }

    setPreviewName(trimmedName)
  }

  
  function chooseSuggestion(suggestion) {
    setHabitName(suggestion)
    setPreviewName('')
  }

  return (
    <div className="page-content">

      {/* Page introduction */}
      <section className="page-intro">

        <Link to="/" className="back-link">
          ← Back to Your Day
        </Link>

        <p className="eyebrow">BUILD YOUR ROUTINE</p>

        <h1 className="page-title">
          Build a habit that <span>moves you forward.</span>
        </h1>

        <p className="welcome-description">
          Meaningful change begins with small actions.
          Choose one habit you'd like to bring into your
          everyday life.
        </p>

      </section>

      {/* Habit creation form */}
      <section className="habit-form-card">

        <div className="form-heading">
          <span className="stat-icon">✦</span>
          <h2>Create a new habit</h2>
          <p>Start with one small commitment to yourself.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label htmlFor="habitName">
              What habit would you like to build?
            </label>

            <input
              type="text"
              id="habitName"
              value={habitName}
              onChange={(event) => {
                setHabitName(event.target.value)
                setPreviewName('')
              }}
              placeholder="e.g. Read for 15 minutes"
              maxLength={60}
              required
            />

            <small>
              Keep it simple, specific, and achievable.
            </small>

          </div>

          {/* Suggested habits */}
          <div className="suggestion-section">

            <label>NEED SOME INSPIRATION?</label>

            <div className="suggestion-list">
              {suggestions.map((suggestion) => (
                <button
                  key={suggestion}
                  type="button"
                  className="suggestion-button"
                  onClick={() => chooseSuggestion(suggestion)}
                >
                  + {suggestion}
                </button>
              ))}
            </div>

          </div>

          <button type="submit" className="form-submit">
            Preview my habit →
          </button>

        </form>

        {/* Temporary habit preview */}
        {previewName && (
          <div className="preview-message" aria-live="polite">
            <span>✦</span>

            <div>
              <strong>{previewName}</strong>

              <p>
                Your new habit is ready for the next step!
                Database saving will be connected later.
              </p>
            </div>
          </div>
        )}

      </section>

      {/* Motivational reminder */}
      <section className="growth-preview">
        <div>
          <p className="eyebrow">A REMINDER FOR YOU</p>

          <h2>Start small. Stay consistent.</h2>

          <p>
            You don't have to change everything today.
            Just start with one thing that matters.
          </p>
        </div>

        <span className="growth-symbol">✧</span>
      </section>

    </div>
  )
}
export default AddHabit
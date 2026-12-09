import { useState } from 'react'
import { updateHabit } from '../api/habits'

function HabitCard({ habit, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [habitName, setHabitName] = useState(habit.name)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')

  // Save the updated habit name
  async function handleSave(event) {
    event.preventDefault()

    const trimmedName = habitName.trim()

    if (!trimmedName) {
      setError('Please enter a habit name.')
      return
    }

    try {
      setIsSaving(true)
      setError('')

      const updatedHabit = await updateHabit(
        habit._id,
        trimmedName
      )

      onUpdate(updatedHabit)
      setIsEditing(false)

    } catch (error) {
      setError(error.message)
    } finally {
      setIsSaving(false)
    }
  }

  // Cancel editing and restore original name
  function handleCancel() {
    setHabitName(habit.name)
    setError('')
    setIsEditing(false)
  }

  return (
    <article className="habit-item">

      {isEditing ? (

        <form className="habit-edit-form" onSubmit={handleSave}>

          <div className="habit-edit-fields">
            <label htmlFor={`habit-${habit._id}`}>
              Habit name
            </label>

            <input
              type="text"
              id={`habit-${habit._id}`}
              value={habitName}
              onChange={(event) => setHabitName(event.target.value)}
              maxLength={60}
              required
            />
          </div>

          <div className="habit-actions">

            <button
              type="submit"
              className="habit-action-button save-button"
              disabled={isSaving}
            >
              {isSaving ? 'Saving...' : 'Save'}
            </button>

            <button
              type="button"
              className="habit-action-button cancel-button"
              onClick={handleCancel}
              disabled={isSaving}
            >
              Cancel
            </button>

          </div>

          {error && (
            <p className="error-message">{error}</p>
          )}

        </form>

      ) : (

        <>
          <div className="habit-information">

            <div className="habit-icon">✦</div>

            <div>
              <h3>{habit.name}</h3>

              <p>
                {habit.completedDates.length} total check-ins
              </p>
            </div>

          </div>

          <div className="habit-actions">

            <span className="habit-status">ACTIVE</span>

            <button
              type="button"
              className="habit-action-button"
              onClick={() => {
                setHabitName(habit.name)
                setError('')
                setIsEditing(true)
              }}
            >
              Edit
            </button>

          </div>
        </>

      )}

    </article>
  )
}
export default HabitCard
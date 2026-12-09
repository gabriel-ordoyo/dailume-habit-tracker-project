function HabitCard({ habit }) {
  return (
    <article className="habit-item">

      <div className="habit-information">

        <div className="habit-icon">
          ✦
        </div>

        <div>
          <h3>{habit.name}</h3>

          <p>
            {habit.completedDates.length} total check-ins
          </p>
        </div>

      </div>

      <div className="habit-status">
        ACTIVE
      </div>

    </article>
  )
}
export default HabitCard
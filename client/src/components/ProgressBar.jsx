function ProgressBar({ day, percentage }) {
  return (
    <div className="chart-column">

      <div className="chart-bar-area">

        <div
          className="chart-bar"
          style={{
            height: `${percentage}%`,
          }}
          title={`${percentage}% completed`}
        ></div>

      </div>

      <span className="chart-day">
        {day.substring(0, 3)}
      </span>

    </div>
  )
}
export default ProgressBar

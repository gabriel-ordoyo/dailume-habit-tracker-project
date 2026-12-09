function StatCard({ icon, label, value, description, className = 'stat-card' }) {
  return (
    <article className={className}>
      <span className="stat-icon">{icon}</span>
      <p>{label}</p>
      <strong>{value}</strong>
      <small>{description}</small>
    </article>
  )
}
export default StatCard

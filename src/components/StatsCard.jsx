export default function StatsCard({ title, count, change, severity }) {
  return (
    <div className={`stats-card ${severity}`}>
      <h4 className="stats-title">{title}</h4>
      <div className="stats-count">{count}</div>
      <p className="stats-change">{change}</p>
    </div>
  )
}
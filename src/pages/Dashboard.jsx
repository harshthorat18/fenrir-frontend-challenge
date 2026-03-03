import AppLayout from "../layout/AppLayout"
import StatsCard from "../components/StatsCard"
import mockScans from "../data/mockScans"
import StatusChip from "../components/StatusChip"
import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const navigate = useNavigate()

  return (
    <AppLayout>

      {/* Org Bar */}
      <div className="org-bar">
        <div className="org-info">
          <span>Org: Project X</span>
          <span>Owner: Nammagiri</span>
          <span>Total Scans: 100</span>
          <span>Scheduled: 1000</span>
          <span>Rescans: 100</span>
          <span>Failed Scans: 100</span>
        </div>
        <div className="org-time">
          10 mins ago
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <StatsCard
          title="Critical Severity"
          count="86"
          change="+2% increase than yesterday"
          severity="critical"
        />
        <StatsCard
          title="High Severity"
          count="16"
          change="+0.9% increase than yesterday"
          severity="high"
        />
        <StatsCard
          title="Medium Severity"
          count="26"
          change="-0.9% decrease than yesterday"
          severity="medium"
        />
        <StatsCard
          title="Low Severity"
          count="16"
          change="+0.9% increase than yesterday"
          severity="low"
        />
      </div>

      {/* Table Section */}
      <div className="table-container">

        <div className="table-toolbar">
          <input placeholder="Search scans by name or type..." />
          <button>Filter</button>
          <button>Column</button>
          <button className="new-btn">New Scan</button>
        </div>

        <table className="scan-table">
          <thead>
            <tr>
              <th>Scan Name</th>
              <th>Type</th>
              <th>Status</th>
              <th>Progress</th>
              <th>Vulnerabilities</th>
              <th>Last Scan</th>
            </tr>
          </thead>

          <tbody>
            {mockScans.map(scan => (
              <tr key={scan.id} onClick={() => navigate(`/scan/${scan.id}`)}>
                <td>{scan.name}</td>
                <td>{scan.type}</td>
                <td>
                  <StatusChip status={scan.status} />
                </td>
                <td>{scan.progress}%</td>
                <td className="vuln-cell">
                  <span className="vuln critical">{scan.vulnerabilities.critical}</span>
                  <span className="vuln high">{scan.vulnerabilities.high}</span>
                  <span className="vuln medium">{scan.vulnerabilities.medium}</span>
                  <span className="vuln low">{scan.vulnerabilities.low}</span>
                </td>
                <td>{scan.lastScan}</td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>

    </AppLayout>
  )
}
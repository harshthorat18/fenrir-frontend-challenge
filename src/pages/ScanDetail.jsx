import { useParams } from "react-router-dom"
import AppLayout from "../layout/AppLayout"
import mockScans from "../data/mockScans"
import { useState } from "react"

export default function ScanDetail() {
  const { id } = useParams()
  const [activeTab, setActiveTab] = useState("activity")

  const scan = mockScans.find(s => s.id.toString() === id)

  if (!scan) {
    return (
      <AppLayout>
        <h2>Scan Not Found</h2>
      </AppLayout>
    )
  }

return (
  <AppLayout>
    <div className="active-scan-container">

      {/* Top Section */}
      <div className="scan-top">
<div className="progress-section">
  <div className="circle-wrapper">
    <svg className="progress-ring" width="120" height="120">
      <circle
        className="progress-bg"
        cx="60"
        cy="60"
        r="50"
        strokeWidth="8"
        fill="transparent"
      />
      <circle
        className="progress-value"
        cx="60"
        cy="60"
        r="50"
        strokeWidth="8"
        fill="transparent"
        strokeDasharray={2 * Math.PI * 50}
        strokeDashoffset={2 * Math.PI * 50}
      />
    </svg>

    <div className="circle-label">
      <strong>0%</strong>
      <span>In Progress</span>
    </div>
  </div>
</div>

<div className="step-tracker">
  {["Spidering", "Mapping", "Testing", "Validating", "Reporting"].map((step, index) => (
    <div
      key={step}
      className={`step-item ${index === 0 ? "active" : ""}`}
    >
      <div className="step-dot" />
      <span>{step}</span>
    </div>
  ))}
</div>
      </div>

      {/* Metadata */}
<div className="scan-meta">
  <div className="meta-item">
    <span className="meta-label">Scan Type</span>
    <span className="meta-value">Full Deep Scan</span>
  </div>

  <div className="meta-item">
    <span className="meta-label">Targets</span>
    <span className="meta-value">12 URLs</span>
  </div>

  <div className="meta-item">
    <span className="meta-label">Started At</span>
    <span className="meta-value">10:42 AM</span>
  </div>

  <div className="meta-item">
    <span className="meta-label">Credentials</span>
    <span className="meta-value">2 Active</span>
  </div>

  <div className="meta-item">
    <span className="meta-label">Files</span>
    <span className="meta-value">8 Uploaded</span>
  </div>

  <div className="meta-item">
    <span className="meta-label">Checklists</span>
    <span className="meta-value">5 Enabled</span>
  </div>
</div>

      {/* Main Body */}
<div className="console-panel">

  <div className="console-tabs">
    <button
      className={`tab ${activeTab === "activity" ? "active" : ""}`}
      onClick={() => setActiveTab("activity")}
    >
      Activity Log
    </button>

    <button
      className={`tab ${activeTab === "verification" ? "active" : ""}`}
      onClick={() => setActiveTab("verification")}
    >
      Verification Loops
    </button>
  </div>

  <div className="console-content">

    {activeTab === "activity" && (
      <>
        <div className="log-line">
          <span className="timestamp">[10:42:01]</span>
          Spidering target https://example.com
        </div>

        <div className="log-line warning">
          <span className="timestamp">[10:42:07]</span>
          Potential SQL injection detected
        </div>
      </>
    )}

    {activeTab === "verification" && (
      <>
        <div className="log-line">
          <span className="timestamp">[10:45:12]</span>
          Verifying payload execution...
        </div>

        <div className="log-line success">
          <span className="timestamp">[10:45:18]</span>
          Exploit confirmed
        </div>
      </>
    )}

  </div>

</div>

      {/* Bottom Status Bar */}
      <div className="scan-status-bar">
        Status Bar
      </div>

    </div>
  </AppLayout>
)
}
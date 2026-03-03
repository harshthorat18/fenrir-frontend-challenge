import { useTheme } from "../context/ThemeContext"
import { NavLink } from "react-router-dom"

export default function AppLayout({ children }) {
  const { toggleTheme } = useTheme()

  return (
    <div className="app-layout">

      <div className="sidebar">
        <h2 className="logo">aps</h2>

        <nav className="nav">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/dashboard">Projects</NavLink>
          <NavLink to="/dashboard">Scans</NavLink>
          <NavLink to="/dashboard">Schedule</NavLink>
          <NavLink to="/dashboard">Notifications</NavLink>
          <NavLink to="/dashboard">Settings</NavLink>
          <NavLink to="/dashboard">Support</NavLink>
        </nav>

        <div className="profile">
          <p>admin@edu.com</p>
          <small>Security Lead</small>
        </div>

        <button className="theme-btn" onClick={toggleTheme}>
          Toggle Theme
        </button>
      </div>

      <div className="main-content">
        {children}
      </div>

    </div>
  )
}
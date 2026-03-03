import { useNavigate } from "react-router-dom"
import { useTheme } from "../context/ThemeContext"



export default function Login() {
  const navigate = useNavigate()
  const { theme, toggleTheme } = useTheme()

  const handleSubmit = (e) => {
    e.preventDefault()
    navigate("/dashboard")
  }

  return (
   <div className={`login-container ${theme}`}>

      {/* Left Panel */}
      <div className="login-left">
  <div className="theme-toggle-wrapper">
    <button onClick={toggleTheme} className="theme-btn">
      Toggle Theme
    </button>
  </div>

  <div className="login-brand">
          <h1>Fenrir Security</h1>
          <p>Autonomous AI-powered security scanning platform</p>

          <ul>
            <li>✔ Real-time vulnerability detection</li>
            <li>✔ Automated exploit validation</li>
            <li>✔ Continuous monitoring</li>
            <li>✔ Enterprise-grade reporting</li>
          </ul>
        </div>
      </div>

      {/* Right Panel */}
      <div className="login-right">
        <form className="login-card" onSubmit={handleSubmit}>
          <h2>Create Account</h2>

          <div className="form-row">
            <input type="text" placeholder="First Name" required />
            <input type="text" placeholder="Last Name" required />
          </div>

          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />

          <label className="checkbox-row">
            <input type="checkbox" required />
            <span>I agree to the Terms and Privacy Policy</span>
          </label>

          <button type="submit" className="primary-btn">
            Create Account
          </button>

          <div className="divider">OR</div>

          <div className="social-row">
            <button type="button" className="social-btn">Apple</button>
            <button type="button" className="social-btn">Google</button>
            <button type="button" className="social-btn">Meta</button>
          </div>

        </form>
      </div>

    </div>
  )
}
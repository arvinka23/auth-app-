import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from './AuthContext'
import './Header.css'

export default function Header() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout(e) {
    e.preventDefault()
    await logout()
    navigate('/')
  }

  return (
    <header className="header">
      <Link to="/" className="header-link">
        Home
      </Link>
      <div className="header-right">
        {user ? (
          <>
            <span className="header-name">{user.name}</span>
            <Link to="/main" className="header-link">
              Main
            </Link>
            <Link to="/" className="header-link" onClick={handleLogout}>
              Logout
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="header-link">
              Login
            </Link>
            <Link to="/register" className="header-link">
              Register
            </Link>
          </>
        )}
      </div>
    </header>
  )
}

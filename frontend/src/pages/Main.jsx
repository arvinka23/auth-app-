import { useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import './Main.css'

export default function Main() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  async function handleLogout() {
    await logout()
    navigate('/')
  }

  return (
    <div className="page main-page">
      <h1>Main page</h1>
      <p className="main-greeting">
        Hello, <strong>{user?.name}</strong>.
      </p>
      <button type="button" className="main-logout" onClick={handleLogout}>
        Logout
      </button>
    </div>
  )
}

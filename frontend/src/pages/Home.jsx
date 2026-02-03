import { Link } from 'react-router-dom'
import { useAuth } from '../AuthContext'
import './Home.css'

export default function Home() {
  const { user } = useAuth()

  return (
    <div className="page home-page">
      <h1>Welcome</h1>
      {user ? (
        <p>
          You are logged in as <strong>{user.name}</strong>.{' '}
          <Link to="/main">Go to main page</Link>.
        </p>
      ) : (
        <p>
          You are not logged in. <Link to="/login">Login</Link> or{' '}
          <Link to="/register">Register</Link>.
        </p>
      )}
    </div>
  )
}

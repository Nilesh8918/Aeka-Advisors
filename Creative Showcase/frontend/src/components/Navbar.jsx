
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="flex justify-between px-8 py-4 bg-slate-900">
      <h1 className="font-bold text-xl">Creative Showcase</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Signup</Link>
      </div>
    </nav>
  )
}

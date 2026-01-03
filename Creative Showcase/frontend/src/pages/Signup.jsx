import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { registerUser } from '../services/api'

export default function Signup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const submit = async () => {
    if (!form.username || !form.email || !form.password) {
      setError('All fields are required')
      return
    }

    try {
      setLoading(true)
      setError('')

      await registerUser(form)

      navigate('/login')
    } catch (err) {
      setError(
        err.response?.data?.message || 'Signup failed. Try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-start justify-center bg-slate-950 pt-24">
      <div className="bg-slate-900 p-8 rounded-xl w-96 shadow-xl">
        <h2 className="text-white text-2xl font-semibold mb-6 text-center">
          Create Account
        </h2>

        {error && (
          <p className="text-red-400 text-sm mb-4 text-center">
            {error}
          </p>
        )}

        <input
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          className="w-full p-2 mb-3 bg-slate-800 text-white placeholder-gray-400 rounded outline-none focus:ring-2 focus:ring-pink-500"
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 mb-3 bg-slate-800 text-white placeholder-gray-400 rounded outline-none focus:ring-2 focus:ring-pink-500"
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          className="w-full p-2 mb-5 bg-slate-800 text-white placeholder-gray-400 rounded outline-none focus:ring-2 focus:ring-pink-500"
        />

        <button
          onClick={submit}
          disabled={loading}
          className="w-full bg-pink-600 hover:bg-pink-700 text-white p-2 rounded transition disabled:opacity-50"
        >
          {loading ? 'Creating account...' : 'Signup'}
        </button>
      </div>
    </div>
  )
}

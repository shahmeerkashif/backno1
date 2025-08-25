import { useState } from 'react'
import { api, setAdminToken } from '../api/http'

export default function AdminLogin() {
  const [email, setEmail] = useState('admin@onyx.local')
  const [password, setPassword] = useState('password123')
  const [error, setError] = useState('')

  function submit(e) {
    e.preventDefault()
    api.post('/auth/login', { email, password }).then((res)=> {
      setAdminToken(res.data.token)
      window.location.href = '/admin'
    }).catch(()=> setError('Invalid credentials'))
  }

  return (
    <div className="min-h-screen grid place-items-center">
      <form onSubmit={submit} className="border p-6 w-80 space-y-3">
        <h1 className="text-lg font-semibold">Admin Login</h1>
        <input className="border px-3 py-2 w-full" placeholder="Email" value={email} onChange={(e)=> setEmail(e.target.value)} />
        <input className="border px-3 py-2 w-full" placeholder="Password" type="password" value={password} onChange={(e)=> setPassword(e.target.value)} />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="w-full px-4 py-2 bg-black text-white">Login</button>
      </form>
    </div>
  )
}


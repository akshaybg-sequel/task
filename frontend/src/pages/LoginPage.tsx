import { useState } from 'react'
import { useNavigate } from 'react-router'
import { login } from '../api/auth'
import { toErrorMessage } from '../api/client'
import { saveToken } from '../api/token'
import LoginForm from '../components/organisms/LoginForm'
import AuthTemplate from '../components/templates/AuthTemplate'
import type { LoginRequest } from '../types/auth'

function LoginPage() {
  const navigate = useNavigate()
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(data: LoginRequest) {
    setError('')
    setLoading(true)

    try {
      const response = await login(data.username, data.password)
      saveToken(response.token)
      navigate('/users', { replace: true })   // go to the users page
    } catch (err) {
      setError(toErrorMessage(err))
      setLoading(false)
    }
  }

  return (
    <AuthTemplate>
      <LoginForm loading={loading} error={error} onSubmit={handleLogin} />
    </AuthTemplate>
  )
}

export default LoginPage

import { useState } from 'react'
import { register } from '../api/auth'
import { toErrorMessage } from '../api/client'
import RegisterForm from '../components/organisms/RegisterForm'
import AuthTemplate from '../components/templates/AuthTemplate'
import type { RegisterRequest } from '../types/user'


function RegisterPage() {
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [loading, setLoading] = useState(false)

  // Returns true if the account was created, so the form knows to clear itself.
  async function handleRegister(data: RegisterRequest): Promise<boolean> {
    setError('')
    setSuccess('')
    setLoading(true)

    try {
      const user = await register(data.name, data.username, data.password)
      setSuccess(`Account created for ${user.name}. You can sign in now.`)
      return true
    } catch (err) {
      setError(toErrorMessage(err))  // e.g. "Username already taken: alice"
      return false
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthTemplate>
      <RegisterForm
        loading={loading}
        error={error}
        success={success}
        onSubmit={handleRegister}
      />
    </AuthTemplate>
  )
}

export default RegisterPage

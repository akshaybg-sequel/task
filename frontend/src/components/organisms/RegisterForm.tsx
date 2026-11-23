import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { TextField } from '@mui/material'
import type { RegisterRequest } from '../../types/user'
import MessageAlert from '../atoms/MessageAlert'
import PageTitle from '../atoms/PageTitle'
import SubmitButton from '../atoms/SubmitButton'
import AuthSwitchLink from '../molecules/AuthSwitchLink'

interface RegisterFormProps {
  loading: boolean
  error: string
  success: string
  onSubmit: (data: RegisterRequest) => Promise<boolean>   // true = account created
}

function RegisterForm({ loading, error, success, onSubmit }: RegisterFormProps) {
  const [name, setName] = useState('')
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const created = await onSubmit({ name, username, password })
    if (created) {
      // clear the form after a successful registration
      setName('')
      setUsername('')
      setPassword('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <PageTitle center>Create account</PageTitle>

      <MessageAlert message={error} />
      <MessageAlert message={success} severity="success" />

      <TextField
        label="Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        helperText="3 to 50 characters"
        required
        autoFocus
      />

      <TextField
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        helperText="3 to 50 characters"
        required
      />

      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        helperText="At least 6 characters"
        required
      />

      <SubmitButton loading={loading} loadingText="Creating...">
        Create account
      </SubmitButton>

      <AuthSwitchLink text="Already have an account?" linkText="Sign in" to="/login" />
    </form>
  )
}

export default RegisterForm

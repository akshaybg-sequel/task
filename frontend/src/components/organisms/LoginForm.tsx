import { useState } from 'react'
import type { SubmitEvent } from 'react'
import { TextField } from '@mui/material'
import type { LoginRequest } from '../../types/auth'
import MessageAlert from '../atoms/MessageAlert'
import PageTitle from '../atoms/PageTitle'
import SubmitButton from '../atoms/SubmitButton'
import AuthSwitchLink from '../molecules/AuthSwitchLink'

interface LoginFormProps {
  loading: boolean
  error: string
  onSubmit: (data: LoginRequest) => void
}

function LoginForm({ loading, error, onSubmit }: LoginFormProps) {
  // What the user is typing (only this form needs it)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ username, password })   // hand the data UP to the page
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <PageTitle center>Sign in</PageTitle>

      <MessageAlert message={error} />

      <TextField
        label="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
        autoFocus
      />

      <TextField
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <SubmitButton loading={loading} loadingText="Signing in...">
        Sign in
      </SubmitButton>

      <AuthSwitchLink text="No account?" linkText="Register" to="/register" />

    </form>
  )
}

export default LoginForm

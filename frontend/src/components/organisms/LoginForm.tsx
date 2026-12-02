import { useState } from 'react'
import type { SubmitEvent } from 'react'
import type { LoginRequest } from '../../types/auth'
import CloseButton from '../atoms/CloseButton'
import MessageAlert from '../atoms/MessageAlert'
import SubmitButton from '../atoms/SubmitButton'
import AuthSwitchLink from '../molecules/AuthSwitchLink'
import IconInput from '../molecules/IconInput'

interface LoginFormProps {
  loading: boolean
  error: string
  onSubmit: (data: LoginRequest) => void
}

function LoginForm({ loading, error, onSubmit }: LoginFormProps) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    onSubmit({ username, password })   // hand the data UP to the page
  }

  function handleClear() {
    setUsername('')
    setPassword('')
  }

  return (
    <form onSubmit={handleSubmit}>
      <CloseButton onClick={handleClear} />

      <h2 className="text-center text-[2em] font-semibold text-white">Login</h2>

      <MessageAlert message={error} />

      <IconInput label="Username" value={username} onChange={setUsername} icon="person" autoComplete="username" required autoFocus />
      <IconInput label="Password" type="password" value={password} onChange={setPassword} icon="lock" autoComplete="current-password" required />

      <div className="-mt-[15px] mb-[15px] flex flex-wrap justify-between gap-2 text-[.9em] font-medium text-white">
        <label className="flex cursor-pointer items-center">
          <input type="checkbox" className="mr-[3px] accent-white" />
          Remember me
        </label>
        <a href="#" className="hover:underline">Forgot Password?</a>
      </div>

      <SubmitButton loading={loading} loadingText="Logging in...">
        Login
      </SubmitButton>

      <AuthSwitchLink text="Don't have an account?" linkText="Register" to="/register" />
    </form>
  )
}

export default LoginForm

import { useState } from 'react'
import type { SubmitEvent } from 'react'
import type { RegisterRequest } from '../../types/user'
import CloseButton from '../atoms/CloseButton'
import MessageAlert from '../atoms/MessageAlert'
import SubmitButton from '../atoms/SubmitButton'
import AuthSwitchLink from '../molecules/AuthSwitchLink'
import IconInput from '../molecules/IconInput'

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

  function handleClear() {
    setName('')
    setUsername('')
    setPassword('')
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    const created = await onSubmit({ name, username, password })
    if (created) {
      handleClear()   // clear the form after a successful registration
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <CloseButton onClick={handleClear} />

      <h2 className="text-center text-[2em] font-semibold text-white">Register</h2>

      <MessageAlert message={error} />
      <MessageAlert message={success} severity="success" />

      <IconInput label="Name" value={name} onChange={setName} icon="person" autoComplete="name" required autoFocus />
      <IconInput label="Username" value={username} onChange={setUsername} icon="person" autoComplete="username" required />
      <IconInput label="Password" type="password" value={password} onChange={setPassword} icon="lock" autoComplete="new-password" required />

      <div className="-mt-[15px] mb-[15px] text-[.9em] font-medium text-white">
        <label className="flex cursor-pointer items-center">
          <input type="checkbox" className="mr-[3px] accent-white" required />
          I agree to the terms &amp; conditions
        </label>
      </div>

      <SubmitButton loading={loading} loadingText="Registering...">
        Register
      </SubmitButton>

      <AuthSwitchLink text="Already have an account?" linkText="Login" to="/login" />
    </form>
  )
}

export default RegisterForm

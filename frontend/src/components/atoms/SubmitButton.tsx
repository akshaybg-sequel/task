import type { ReactNode } from 'react'
import { Button } from '@mui/material'

interface SubmitButtonProps {
  loading: boolean
  loadingText: string
  children: ReactNode
}

function SubmitButton({ loading, loadingText, children }: SubmitButtonProps) {
  return (
    <Button type="submit" variant="contained" size="large" disabled={loading}>
      {loading ? loadingText : children}
    </Button>
  )
}

export default SubmitButton

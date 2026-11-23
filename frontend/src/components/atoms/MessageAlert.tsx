import { Alert } from '@mui/material'

interface MessageAlertProps {
  message: string
  severity?: 'error' | 'success'
}

function MessageAlert({ message, severity = 'error' }: MessageAlertProps) {
  if (!message) {
    return null
  }
  return <Alert severity={severity}>{message}</Alert>
}

export default MessageAlert

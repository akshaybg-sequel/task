import { CircularProgress } from '@mui/material'

function LoadingSpinner() {
  return (
    <div className="flex justify-center p-4">
      <CircularProgress />
    </div>
  )
}

export default LoadingSpinner

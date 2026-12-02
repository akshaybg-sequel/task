import type { ReactNode } from 'react'

interface SubmitButtonProps {
  loading: boolean
  loadingText: string
  children: ReactNode
}

function SubmitButton({ loading, loadingText, children }: SubmitButtonProps) {
  return (
    <button
      type="submit"
      disabled={loading}
      className="h-[45px] w-full cursor-pointer rounded-md bg-white text-base font-semibold text-[#162938] shadow-md transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white disabled:cursor-not-allowed disabled:opacity-60"
    >
      {loading ? loadingText : children}
    </button>
  )
}

export default SubmitButton

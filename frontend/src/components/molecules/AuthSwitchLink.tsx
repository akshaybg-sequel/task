import { Link } from 'react-router'

interface AuthSwitchLinkProps {
  text: string
  linkText: string
  to: string
}

function AuthSwitchLink({ text, linkText, to }: AuthSwitchLinkProps) {
  return (
    <p className="mt-[25px] mb-2.5 text-center text-[.9em] font-medium text-white">
      {text}{' '}
      <Link to={to} className="font-semibold hover:underline">
        {linkText}
      </Link>
    </p>
  )
}

export default AuthSwitchLink

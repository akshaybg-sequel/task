import { useId } from 'react'
import Icon from '../atoms/Icon'
import type { IconName } from '../atoms/Icon'

interface IconInputProps {
  label: string
  type?: string
  value: string
  onChange: (value: string) => void
  icon: IconName
  required?: boolean
  autoFocus?: boolean
  autoComplete?: string
}

// Underline input. The label sits in the middle and floats up on focus or when there's text.
function IconInput({ label, type = 'text', value, onChange, icon, required, autoFocus, autoComplete }: IconInputProps) {
  const id = useId()

  return (
    <div className="relative my-[30px] h-[50px] w-full border-b-2 border-white/80">
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        autoFocus={autoFocus}
        autoComplete={autoComplete}
        placeholder=" "
        className="peer h-full w-full border-none bg-transparent pr-[35px] pl-[5px] text-base font-semibold text-white outline-none"
      />
      <label
        htmlFor={id}
        className="pointer-events-none absolute top-1/2 left-[5px] -translate-y-1/2 text-base font-medium text-white/85 transition-all duration-500 peer-focus:top-[-5px] peer-[:not(:placeholder-shown)]:top-[-5px]"
      >
        {label}
      </label>
      <span className="absolute top-1/2 right-2 -translate-y-1/2 text-white">
        <Icon name={icon} />
      </span>
    </div>
  )
}

export default IconInput

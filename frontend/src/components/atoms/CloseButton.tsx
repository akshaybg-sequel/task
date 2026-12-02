import Icon from './Icon'

interface CloseButtonProps {
  onClick: () => void
}

// Dark square in the card's top-right corner (the card has overflow-hidden + rounded corners)
function CloseButton({ onClick }: CloseButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Clear form"
      className="absolute top-0 right-0 z-10 flex h-[45px] w-[45px] cursor-pointer items-center justify-center rounded-bl-[20px] bg-white text-[#162938] transition-colors hover:bg-white/85 focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-[#162938]"
    >
      <Icon name="close" size="1.6em" />
    </button>
  )
}

export default CloseButton

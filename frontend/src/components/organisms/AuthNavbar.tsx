import { useState } from 'react'
import { Link } from 'react-router'
import Icon from '../atoms/Icon'

const links = ['Home', 'About', 'Services', 'Contact']

// Desktop (md+): links in a row. Phone: a menu button opens the links in a glass panel.
function AuthNavbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 z-50 w-full px-4 py-4 sm:px-8 md:py-5 lg:px-[100px]">
      <div className="flex items-center justify-between">
        <h2 className="text-[1.6em] font-semibold text-white select-none md:text-[2em]">Logo</h2>

        <nav className="flex items-center">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              className="relative ml-10 hidden text-[1.1em] font-medium text-white after:absolute after:-bottom-1.5 after:left-0 after:h-[3px] after:w-full after:origin-right after:scale-x-0 after:rounded after:bg-white after:transition-transform after:duration-500 hover:after:origin-left hover:after:scale-x-100 md:inline"
            >
              {link}
            </a>
          ))}
          <Link
            to="/login"
            className="ml-4 flex h-[42px] w-[100px] items-center justify-center rounded-md border-2 border-white text-base font-medium text-white transition-colors hover:bg-white hover:text-[#162938] md:ml-10 md:h-[50px] md:w-[130px] md:text-[1.1em]"
          >
            Login
          </Link>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className="ml-3 flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-md text-white md:hidden"
          >
            <Icon name={open ? 'close' : 'menu'} size="1.8em" />
          </button>
        </nav>
      </div>

      {open && (
        <div className="mt-3 flex flex-col rounded-xl border border-white/40 bg-white/10 p-2 backdrop-blur-[20px] md:hidden">
          {links.map((link) => (
            <a
              key={link}
              href="#"
              onClick={() => setOpen(false)}
              className="rounded-md px-4 py-3 font-medium text-white hover:bg-white/15"
            >
              {link}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

export default AuthNavbar

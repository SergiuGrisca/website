'use client'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { useTheme } from 'next-themes'

function ThemeIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
    </svg>
  )
}

const ThemeSwitch = () => {
  const { setTheme } = useTheme()

  return (
    <Menu onAction={(value) => setTheme(value)}>
      <MenuTrigger className="icon-button" aria-label="Choose color theme">
        <ThemeIcon />
      </MenuTrigger>
      <MenuContent className="theme-menu" sideOffset={8}>
        <MenuItem value="light">Light</MenuItem>
        <MenuItem value="dark">Dark</MenuItem>
        <MenuItem value="system">System</MenuItem>
      </MenuContent>
    </Menu>
  )
}

export default ThemeSwitch

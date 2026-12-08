'use client'

import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import Link from 'next/link'
import headerNavLinks from '@/data/headerNavLinks'

export default function MobileNav() {
  return (
    <div className="mobile-nav">
      <Menu>
        <MenuTrigger className="icon-button" aria-label="Open navigation">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 8h16M4 16h16" />
          </svg>
        </MenuTrigger>
        <MenuContent className="theme-menu mobile-nav__menu" sideOffset={8} align="end">
          {headerNavLinks.map((link) => (
            <MenuItem key={link.href} value={link.href} render={<Link href={link.href} />}>
              {link.title}
            </MenuItem>
          ))}
        </MenuContent>
      </Menu>
    </div>
  )
}

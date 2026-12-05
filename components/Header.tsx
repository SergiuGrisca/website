'use client'

import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from '@ui-sdk/react/navigation-menu'
import Image from 'next/image'
import NextLink from 'next/link'
import { usePathname } from 'next/navigation'
import siteMetadata from '@/data/siteMetadata'
import headerNavLinks from '@/data/headerNavLinks'
import Link from './Link'
import MobileNav from './MobileNav'
import ThemeSwitch from './ThemeSwitch'
import SearchButton from './SearchButton'

const Header = () => {
  const pathname = usePathname()

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link href="/" className="brand" aria-label={siteMetadata.headerTitle}>
          <span className="brand__mark">
            <Image src="/static/images/brand-mark.png" alt="" width={10} height={30} />
          </span>
          <span className="brand__name">Sergiu Grisca</span>
        </Link>

        <NavigationMenu aria-label="Main navigation" className="desktop-nav">
          <NavigationMenuList>
            {headerNavLinks
              .filter((link) => link.href !== '/')
              .map((link) => {
                const current = pathname === link.href || pathname.startsWith(`${link.href}/`)
                return (
                  <NavigationMenuItem key={link.title} value={link.title.toLowerCase()}>
                    <NavigationMenuLink current={current} render={<NextLink href={link.href} />}>
                      {link.title}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                )
              })}
          </NavigationMenuList>
        </NavigationMenu>

        <div className="site-header__tools">
          <SearchButton />
          <ThemeSwitch />
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

export default Header

import Link from './Link'
import siteMetadata from '@/data/siteMetadata'

const footerLinks = [
  { label: 'GitHub', href: siteMetadata.github },
  { label: 'LinkedIn', href: siteMetadata.linkedin },
  { label: 'X', href: siteMetadata.x },
  { label: 'Email', href: `mailto:${siteMetadata.email}` },
].filter((link) => link.href)

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__bottom">
        <p>© {new Date().getFullYear()} Sergiu Grisca</p>
        <nav aria-label="Social links">
          {footerLinks.map((link) => (
            <Link key={link.label} href={link.href!}>
              {link.label}
            </Link>
          ))}
        </nav>
        <Link href="/">Back to top ↑</Link>
      </div>
    </footer>
  )
}

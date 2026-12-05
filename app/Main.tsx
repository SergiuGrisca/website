import { Button } from '@ui-sdk/react/button'
import HomeTabs from '@/components/HomeTabs'
import Image from 'next/image'
import Link from 'next/link'

interface Post {
  slug: string
  date: string
  title: string
  summary?: string
}

const technologies = [
  'React',
  'Next.js',
  'TypeScript',
  'Flutter',
  'Node.js',
  'Prisma',
  'Drizzle',
  'MySQL',
  'PostgreSQL',
]

export default function Home({ posts }: { posts: Post[] }) {
  return (
    <div className="page-stack">
      <section className="hero">
        <div className="hero__copy">
          <p className="eyebrow">Sergiu Grisca · Software developer</p>
          <h1>
            I build <span>web and mobile products.</span>
          </h1>
          <p className="hero__intro">
            I’m a software developer at{' '}
            <a className="font-semibold underline underline-offset-4" href="https://kuama.it/">
              Kuama Srl
            </a>
            . I work with clients and teams to understand how people use their products, what the
            business needs, and what’s worth building next.
          </p>
          <div className="hero__actions">
            <Button className="button button--primary" render={<Link href="/projects" />}>
              View selected work
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </Button>
            <Button className="button button--quiet" render={<Link href="/about" />}>
              About me
            </Button>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <Image
            src="/static/images/brand-mark.png"
            alt=""
            width={188}
            height={586}
            sizes="(max-width: 640px) 48px, 72px"
            className="hero__mark"
            preload
          />
        </div>
      </section>

      <HomeTabs posts={posts} />

      <section className="toolkit" aria-labelledby="toolkit-heading">
        <div>
          <h2 id="toolkit-heading">Technologies I work with</h2>
        </div>
        <ul className="toolkit__list">
          {technologies.map((technology) => (
            <li key={technology}>{technology}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}

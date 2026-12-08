import { Button } from '@ui-sdk/react/button'
import RecentWriting from '@/components/RecentWriting'
import Image from 'next/image'
import Link from 'next/link'

interface Post {
  slug: string
  date: string
  title: string
  summary?: string
}

const technologyGroups = [
  { name: 'Web', technologies: ['React', 'Next.js', 'TypeScript'] },
  { name: 'Mobile', technologies: ['Flutter'] },
  { name: 'Backend & data', technologies: ['Node.js', 'Prisma', 'Drizzle', 'MySQL', 'PostgreSQL'] },
  { name: 'Testing & delivery', technologies: ['Vitest', 'CI/CD'] },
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
            . I work with clients and teams to decide what’s worth building, then contribute across
            mobile apps, web interfaces, backends, and databases.
          </p>
          <div className="hero__actions">
            <Button className="button button--primary" render={<Link href="/about" />}>
              About me
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </Button>
            <Button className="button button--quiet" render={<Link href="/blog" />}>
              Read my blog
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

      <RecentWriting posts={posts} />

      <section className="toolkit" aria-labelledby="toolkit-heading">
        <div>
          <h2 id="toolkit-heading">Technologies I work with</h2>
        </div>
        <div className="toolkit__groups">
          {technologyGroups.map(({ name, technologies }) => (
            <div key={name}>
              <h3>{name}</h3>
              <ul className="toolkit__list">
                {technologies.map((technology) => (
                  <li key={technology}>{technology}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}

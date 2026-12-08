import { Button } from '@ui-sdk/react/button'
import Link from 'next/link'
import { formatDate } from 'pliny/utils/formatDate.js'
import siteMetadata from '@/data/siteMetadata'

interface Post {
  slug: string
  date: string
  title: string
  summary?: string
}

export default function RecentWriting({ posts }: { posts: Post[] }) {
  return (
    <section className="recent-writing" aria-labelledby="recent-writing-heading">
      <h2 id="recent-writing-heading">Recent writing</h2>
      <div className="writing-list">
        {posts.slice(0, 3).map((post) => (
          <article className="writing-row" key={post.slug}>
            <div>
              <p className="writing-row__meta">
                <time dateTime={post.date}>{formatDate(post.date, siteMetadata.locale)}</time>
              </p>
              <h3>
                <Link href={`/blog/${post.slug}`}>{post.title}</Link>
              </h3>
              <p>{post.summary}</p>
            </div>
            <Button
              className="round-link"
              render={<Link href={`/blog/${post.slug}`} />}
              aria-label={`Read ${post.title}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </Button>
          </article>
        ))}
      </div>
      <Button className="text-link" render={<Link href="/blog" />}>
        Read all notes <span aria-hidden="true">↗</span>
      </Button>
    </section>
  )
}

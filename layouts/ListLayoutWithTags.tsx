'use client'

import { Button } from '@ui-sdk/react/button'
import { usePathname } from 'next/navigation'
import { formatDate } from 'pliny/utils/formatDate.js'
import { CoreContent } from 'pliny/utils/contentlayer.js'
import type { Blog } from 'contentlayer/generated'
import Link from '@/components/Link'
import siteMetadata from '@/data/siteMetadata'

interface PaginationProps {
  totalPages: number
  currentPage: number
}
interface ListLayoutProps {
  posts: CoreContent<Blog>[]
  title: string
  initialDisplayPosts?: CoreContent<Blog>[]
  pagination?: PaginationProps
}

function Pagination({ totalPages, currentPage }: PaginationProps) {
  const pathname = usePathname()
  const basePath = pathname.split('/')[1]
  const prevPage = currentPage - 1 > 0
  const nextPage = currentPage + 1 <= totalPages

  return (
    <nav className="pagination" aria-label="Blog pagination">
      {prevPage ? (
        <Button
          render={
            <Link
              href={
                currentPage - 1 === 1 ? `/${basePath}/` : `/${basePath}/page/${currentPage - 1}`
              }
              rel="prev"
            />
          }
        >
          ← Newer
        </Button>
      ) : (
        <span />
      )}
      <span>
        {currentPage} / {totalPages}
      </span>
      {nextPage ? (
        <Button render={<Link href={`/${basePath}/page/${currentPage + 1}`} rel="next" />}>
          Older →
        </Button>
      ) : (
        <span />
      )}
    </nav>
  )
}

export default function ListLayoutWithTags({
  posts,
  title,
  initialDisplayPosts = [],
  pagination,
}: ListLayoutProps) {
  const displayPosts = initialDisplayPosts.length > 0 ? initialDisplayPosts : posts

  return (
    <div className="page-stack">
      <section className="page-hero page-hero--blog">
        <p className="eyebrow">Writing / Ideas &amp; field notes</p>
        <h1>{title}</h1>
        <p>Practical notes on frontend engineering, tools, and building better interfaces.</p>
      </section>
      <section className="blog-list" aria-label="Blog posts">
        {displayPosts.map((post) => (
          <article className="blog-card" key={post.path}>
            <div className="blog-card__body">
              <p className="blog-card__meta">
                <time dateTime={post.date}>{formatDate(post.date, siteMetadata.locale)}</time>
              </p>
              <h2>
                <Link href={`/${post.path}`}>{post.title}</Link>
              </h2>
              <p>{post.summary}</p>
            </div>
            <Button
              className="round-link"
              render={<Link href={`/${post.path}`} />}
              aria-label={`Read ${post.title}`}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14m-5-5 5 5-5 5" />
              </svg>
            </Button>
          </article>
        ))}
      </section>
      {pagination && pagination.totalPages > 1 && (
        <Pagination currentPage={pagination.currentPage} totalPages={pagination.totalPages} />
      )}
    </div>
  )
}

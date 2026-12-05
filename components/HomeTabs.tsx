'use client'

import { Button } from '@ui-sdk/react/button'
import { Tabs, TabsList, TabsPanel, TabsTab } from '@ui-sdk/react/tabs'
import Image from 'next/image'
import Link from 'next/link'
import projectsData from '@/data/projectsData'
import { formatDate } from 'pliny/utils/formatDate.js'
import siteMetadata from '@/data/siteMetadata'

interface Post {
  slug: string
  date: string
  title: string
  summary?: string
}

export default function HomeTabs({ posts }: { posts: Post[] }) {
  return (
    <Tabs defaultValue="projects" className="home-tabs">
      <div className="home-tabs__heading">
        <div>
          <h2>Selected work &amp; notes</h2>
        </div>
        <TabsList aria-label="Featured content" className="home-tabs__list">
          <TabsTab value="projects">Projects</TabsTab>
          <TabsTab value="writing">Writing</TabsTab>
        </TabsList>
      </div>

      <TabsPanel value="projects" className="home-tabs__panel">
        <div className="work-grid">
          {projectsData.map((project) => (
            <article className="work-card" key={project.title}>
              <Link
                href={project.href ?? '/projects'}
                className="work-card__image"
                aria-label={`View ${project.title}`}
              >
                {project.imgSrc && (
                  <Image src={project.imgSrc} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" />
                )}
              </Link>
              <div className="work-card__body">
                <div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                <Button
                  className="round-link"
                  render={<Link href={project.href ?? '/projects'} />}
                  aria-label={`View ${project.title}`}
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </Button>
              </div>
            </article>
          ))}
        </div>
        <Button className="text-link" render={<Link href="/projects" />}>
          Explore all projects <span aria-hidden="true">↗</span>
        </Button>
      </TabsPanel>

      <TabsPanel value="writing" className="home-tabs__panel">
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
      </TabsPanel>
    </Tabs>
  )
}

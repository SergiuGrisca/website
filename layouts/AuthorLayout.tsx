import { ReactNode } from 'react'
import type { Authors } from 'contentlayer/generated'
import SocialIcon from '@/components/social-icons'
import Image from '@/components/Image'

interface Props {
  children: ReactNode
  content: Omit<Authors, '_id' | '_raw' | 'body'>
}

export default function AuthorLayout({ children, content }: Props) {
  const { name, avatar, occupation, company, email, twitter, linkedin, github } = content

  return (
    <div className="page-stack">
      <section className="about-hero">
        <div className="about-hero__copy">
          <p className="eyebrow">About</p>
          <h1>I’m {name}.</h1>
          <p>
            I build web and mobile applications. I work with clients to understand their goals,
            clarify what users need, and decide what the product should do first.
          </p>
          <div className="about-hero__links">
            <SocialIcon kind="mail" href={`mailto:${email}`} />
            <SocialIcon kind="github" href={github} />
            <SocialIcon kind="linkedin" href={linkedin} />
            <SocialIcon kind="x" href={twitter} />
          </div>
        </div>
        <div className="about-hero__portrait">
          {avatar && <Image src={avatar} alt={name} width={700} height={820} />}
          <div>
            <span>{occupation}</span>
            <span>{company}</span>
          </div>
        </div>
      </section>
      <section className="about-story">
        <p className="eyebrow">Experience</p>
        <div className="prose prose-lg dark:prose-invert max-w-none">{children}</div>
      </section>
    </div>
  )
}

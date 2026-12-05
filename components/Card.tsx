import Image from './Image'
import Link from './Link'

interface CardProps {
  title: string
  description: string
  imgSrc?: string
  href?: string
}

const Card = ({ title, description, imgSrc, href }: CardProps) => (
  <article className="project-card">
    <div className="project-card__visual">
      {imgSrc &&
        (href ? (
          <Link href={href} aria-label={`View ${title}`}>
            <Image alt="" src={imgSrc} width={1200} height={760} className="project-card__image" />
          </Link>
        ) : (
          <Image alt="" src={imgSrc} width={1200} height={760} className="project-card__image" />
        ))}
    </div>
    <div className="project-card__content">
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      {href && (
        <Link href={href} className="project-card__link" aria-label={`Visit ${title}`}>
          View live site <span aria-hidden="true">↗</span>
        </Link>
      )}
    </div>
  </article>
)

export default Card

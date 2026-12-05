import projectsData from '@/data/projectsData'
import Card from '@/components/Card'
import { genPageMetadata } from 'app/seo'

export const metadata = genPageMetadata({ title: 'Projects' })

export default function Projects() {
  return (
    <div className="page-stack">
      <section className="page-hero">
        <h1>Projects</h1>
        <p>
          A selection of websites and product work shaped through close collaboration, strong visual
          systems, and production-ready engineering.
        </p>
      </section>
      <section className="projects-list" aria-label="Selected projects">
        {projectsData.map((project) => (
          <Card key={project.title} {...project} />
        ))}
      </section>
    </div>
  )
}

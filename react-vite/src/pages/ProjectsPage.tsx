import { Link } from 'react-router-dom'
import Projects from '../components/Projects'
import type { ProjectsContent } from '../types/portfolio'

interface ProjectsPageProps {
  projects: ProjectsContent
}

export default function ProjectsPage({ projects }: ProjectsPageProps) {
  return (
    <main id="top" className="projects-page">
      <div className="wrap page-crumb">
        <Link className="crumb-link" to="/">
          ← {projects.backHome}
        </Link>
      </div>
      <Projects projects={projects} isSubpage headingTag="h1" />
    </main>
  )
}

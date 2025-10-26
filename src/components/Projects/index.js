import './index.css'

const projects = [
  {
    uniqueNo: 0,
    title: 'Todo List Application',
    description:
      'A modular React todo list app with create, update, complete, and delete functionality.',
    link: '#',
  },
  {
    uniqueNo: 1,
    title: 'Weather Forecast App',
    description:
      'Fetch weather data from a public API, show city-wise forecasts with error and loading states.',
    link: '#',
  },
  {
    uniqueNo: 2,
    title: 'Blog Platform',
    description:
      'Users can list, create, edit, and delete blog posts with validation and styling.',
    link: '#',
  },
]

function Projects() {
  return (
    <section className="projects">
      <h2>Projects</h2>
      <ul>
        {projects.map(project => (
          <li key={project.uniqueNo}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            {project.link && (
              <a href={project.link} target="_blank" rel="noreferrer">
                View Project
              </a>
            )}
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Projects

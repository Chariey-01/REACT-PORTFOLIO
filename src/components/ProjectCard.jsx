function ProjectCard({ project, deleteProject }) {
  return (
    <div className="card">

      <div className="card-image">
        {project.title.charAt(0).toUpperCase()}
      </div>

      <div className="card-content">
        <div className="card-top">
          <h3>{project.title}</h3>
          <button onClick={() => deleteProject(project.id)}>✕</button>
        </div>

        <p>{project.description}</p>

        <div className="card-links">
          {project.github && (
            <a href={project.github} target="_blank">GitHub</a>
          )}
          {project.live && (
            <a href={project.live} target="_blank">Live</a>
          )}
        </div>
      </div>

    </div>
  );
}

export default ProjectCard;
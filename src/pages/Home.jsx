import { useState } from "react";
import Header from "../components/Header";
import AddProjectForm from "../components/ProjectForm";
import SearchBar from "../components/SearchBar";
import ProjectList from "../components/ProjectList";

function Home() {
  const [projects, setProjects] = useState([]);
  const [search, setSearch] = useState("");

  const addProject = (newProject) => {
    setProjects([...projects, newProject]);
  };

  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header />

      {/* Add Project Section */}
      <AddProjectForm addProject={addProject} />

      {/* Search Section */}
      <SearchBar search={search} setSearch={setSearch} />

      {/* Project List */}
      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default Home;
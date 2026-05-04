import { useState } from "react";
import Header from "../components/Header";
import SearchBar from "../components/SearchBar";
import AddProjectForm from "../components/AddProjectForm";
import ProjectList from "../components/ProjectList";

function Home() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Sample Project",
      description: "This is your first project",
    },
  ]);

  const [search, setSearch] = useState("");

  // Add new project
  const addProject = (project) => {
    setProjects([...projects, project]);
  };

  // Filter projects based on search
  const filteredProjects = projects.filter((project) =>
    project.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-container">
      <Header />

      <SearchBar search={search} setSearch={setSearch} />

      <AddProjectForm addProject={addProject} />

      <ProjectList projects={filteredProjects} />
    </div>
  );
}

export default Home;
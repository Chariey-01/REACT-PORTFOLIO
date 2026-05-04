import { useState } from "react";
import Header from "./components/Header";
import ProjectForm from "./components/ProjectForm";
import SearchBar from "./components/SearchBar";
import ProjectList from "./components/ProjectList";

const defaultProjects = [
  {
    id: 1,
    title: "Portfolio Website",
    description: "My personal portfolio site",
    image: "React-Portfolio/src/assets/Screenshot from 2026-05-04 12-09-07.png",
    github: "https://github.com/Chariey-01/REACT-PORTFOLIO",
    live: "#"
  }
];

function App() {
  const [projects, setProjects] = useState(defaultProjects);
  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now() }]);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container">
      <Header />
      <ProjectForm addProject={addProject} />
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
      <ProjectList projects={filteredProjects} deleteProject={deleteProject} />
    </div>
  );
}

export default App;

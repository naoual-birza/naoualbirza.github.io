const projects = [

  {
    title: "EDU-LEARN",
    description:
      "Création d’une plateforme éducative moderne destinée aux lycéens avec interface responsive et animations interactives.",
    tech: "HTML, CSS, JavaScript",
    link: "https://github.com/"
  },





  {
    title: "Jeu de Cachette",
    description:
      "Jeu console développé en C++ avec gestion des niveaux et interactions utilisateur.",
    tech: "c++",
    link: "https://github.com/"
  },





  {
    title: "CV Interactif",
    description:
      "CV personnel interactif utilisant ReactJS, jQuery et animations modernes.",
    tech: "ReactJS, jQuery",
    link: "https://github.com/"
  }

];





function ProjectCard(props) {

  return (

    <div className="project-card">

      <h3>{props.title}</h3>

      <p>{props.description}</p>

      <span className="tech">{props.tech}</span>

      <br /><br />

      <a href={props.link} target="_blank">
        Voir le projet
      </a>

    </div>

  );

}





function App() {

  return (

    <div className="projects-container">

      {projects.map((project, index) => (

        <ProjectCard
          key={index}
          title={project.title}
          description={project.description}
          tech={project.tech}
          link={project.link}
        />

      ))}

    </div>

  );

}





const root = ReactDOM.createRoot(
  document.getElementById("projects-root")
);

root.render(<App />);

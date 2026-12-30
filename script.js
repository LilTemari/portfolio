const projects = [
  {
    name: "Interactive Full-Stack Site",
    status: "In Progress"
  },
  {
    name: "Snake Game",
    status: "Planned"
  }
];

const projectContainer = document.querySelector('#projects");

projects.forEach((project) => {
  projectContainer.innerHTML += `
    <article clas="project-card">
      <h3>${project.name}</h3>
      <p>${project.status}</p>
    </article>
  `;
});

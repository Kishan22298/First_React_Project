import './App.css';

function App() {
  const name = "Kishan Kumar";
  const profession = "Full Stack Developer";
  const projects = [
    { title: "Project One", description: "Description of project one." },
    { title: "Project Two", description: "Description of project two." },
    { title: "Project Three", description: "Description of project three." }  
  ];
  return (
    <div className="App">
      <header className="App-header">
        <h1>{name}</h1>
        <h2>{profession}</h2>
        <nav>
          <a href="#about">About Me</a> |
          <a href="#projects">Projects</a> |
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <hr className="divider" />

      <section id="about" className='about-section'>
        <h3>About Me</h3>
        <p>Hello! I'm {name}, a passionate {profession} with experience in building web applications.</p>
      </section>

      <hr className="divider" />

      <section id="projects" className='projects-section'>
        <h3>Projects</h3>
        <div className='projects-list'>
          {projects.map((project, index) => (
            <div key={index} className="project">
              <h4>{project.title}</h4>
              <p>{project.description}</p>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      <section id="contact" className='contact-section'>
        <h3>Contact</h3>
        <p>You can reach me at:1234567890 or aman@gmail.com</p>
      </section>
      <footer className="App-footer">
        <p>&copy; 2024 {name}. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;

import { useState } from "react";
import libraryImg from "../assets/project1.jpg";
import passwordImg from "../assets/project2.jpg";

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: "Library Management System (Java)",
      short: "Java Swing desktop app to add, search and borrow books.",
      image: libraryImg,
      github: "https://github.com/PratikDixit2004/Library-Management-System-Java",
      details: (
        <>
          <p>
            A simple Library Management System built in Java (OOP) with a
            Swing-based GUI.
          </p>

          <strong>Features:</strong>
          <ul>
            <li>Add new books</li>
            <li>Remove books</li>
            <li>Search books by title</li>
            <li>Borrow & return (availability toggle)</li>
            <li>Display full list of books</li>
          </ul>

          <strong>Implementation details:</strong>
          <p>
            Uses <code>ArrayList&lt;Book&gt;</code> for storage. Swing components
            (buttons, fields, text area) build the UI.
          </p>

          <strong>Run locally:</strong>
          <p>
            javac Book.java Library.java LibraryGUI.java <br />
            java LibraryGUI
          </p>
        </>
      ),
    },
    {
      id: 2,
      title: "Password Manager (Python)",
      short: "Python Tkinter app to generate and save secure passwords.",
      image: passwordImg,
      github: "https://github.com/PratikDixit2004/Password-Manager-Python",
      details: (
        <>
          <p>
            A GUI-based Password Manager application built in Python using
            Tkinter.
          </p>

          <strong>Features:</strong>
          <ul>
            <li>Generate secure random passwords</li>
            <li>Strength modes: Low, Medium, Strong</li>
            <li>Copy password to clipboard</li>
            <li>Save credentials to file</li>
            <li>Persistent storage</li>
          </ul>

          <strong>Implementation:</strong>
          <p>
            Uses Tkinter widgets and <code>pyperclip</code> for clipboard
            operations.
          </p>

          <strong>Run locally:</strong>
          <p>python Password_manager.py</p>
        </>
      ),
    },
  ];

  return (
   <section className="projects-section page">
      <div className="projects-container">
        <h1 className="projects-title">Selected Projects</h1>
        <p className="projects-subtitle">
          Small, practical projects that showcase problem solving and
          implementation skills.
        </p>

        <div className="projects-grid">
          {projects.map((p) => (
            <div className="project-card" key={p.id}>
              <img src={p.image} alt={p.title} />

              <div className="project-content">
                <h3>{p.title}</h3>
                <p>{p.short}</p>

                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View on GitHub
                </a>

                <button
                  className="details-btn"
                  onClick={() => setActiveProject(p)}
                >
                  Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {activeProject && (
        <div className="modal-overlay" onClick={() => setActiveProject(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <button
              className="modal-close"
              onClick={() => setActiveProject(null)}
            >
              ×
            </button>

            <h2>{activeProject.title}</h2>
            <div className="modal-content">{activeProject.details}</div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;

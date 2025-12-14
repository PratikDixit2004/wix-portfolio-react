const About = () => {
  return (
    <section className="about-section page">
      <div className="about-container">
        <h1 className="about-title">About Me</h1>

        <p className="about-text">
          I am Pratik Dixit, a B.Tech CSE student at SRMIST (Delhi-NCR), driven by
          a strong interest in software development, problem solving, and cyber
          security. I enjoy understanding how systems work, how data flows, and
          how applications can remain secure and efficient.
        </p>

        <p className="about-text">
          My current focus includes building practical applications in Java,
          Python, and C++, while gradually developing a foundation in cyber
          security concepts such as authentication, network security basics,
          and secure coding. I enjoy learning new technologies and applying them
          through real-world projects.
        </p>

        <h2 className="about-heading">Skills</h2>
        <div className="skills-list">
          <span>Java</span>
          <span>Python</span>
          <span>C++</span>
          <span>C</span>
          <span>HTML</span>
          <span>CSS</span>
          <span>JavaScript</span>
          <span>Git & GitHub</span>
        </div>

        <h2 className="about-heading">Education</h2>
        <p className="about-strong">
          B.Tech — CSE, SRM Institute of Science and Technology (Delhi-NCR)
        </p>
        <p className="about-muted">Expected 2027</p>

        <h2 className="about-heading">Experience / Internships</h2>

        <p className="about-strong">
          Java Programming Intern — Vault of Codes
        </p>
        <p className="about-muted">1 Month Virtual Internship</p>
        <p className="about-text">
          Worked on Java-based modules, debugging tasks, and real-world problem
          statements. Improved understanding of OOP, file handling, and project
          structuring while following clean code practices.
        </p>

        <p className="about-strong">
          Intern / Project Contributor — Coding Club
        </p>
        <p className="about-text">
          Collaborated on college projects, implemented small tools, managed
          version control, and contributed to testing workflows.
        </p>

        <h2 className="about-heading">Key Achievements</h2>
        <ul className="about-list">
          <li>Participant in college hackathons & coding events</li>
          <li>
            Completed courses: Data Structures, OOP in Java, Web Basics
          </li>
        </ul>

        <a
          href="https://drive.google.com/drive/folders/1RY6IRNEys8ueDkXjuxjNu1ASFvcAJ-6s?usp=drive_linkhttps://drive.google.com/"
          target="_blank"
          rel="noreferrer"
          className="about-btn"
        >
          View CV (Google Drive)
        </a>
      </div>
    </section>
  );
};

export default About;

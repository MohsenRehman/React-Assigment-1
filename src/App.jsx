import "./App.css";
import "./Style.css";

import heroImg from "./assets/hero.png";

function App() {
  return (
    <div>
      <div className="main-container">
        {/* Heading */}
        <main>
          <h1 className="main-heading">My Name is Mohsen Rehman</h1>
        </main>
        {/* Introduction */}
        <section className="intro">
          <p>
            My name is <span>Mohsen Rehman</span>. I am from Pakistan. I am a
            passionate learner and currently interested in web development and
            programming. I enjoy working with technologies like HTML, CSS,
            JavaScript, and React. I like creating websites and learning how
            modern web applications work.
            <br />
            <span className="thanks">Thank You</span>
          </p>
        </section>
        {/* Skills */}
        <section className="skills">
          <h2 className="skillsHeading">My Skills</h2>
          <ul className="skills-list">
            <li>HTML</li>
            <li>CSS</li>
            <li>JavaScript</li>
            <li>React</li>
          </ul>
        </section>
        {/* Image */}
        <section className="work">
          <h2 className="skillsHeading">My Work</h2>
          <img src={heroImg} alt="My Work Project" className="profile-image" />
        </section>
        {/* Footer */}
        <footer className="footer">
          <p>© 2026 Mohsen Rehman || My Portfolio</p>
        </footer>
      </div>
    </div>
  );
}

export default App;

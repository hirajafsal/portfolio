import Navbar from "./components/Navbar";
import "./App.css";

function App() {

  return (
    <div>
      <Navbar />
      <section className="home" id="home">
        <img src="/images/IMG_4042 2.JPG" alt="HIRAJ AFSAL A"/>
      {/* <p className="home-intro">HELLO, I'M</p> */}
      <h1>Hi, I'm HIRAJ AFSAL A</h1>
      <h2>Web Development | Java Full Stack Developer</h2>
      <p>Passionate about building responsive and user-friendly web applications.</p>
      <button onClick={() => {
  document.getElementById("projects").scrollIntoView();
}}>
  View My Projects
</button>
<div className="home-links">
  <a href="https://github.com/hirajafsal" target="_blank" rel="noopener noreferrer">GitHub</a>

  <a href="https://www.linkedin.com/in/hiraj-afsal-a-4410b331a/" target="_blank">LinkedIn</a>

  <a href="/resume/HIRAJ_AFSAL_A - resume .pdf" target="_blank">
    Resume
  </a>
</div>
      </section>

 \<section className="about" id="about">

  <h2>About Me</h2>

  <p>
    I am a Java Full Stack Developer with a strong interest in
    Web Development. I enjoy building responsive, user-friendly
    and visually appealing web applications.
  </p>

  <p>
    I have knowledge of HTML, CSS, JavaScript, React, Java and SQL.
    I enjoy learning new technologies and improving my problem-solving
    and development skills by working on practical projects.
  </p>

</section>

<section className="skills" id="skills">
  <h2>My Skills</h2>

  <div className="skill-container">

    <div className="skill">
      <h3>HTML5</h3>
      <p>Semantic HTML & Form Handling</p>
    </div>

    <div className="skill">
      <h3>CSS3</h3>
      <p>Flexbox, Grid & Responsive Design</p>
    </div>

    <div className="skill">
      <h3>JavaScript</h3>
      <p>ES6+, DOM Manipulation & Fetch API</p>
    </div>

    <div className="skill">
      <h3>React</h3>
      <p>Components, Props, Hooks & API Integration</p>
    </div>

    <div className="skill">
      <h3>Java</h3>
      <p>OOP, Collections & JDBC</p>
    </div>

    <div className="skill">
      <h3>SQL</h3>
      <p>MySQL, Oracle & PostgreSQL</p>
    </div>

  </div>
</section>

<section className="projects" id="projects">
  <h2>My Projects</h2>

  <div className="project-container">

  

<div className="project-card">
  <h3>Enhancing Visual Clarity in Adverse Weather Conditions for UAV Aircraft</h3>

  <p>
    Developed an image-processing system to improve the visual
    clarity of UAV aircraft images in foggy and low-visibility
    conditions.
  </p>

  <p>
    <strong>Technologies:</strong> Python, OpenCV, Image Processing
  </p>

<a href="https://github.com/hirajafsal/uav-fog-enhancement" className="project-button" target="_blank" rel="noopener noreferrer">View Project</a>
</div>

  <div className="project-card">
  <h3>React Product Application</h3>

  <p>
    A product application developed using React that fetches
    product data from an API and displays the products in a
    responsive card layout.
  </p>

  <p>
    <strong>Technologies:</strong> React, JavaScript, HTML, CSS, API
  </p>

<a href="#" className="project-button" target="_blank" rel="noopener noreferrer">View Project</a>
</div>

<div className="project-card">
  <h3>Vehicle Speed Detection System</h3>

  <p>
    An Arduino-based system that detects vehicle speed using
    IR sensors and displays the calculated speed.
  </p>

  <p>
    <strong>Technologies:</strong> Arduino, IR Sensors, Embedded C
  </p>

<a href="#" className="project-button" target="_blank" rel="noopener noreferrer">View Project</a>
</div>

  </div>
</section>

<section className="education" id="education">
  <h2>Education</h2>

  <div className="education-container">

    <div className="education-card">
      <h3>B.Tech</h3>
      <h4>Electronics and Communication Engineering</h4>
      <p>2021 - 2025</p>
      <p>Percentage: 72%</p>
    </div>

    <div className="education-card">
      <h3>Diploma</h3>
      <h4>Electronics and Communication Engineering</h4>
      <p>Percentage: 76%</p>
    </div>

  </div>
</section>

<section className="contact" id="contact">
  <h2>Contact Me</h2>

  <p>Email: <a href="mailto:hirajafsal@gmail.com">hirajafsal@gmail.com</a></p>
  <p>Phone: <a href="tel:+919080624755">+91 9080624755</a></p>

  <div className="contact-links">

    <a href="https://github.com/hirajafsal" target="_blank" rel="noopener noreferrer">GitHub</a>
    <a href="https://www.linkedin.com/in/hiraj-afsal-a-4410b331a/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
  </div>
</section>

<footer>
  <p>© 2026 HIRAJ AFSAL A. All Rights Reserved.</p>
</footer>
    </div>
    );
  }

export default App

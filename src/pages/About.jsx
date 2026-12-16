
function About() {
  return (
    <div className="about-page">

      <section className="about-hero">
        <div className="about-text">
          <p className="about-label">GET TO KNOW ME</p>

          <h1>Hello, I'm Riya</h1>

          <h3>Computer Science & Engineering Student</h3>

          <p>
            I am Riya Das, a 3rd semester CSE student.
            I am passionate about technology, programming,
            and learning new things. I enjoy exploring
            web development and improving my technical skills.
          </p>

          <button onClick={() => window.location.href = "/items"}>
            Explore My Collection
          </button>
        </div>

      </section>

      <section className="about-details">
        <h2>About Me</h2>

        <p><strong>Name:</strong> Riya Das</p>
        <p><strong>Department:</strong> Computer Science & Engineering</p>
        <p><strong>Semester:</strong> 3rd Semester</p>
        <p><strong>Interests:</strong> Programming, Web Development, Technology</p>
      </section>

    </div>
  );
}

export default About;

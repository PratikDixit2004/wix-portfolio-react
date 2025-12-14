const Contact = () => {
  return (
    <section className="contact-section page">
      <div className="contact-modern">
        <h1 className="contact-title">Let's Connect</h1>

        <p className="contact-subtitle">
          Reach out for internships, collaborations or tech discussions — I’ll respond quickly.
        </p>

        <div className="contact-details">
          <p>
            <strong>Email:</strong> pratikdixit775@gmail.com
          </p>
          <p>
            <strong>Phone:</strong> +91 8931833147
          </p>
          <p>
            <strong>Location:</strong> Lucknow, Uttar Pradesh
          </p>
        </div>

        <a
          href="https://www.linkedin.com/in/pratik-dixit-898705327/"
          target="_blank"
          rel="noreferrer"
          className="linkedin-btn"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
};

export default Contact;

import profileImg from "../assets/profile.jpg";

const Home = () => {
  return (
    <section className="home-section page">
      <div className="home-container">
        <div className="home-left">
          <h1 className="home-title">Hi, I'm Pratik.</h1>

          <h2 className="home-subtitle">
            CSE Student • Developer • Problem Solver
          </h2>

          <p className="home-text">
            I build clean and functional digital experiences using Java,
            Python, C++, C and modern web technologies.
          </p>

          <p className="home-text">
            I enjoy turning ideas into working projects and learning tools
            that make software reliable and useful.
          </p>
        </div>

        <div className="home-right">
          <img
            src={profileImg}
            alt="Pratik Dixit"
            className="home-profile-img"
          />
        </div>
      </div>
    </section>
  );
};

export default Home;

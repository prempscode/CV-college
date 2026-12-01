import { Link } from "react-router-dom";

const About = () => {
  return (
    <>
      <div className="title">
        <title>About | Prem PS</title>
        <h1>About</h1>
      </div>
      <div className="body">
        <div className="link-section section-head ">
          <h3>Links</h3>
          <div className="lists">
            <ul>
              <li>
                <span>Github:</span>
                <a href="https://github.com/prempscode">@prempscode</a>
              </li>

              <li>
                <span>LinkedIn:</span>
                <a href="https://www.linkedin.com/in/prempscode/">
                  https://www.linkedin.com/in/prempscode/
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="me-section section-head ">
          <h3>Me</h3>
          <p>📍 Odisha, India 🇮🇳</p>
        </div>

        <div className="interest-section section-head ">
          <h3>Interest</h3>
          <p>A few things I like to do in my free time:</p>
          <div className="lists">
            <ul>
              <li>
                <span>🚶‍♀️</span>
                <span>Exploring new teach products.</span>
              </li>
              <li>
                <span>💻</span>
                <span>Trying installing new OS.</span>
              </li>
              <li>
                <span>🧹</span>
                <span>Cleaning my Gadgets.</span>
              </li>
              <li>
                <span>👨‍👩‍👧‍👦</span>
                <span>Spending time with my family.</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="education-section section-head ">
          <h3>Education</h3>
          <p className="college">
            <span>
              🎓Institute of Technical Education and Research (ITER), SOA
              University
            </span>
            <p className="course">- Bachelor of Computer Applications (BCA)</p>
            <p className="expected-date">-- Graduation: October 2027 </p>
          </p>
        </div>
      </div>
      <Link to={"/college"}>Certifications & Projects →</Link>
    </>
  );
};

export default About;

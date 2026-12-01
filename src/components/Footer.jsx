import { Link } from "react-router-dom";
import "./index.css";
const Footer = () => {
  return (
    <div className="footer-content">
      <div className="line"></div>
      <div className="footer-data">
        <Link
          className="f-link"
          to="https://github.com/prempscode"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </Link>
        <Link
          className="f-link"
          to="https://www.linkedin.com/in/prempscode/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Linkedin
        </Link>
      </div>
    </div>
  );
};

export default Footer;

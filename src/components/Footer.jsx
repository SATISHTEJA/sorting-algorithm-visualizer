import { FaGithub, FaLinkedin,FaEnvelope } from "react-icons/fa";
import "../styles/Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-left">
        <p>© Comparative Study of Sorting Algorithms | All Rights Reserved</p>
      </div>

      <div className="footer-right">
        <a
          href="https://github.com/SATISHTEJA/sorting-algorithm-visualizer"
          target="_blank"
          rel="noreferrer"
        >
          <FaGithub />
        </a>

        <a
          href="https://www.linkedin.com/in/vemulasatishteja/"
          target="_blank"
          rel="noreferrer"
        >
          <FaLinkedin />
        </a>

        <a
          href="mailto:satishteja4554@gmail.com"
          target="_blank"
          rel="noreferrer"
        >
          <FaEnvelope />
        </a>
      </div>
    </footer>
  );
}

export default Footer;
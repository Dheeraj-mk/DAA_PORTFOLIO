import { studentInfo } from '../data/studentInfo';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-inner">
          <div className="footer-identity">
            <span className="footer-name">{studentInfo.name}</span>
            <span className="footer-course">
              {studentInfo.subjectTitle} &middot; {studentInfo.semesterLabel}
            </span>
          </div>

          <div className="footer-meta">
            <span className="badge badge-neutral">USN: {studentInfo.usn}</span>
            <span className="badge badge-neutral">
              Roll No: {studentInfo.rollNumber}
            </span>
          </div>
        </div>

        <div className="footer-divider">
          <span>
            &copy; {currentYear} {studentInfo.name}. All rights reserved.
          </span>
          <span>Self-Learning Assignment Academic Portfolio</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

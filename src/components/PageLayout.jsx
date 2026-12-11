import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import BackToTop from './BackToTop';
import './PageLayout.css';

function PageLayout({ children }) {
  return (
    <div className="page-layout">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Navbar />
      <main id="main-content" className="page-main">
        <div className="container fade-in">{children ?? <Outlet />}</div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}

export default PageLayout;

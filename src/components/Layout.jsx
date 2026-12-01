import Navbar from "./Navbar";
import Foorter from "./Footer";
import "./index.css";

const Layout = ({ children }) => {
  return (
    <>
      <div className="layout">
        <header>
          <Navbar />
        </header>
        <main className="main-content">{children}</main>

        <footer className="footer-content">
          <Foorter />
        </footer>
      </div>
    </>
  );
};

export default Layout;

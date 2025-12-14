import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import DarkModeToggle from "./DarkModeToggle";

export default function Navbar() {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="site-header"
    >
      <div className="container header-inner">
        <div className="logo">PRATIK DIXIT</div>

        <nav className="nav">
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/projects">PROJECTS</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>

        {/* I added 'marginRight: 150px' to push the button away from the overlay */}
        <div 
          className="nav-actions" 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '16px',
            marginRight: '150px' 
          }}
        >
          <DarkModeToggle />
        </div>

      </div>
    </motion.header>
  );
}
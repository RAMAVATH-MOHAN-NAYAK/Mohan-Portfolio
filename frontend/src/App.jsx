import React, {useEffect, useState, Suspense} from 'react'
import Projects from './components/Projects'
import About from './components/About'
import Contact from './components/Contact'
import Hero3D from './components/Hero3D'
import Skills from './components/Skills';
import '@fortawesome/fontawesome-free/css/all.css';
import './styles.css';

export default function App(){
    const [theme, setTheme] = useState('default-mode');

  const toggleTheme = () => {
    if (theme === 'default-mode') {
      setTheme('dark-mode');
    } else if (theme === 'dark-mode') {
      setTheme('light-mode');
    } else {
      setTheme('default-mode');
    }
  };
  useEffect(() => {
    document.body.className = theme; // Dynamically update the body class
  }, [theme]);
  return (
    <div className={`app ${theme}`}>
      <div className="animated-bg" />
      <div className="content">
        <header className="site-header">
          <div>
            <h1 className="name">Mohan Nayak</h1>
            <p className="tag">
      <span className="dynamic-text">
        Software Developer + • MERN Stack Developer • AI/ML Enthusiast  
      </span></p>
          </div>
          <nav className="nav">
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <section className="hero">
          <div className="hero-text">
            <h2>Hi — I make delightful product experiences.</h2>
            <p>Problem Solver, MERN Stack Web Developer</p>
          </div>
          <Suspense fallback={<div style={{width:360,height:240}}>Loading 3D...</div>}>
            <Hero3D />
          </Suspense>
        </section>

        <Projects />
        <Skills />
        <About />
        <Contact />

        {/* <footer className="foot">© {new Date().getFullYear()} Mohan Nayak.</footer> */}
  <footer className="foot">
  
  <p>Connect with me:</p>
  <div className="social-links">
    <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-twitter"></i>
    </a>
    <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-instagram"></i>
    </a>
    <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-linkedin"></i>
    </a>
    <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-facebook"></i>
    </a>
    <a href="https://github.com" target="_blank" rel="noopener noreferrer">
      <i className="fab fa-github"></i>
    </a>
  </div>
  <br />
    <p>© {new Date().getFullYear()} Mohan Nayak. All rights reserved.</p>   

</footer>
      </div>

      
      {/* Theme Toggle Button */}
      <div className="theme-toggle" onClick={toggleTheme}>
        {theme === 'default-mode' && <img src="/images/power.png" alt="Default Mode" />}
        {theme === 'dark-mode' && <img src="/images/moon.png" alt="Dark Mode" />}
        {theme === 'light-mode' && <img src="/images/light.png" alt="Light Mode" />}
      </div>
    </div>
  );
}

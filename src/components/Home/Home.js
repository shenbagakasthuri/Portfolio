import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <section className="home">
      <div className="floating-bg">
        <div className="circle c1"></div>
        <div className="circle c2"></div>
        <div className="circle c3"></div>
        <div className="circle c4"></div>
      </div>

      <div className="home-content">
        <h2 className="greeting">👋 Hello, I'm</h2>
        <h1 className="name">Shenbaga Kasthuri</h1>
        <h3 className="role">Creative Developer & Tech Explorer</h3>
        <p className="intro">
          I love designing clean interfaces, building web applications, and exploring innovative digital solutions.
          <br />Let’s create something beautiful and meaningful together.
        </p>
        <div className="buttons">
          <button className="explore-btn" onClick={() => navigate("/about")}>
            🚀 Explore My Work
          </button>
          <button className="contact-btn" onClick={() => navigate("/contact")}>
            ✉️ Contact Me
          </button>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll Down</span>
        <div className="mouse"></div>
      </div>
    </section>
  );
};

export default Home;

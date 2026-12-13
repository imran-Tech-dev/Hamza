
import React from "react";

function Hero() {
  return (
    <>
      <style>{`
        .ah-hero {
          min-height: 90vh;
          background: radial-gradient(circle at 75% 50%, #123b78, transparent 35%),
          linear-gradient(135deg, #030712, #07152e);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 80px 8%;
          overflow: hidden;
          position: relative;
          color: white;
          font-family: Arial, sans-serif;
        }

        .ah-hero-content {
          max-width: 600px;
          position: relative;
          z-index: 2;
          animation: ahFade 1s ease;
        }

        .ah-label {
          display: inline-block;
          padding: 10px 20px;
          border: 1px solid #268bff;
          border-radius: 30px;
          color: #63b4ff;
          background: #0b2850;
          font-size: 13px;
          letter-spacing: 2px;
          margin-bottom: 25px;
        }

        .ah-hero-content h1 {
          font-size: clamp(48px, 6vw, 85px);
          line-height: 1.05;
          font-weight: 900;
          letter-spacing: -3px;
        }

        .ah-hero-content h1 span {
          color: #318bff;
          text-shadow: 0 0 30px #1677ff88;
        }

        .ah-hero-content h2 {
          font-size: 25px;
          color: #a9c5e9;
          margin: 22px 0;
          font-weight: 400;
        }

        .ah-hero-content p {
          color: #94a9c7;
          font-size: 16px;
          line-height: 1.8;
          max-width: 500px;
          margin-bottom: 35px;
        }

        .ah-buttons {
          display: flex;
          gap: 18px;
          flex-wrap: wrap;
        }

        .ah-btn {
          padding: 15px 28px;
          text-decoration: none;
          border-radius: 8px;
          font-weight: bold;
          transition: .3s;
        }

        .ah-primary {
          background: #1677ff;
          color: white;
          box-shadow: 0 0 25px #1677ff55;
        }

        .ah-secondary {
          border: 1px solid #318bff;
          color: white;
        }

        .ah-btn:hover {
          transform: translateY(-6px);
          box-shadow: 0 0 30px #1677ff88;
        }

        .ah-visual {
          width: 420px;
          height: 450px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          perspective: 1000px;
        }

        .ah-image-frame {
          width: 300px;
          height: 360px;
          border-radius: 25px;
          padding: 5px;
          background: linear-gradient(135deg, #318bff, #06152f, #48c5ff);
          box-shadow: 0 0 45px #1677ff66;
          animation: ahImageFloat 5s ease-in-out infinite;
          transform-style: preserve-3d;
          transition: .5s;
        }

        .ah-image-frame:hover {
          transform: rotateY(-8deg) rotateX(5deg) scale(1.04);
        }

        .ah-image-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 21px;
          display: block;
        }

        .ah-orbit {
          position: absolute;
          width: 380px;
          height: 380px;
          border: 2px solid #318bff77;
          border-radius: 50%;
          transform: rotateX(65deg) rotateY(20deg);
          animation: ahOrbit 8s linear infinite;
          pointer-events: none;
        }

        .ah-orbit.two {
          width: 320px;
          height: 320px;
          transform: rotateY(65deg);
          border-color: #65baff77;
        }

        .ah-floating {
          position: absolute;
          padding: 13px 18px;
          background: #10294b;
          border: 1px solid #318bff;
          border-radius: 10px;
          color: #b8ddff;
          font-size: 13px;
          box-shadow: 0 0 20px #1677ff44;
          animation: ahFloat 4s ease-in-out infinite;
        }

        .ah-float-one {
          top: 20px;
          right: -20px;
        }

        .ah-float-two {
          bottom: 35px;
          left: -25px;
          animation-delay: 1s;
        }

        @keyframes ahOrbit {
          to { transform: rotateX(65deg) rotateY(380deg); }
        }

        @keyframes ahFloat {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -18px; }
        }

        @keyframes ahImageFloat {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -15px; }
        }

        @keyframes ahFade {
          from { opacity: 0; transform: translateY(35px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @media(max-width: 900px) {
          .ah-hero {
            flex-direction: column;
            text-align: center;
            padding: 80px 6%;
          }

          .ah-hero-content p {
            margin-left: auto;
            margin-right: auto;
          }

          .ah-buttons { justify-content: center; }

          .ah-visual {
            margin-top: 60px;
            transform: scale(.85);
          }
        }

        @media(max-width: 500px) {
          .ah-hero-content h1 { font-size: 48px; }
          .ah-hero-content h2 { font-size: 20px; }
          .ah-visual { transform: scale(.72); }
        }
      `}</style>

      <section className="ah-hero" id="home">

        <div className="ah-hero-content">

          <div className="ah-label">
            ✦ AVAILABLE FOR PROJECTS
          </div>

          <h1>
            I'M <span>HAMZA</span>
            <br />
            CREATIVE
            <br />
            DEVELOPER.
          </h1>

          <h2>Professional Web Developer</h2>

          <p>
            I build modern, creative and responsive websites
            with powerful designs, smooth animations and
            amazing digital experiences.
          </p>

          <div className="ah-buttons">
            <a href="#projects" className="ah-btn ah-primary">
              Explore My Work ↗
            </a>

            <a href="#contact" className="ah-btn ah-secondary">
              Contact Me
            </a>
          </div>

        </div>

        <div className="ah-visual">

          <div className="ah-orbit"></div>
          <div className="ah-orbit two"></div>

          <div className="ah-image-frame">
            <img src="/hero.png" alt="Hamza Profile" />
          </div>

          <div className="ah-floating ah-float-one">
            ⚡ Creative Developer
          </div>

          <div className="ah-floating ah-float-two">
            💻 React.js Developer
          </div>

        </div>

      </section>
    </>
  );
}

export default Hero;

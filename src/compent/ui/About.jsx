
import React from "react";

function About() {
  return (
    <>
      <style>{`
        .hm-about {
          position: relative;
          min-height: 750px;
          padding: 110px 8%;
          background: #050b18;
          color: white;
          overflow: hidden;
          font-family: Arial, sans-serif;
        }

        .hm-about-container {
          max-width: 1250px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 80px;
          align-items: center;
        }

        .hm-about-label {
          color: #48a5ff;
          letter-spacing: 4px;
          font-size: 13px;
          font-weight: bold;
          margin-bottom: 20px;
        }

        .hm-about-text h2 {
          font-size: clamp(40px, 5vw, 65px);
          line-height: 1.1;
          margin-bottom: 25px;
          letter-spacing: -2px;
        }

        .hm-about-text h2 span {
          color: #318bff;
          text-shadow: 0 0 25px #1677ff66;
        }

        .hm-about-text p {
          color: #9aacc7;
          font-size: 16px;
          line-height: 1.9;
          margin-bottom: 20px;
        }

        .hm-about-info {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px;
          margin-top: 35px;
        }

        .hm-info-box {
          padding: 20px;
          border: 1px solid #183c6c;
          background: linear-gradient(135deg, #0c1d36, #071326);
          border-radius: 12px;
          transition: .4s;
        }

        .hm-info-box:hover {
          transform: translateY(-7px);
          border-color: #318bff;
          box-shadow: 0 10px 30px #1677ff22;
        }

        .hm-info-box h3 {
          color: #318bff;
          font-size: 22px;
          margin-bottom: 8px;
        }

        .hm-info-box span {
          color: #aabbd3;
          font-size: 13px;
        }

        .hm-about-btn {
          display: inline-block;
          margin-top: 35px;
          padding: 15px 28px;
          background: #1677ff;
          border-radius: 8px;
          color: white;
          text-decoration: none;
          font-weight: bold;
          transition: .3s;
          box-shadow: 0 0 20px #1677ff44;
        }

        .hm-about-btn:hover {
          transform: translateY(-5px);
          box-shadow: 0 0 35px #1677ff88;
        }

        .hm-about-visual {
          display: flex;
          justify-content: center;
          align-items: center;
          min-height: 450px;
          perspective: 1000px;
        }

        .hm-profile-card {
          width: 320px;
          height: 390px;
          position: relative;
          transform-style: preserve-3d;
          transform: rotateY(-12deg) rotateX(5deg);
          border: 1px solid #318bff88;
          border-radius: 25px;
          background: linear-gradient(145deg, #10294b, #050d1e);
          box-shadow: 20px 25px 70px #0008, 0 0 40px #1677ff22;
          animation: hmFloat 5s ease-in-out infinite;
          transition: .5s;
        }

        .hm-profile-card:hover {
          transform: rotateY(0deg) rotateX(0deg) scale(1.04);
        }

        .hm-profile-card img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 24px;
          display: block;
        }

        .hm-profile-caption {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 100%;
          padding: 25px 15px;
          text-align: center;
          background: linear-gradient(transparent, #020817);
          border-radius: 0 0 24px 24px;
        }

        .hm-profile-caption h3 {
          font-size: 27px;
          letter-spacing: 3px;
        }

        .hm-profile-caption p {
          color: #69b5ff;
          margin-top: 10px;
          font-size: 13px;
          letter-spacing: 2px;
        }

        .hm-profile-tag {
          position: absolute;
          padding: 12px 18px;
          background: #0d2546;
          border: 1px solid #318bff;
          border-radius: 10px;
          color: #a9d7ff;
          font-size: 12px;
          box-shadow: 0 0 20px #1677ff33;
        }

        .hm-tag-one { top: 25px; right: -35px; }
        .hm-tag-two { bottom: 35px; left: -45px; }

        @keyframes hmFloat {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -15px; }
        }

        @media(max-width: 850px) {
          .hm-about-container {
            grid-template-columns: 1fr;
            gap: 60px;
          }

          .hm-about-text { text-align: center; }
          .hm-about-visual { min-height: 420px; }
          .hm-about-info { text-align: left; }
        }

        @media(max-width: 480px) {
          .hm-about { padding: 80px 6%; }

          .hm-profile-card {
            width: 260px;
            height: 340px;
          }

          .hm-tag-one { right: -10px; }
          .hm-tag-two { left: -10px; }
        }
      `}</style>

      <section className="hm-about" id="about">

        <div className="hm-about-container">

          <div className="hm-about-text">

            <div className="hm-about-label">
              ✦ ABOUT ME
            </div>

            <h2>
              WHO IS
              <br />
              <span>HAMZA?</span>
            </h2>

            <p>
              Hello! I'm Hamza, a passionate Web Developer
              who loves creating modern, creative and
              professional websites.
            </p>

            <p>
              I specialize in frontend and backend development.
              My goal is to transform creative ideas into
              beautiful, responsive and user-friendly
              digital experiences.
            </p>

            <div className="hm-about-info">

              <div className="hm-info-box">
                <h3>01</h3>
                <span>Creative Design</span>
              </div>

              <div className="hm-info-box">
                <h3>02</h3>
                <span>Web Development</span>
              </div>

              <div className="hm-info-box">
                <h3>03</h3>
                <span>Responsive Websites</span>
              </div>

              <div className="hm-info-box">
                <h3>04</h3>
                <span>Modern Technology</span>
              </div>

            </div>

            <a href="#contact" className="hm-about-btn">
              Let's Work Together ↗
            </a>

          </div>

          <div className="hm-about-visual">

            <div className="hm-profile-card">

              <img src="/about.png" alt="Hamza About Profile" />

              <div className="hm-profile-caption">
                <h3>HAMZA</h3>
                <p>WEB DEVELOPER</p>
              </div>

              <div className="hm-profile-tag hm-tag-one">
                ✦ Creative Mind
              </div>

              <div className="hm-profile-tag hm-tag-two">
                💻 Developer
              </div>

            </div>

          </div>

        </div>

      </section>
    </>
  );
}

export default About;



import React from "react";

function Skill() {
  const skills = [
    { name: "HTML5", level: "99%", icon: "🌐", value: 95 },
    { name: "CSS3", level: "93%", icon: "🎨", value: 90 },
    { name: "JavaScript", level: "91%", icon: "⚡", value: 80 },
    { name: "React.js", level: "85%", icon: "⚛️", value: 85 },
   
  ];

  return (
    <>
      <style>{`
        .hm-skills {
          padding: 110px 8%;
          background: #030916;
          color: white;
          font-family: Arial, sans-serif;
          position: relative;
          overflow: hidden;
        }

        .hm-skills::before {
          content: "";
          position: absolute;
          width: 350px;
          height: 350px;
          background: #087bff;
          filter: blur(160px);
          opacity: .12;
          right: -100px;
          top: 20%;
        }

        .hm-skills-container {
          max-width: 1250px;
          margin: auto;
          position: relative;
          z-index: 2;
        }

        .hm-skills-heading {
          text-align: center;
          margin-bottom: 65px;
        }

        .hm-skills-heading span {
          color: #48a5ff;
          font-size: 13px;
          letter-spacing: 4px;
          font-weight: bold;
        }

        .hm-skills-heading h2 {
          font-size: clamp(38px, 5vw, 60px);
          margin: 18px 0;
        }

        .hm-skills-heading h2 strong {
          color: #318bff;
        }

        .hm-skills-heading p {
          color: #91a6c5;
          line-height: 1.8;
          max-width: 550px;
          margin: auto;
        }

        .hm-skills-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
        }

        .hm-skill-card {
          padding: 30px;
          border-radius: 18px;
          border: 1px solid #183b69;
          background: linear-gradient(145deg, #10213b, #07101f);
          transition: .4s;
          transform-style: preserve-3d;
        }

        .hm-skill-card:hover {
          transform: translateY(-12px) rotateX(5deg);
          border-color: #318bff;
          box-shadow: 0 15px 40px #1677ff30;
        }

        .hm-skill-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 25px;
        }

        .hm-skill-icon {
          width: 55px;
          height: 55px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #10366a;
          border-radius: 14px;
          font-size: 27px;
          box-shadow: 0 0 20px #1677ff33;
        }

        .hm-skill-level {
          color: #48a5ff;
          font-size: 15px;
          font-weight: bold;
        }

        .hm-skill-card h3 {
          font-size: 21px;
          margin-bottom: 20px;
        }

        .hm-progress {
          width: 100%;
          height: 8px;
          background: #1b2b44;
          border-radius: 20px;
          overflow: hidden;
        }

        .hm-progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #1263db, #48b5ff);
          border-radius: 20px;
          box-shadow: 0 0 15px #1684ff;
          animation: hmGrow 1.5s ease forwards;
        }

        .hm-skills-bottom {
          margin-top: 65px;
          text-align: center;
          padding: 35px;
          border: 1px solid #194478;
          border-radius: 18px;
          background: linear-gradient(120deg, #0b2040, #071326);
        }

        .hm-skills-bottom h3 {
          font-size: 26px;
          margin-bottom: 12px;
        }

        .hm-skills-bottom p {
          color: #9aacc7;
          line-height: 1.8;
        }

        @keyframes hmGrow {
          from { width: 0; }
        }

        @media(max-width: 900px) {
          .hm-skills-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 550px) {
          .hm-skills {
            padding: 80px 6%;
          }

          .hm-skills-grid {
            grid-template-columns: 1fr;
          }

          .hm-skill-card {
            padding: 25px;
          }
        }
      `}</style>

      <section className="hm-skills" id="skills">

        <div className="hm-skills-container">

          <div className="hm-skills-heading">
            <span>✦ MY EXPERTISE</span>

            <h2>
              MY <strong>SKILLS</strong>
            </h2>

            <p>
              Technologies and tools I use to transform
              creative ideas into modern digital experiences.
            </p>
          </div>

          <div className="hm-skills-grid">

            {skills.map((skill, index) => (
              <div className="hm-skill-card" key={index}>

                <div className="hm-skill-top">

                  <div className="hm-skill-icon">
                    {skill.icon}
                  </div>

                  <span className="hm-skill-level">
                    {skill.level}
                  </span>

                </div>

                <h3>{skill.name}</h3>

                <div className="hm-progress">
                  <div
                    className="hm-progress-fill"
                    style={{ width: skill.value + "%" }}
                  ></div>
                </div>

              </div>
            ))}

          </div>

          <div className="hm-skills-bottom">
            <h3>Always Learning, Always Growing 🚀</h3>
            <p>
              I continuously explore new technologies
              and improve my development skills.
            </p>
          </div>

        </div>

      </section>
    </>
  );
}

export default Skill;

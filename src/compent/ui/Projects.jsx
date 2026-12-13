
import React from "react";

function Projects() {
  const projects = [
    {
      title: "Brother Protection",
      category: "Business Website",
      description: "Professional security services website.",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=800",
      demo: "#",
      github: "#",
    },
    {
      title: "Personal Portfolio",
      category: "Portfolio Website",
      description: "Modern and responsive personal portfolio.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
      demo: "#",
      github: "#",
    },
    {
      title: "E-Commerce Website",
      category: "Web Application",
      description: "Modern online shopping experience.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800",
      demo: "#",
      github: "#",
    },
  ];

  const team = [
    {
      name: "Hamza Amjad",
      role: "Frontend Expert and React.js Developer",
      image: "public/hero.png",
    },
    {
      name: "Imran ",
      role: "UI/UX Designer",
      image: "public/teammember2.png",
    },
    {
      name: "Ahmad Raza",
      role: "Styleing & Animation Expert",
      image: "public/teammember1.jpeg",
    },
  ];

  return (
    <div className="pt-main">

      <style>{`
        .pt-main {
          background: #080d1c;
          color: white;
          padding: 90px 8%;
          font-family: Arial, sans-serif;
        }

        .pt-main * {
          box-sizing: border-box;
        }

        .pt-title {
          text-align: center;
          font-size: 44px;
          margin-bottom: 12px;
        }

        .pt-title span {
          color: #00bfff;
        }

        .pt-subtitle {
          text-align: center;
          color: #aab4cc;
          margin-bottom: 50px;
        }

        .pt-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 30px;
        }

        .pt-card {
          background: #101a32;
          border: 1px solid #203657;
          border-radius: 18px;
          overflow: hidden;
          transition: 0.4s;
        }

        .pt-card:hover {
          transform: translateY(-12px);
          border-color: #00bfff;
          box-shadow: 0 12px 35px #00bfff30;
        }

        .pt-image {
          width: 100%;
          height: 210px;
          overflow: hidden;
        }

        .pt-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s;
        }

        .pt-card:hover .pt-image img {
          transform: scale(1.1);
        }

        .pt-content {
          padding: 25px;
        }

        .pt-content small {
          color: #00bfff;
        }

        .pt-content h3 {
          font-size: 23px;
          margin: 12px 0;
        }

        .pt-content p {
          color: #aab4cc;
          line-height: 1.7;
        }

        .pt-links {
          display: flex;
          gap: 12px;
          margin-top: 20px;
        }

        .pt-links a {
          background: #0077b6;
          color: white;
          padding: 11px 15px;
          border-radius: 7px;
          text-decoration: none;
          font-size: 13px;
          transition: 0.3s;
        }

        .pt-links a:hover {
          background: #00bfff;
          color: #080d1c;
        }

        .pt-team {
          margin-top: 120px;
        }

        .pt-team-card {
          background: #101a32;
          border: 1px solid #203657;
          border-radius: 18px;
          text-align: center;
          padding: 30px 20px;
          transition: 0.4s;
        }

        .pt-team-card:hover {
          transform: translateY(-10px);
          border-color: #00bfff;
          box-shadow: 0 12px 35px #00bfff30;
        }

        .pt-team-card img {
          width: 125px;
          height: 125px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #00bfff;
        }

        .pt-team-card h3 {
          margin: 18px 0 8px;
        }

        .pt-team-card p {
          color: #00bfff;
          font-size: 14px;
        }

        @media(max-width: 600px) {
          .pt-main {
            padding: 65px 5%;
          }

          .pt-title {
            font-size: 34px;
          }
        }
      `}</style>

      {/* PROJECTS */}

      <section id="projects">

        <h1 className="pt-title">
          My <span>Projects</span>
        </h1>

        <p className="pt-subtitle">
          Explore My Latest Creative Work
        </p>

        <div className="pt-grid">

          {projects.map((project, index) => (
            <div className="pt-card" key={index}>

              <div className="pt-image">
                <img src={project.image} alt={project.title} />
              </div>

              <div className="pt-content">
                <small>{project.category}</small>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="pt-links">
                  <a href={project.demo}>Live Demo ↗</a>
                  <a href={project.github}>GitHub ↗</a>
                </div>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* TEAM */}

      <section className="pt-team" id="team">

        <h1 className="pt-title">
          My <span>Team</span>
        </h1>

        <p className="pt-subtitle">
          Meet Our Creative Team
        </p>

        <div className="pt-grid">

          {team.map((member, index) => (
            <div className="pt-team-card" key={index}>

              <img src={member.image} alt={member.name} />

              <h3>{member.name}</h3>

              <p>{member.role}</p>

            </div>
          ))}

        </div>

      </section>

    </div>
  );
}

export default Projects;

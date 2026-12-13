
import React from "react";

function Showcase() {

  const websites = [
    {
      title: "Business Website",
      category: "Corporate",
      image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=700",
      description: "Modern professional business website concept."
    },
    {
      title: "E-Commerce Store",
      category: "Shopping",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=700",
      description: "Creative online shopping store concept."
    },
    {
      title: "Personal Portfolio",
      category: "Portfolio",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=700",
      description: "Professional developer portfolio concept."
    },
    {
      title: "Restaurant Website",
      category: "Food & Restaurant",
      image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700",
      description: "Elegant restaurant and food website concept."
    },
    {
      title: "Travel Website",
      category: "Travel",
      image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=700",
      description: "Beautiful travel and tourism website concept."
    },
    {
      title: "Real Estate Website",
      category: "Property",
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=700",
      description: "Modern property listing website concept."
    },
    {
      title: "Education Website",
      category: "Education",
      image: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=700",
      description: "Professional online learning website concept."
    },
    {
      title: "Fitness Website",
      category: "Fitness",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=700",
      description: "Modern gym and fitness website concept."
    },
    {
      title: "Dashboard Design",
      category: "Web Application",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=700",
      description: "Creative business analytics dashboard concept."
    }
  ];

  return (
    <section className="gallery-section" id="showcase">

      <style>{`

        .gallery-section {
          background: #080d1c;
          color: white;
          padding: 90px 7%;
          font-family: Arial, sans-serif;
        }

        .gallery-section * {
          box-sizing: border-box;
        }

        .gallery-heading {
          text-align: center;
          font-size: 43px;
          margin-bottom: 15px;
        }

        .gallery-heading span {
          color: #00bfff;
        }

        .gallery-subtitle {
          text-align: center;
          color: #aab4cc;
          margin-bottom: 50px;
          line-height: 1.8;
        }

        .gallery-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 25px;
          max-width: 1250px;
          margin: auto;
        }

        .gallery-card {
          background: #101a32;
          border: 1px solid #203657;
          border-radius: 17px;
          overflow: hidden;
          transition: 0.4s;
        }

        .gallery-card:hover {
          transform: translateY(-10px);
          border-color: #00bfff;
          box-shadow: 0 12px 35px #00bfff25;
        }

        .gallery-image {
          height: 210px;
          overflow: hidden;
        }

        .gallery-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s;
        }

        .gallery-card:hover img {
          transform: scale(1.1);
        }

        .gallery-content {
          padding: 23px;
        }

        .gallery-category {
          display: inline-block;
          color: #00bfff;
          background: #00bfff18;
          padding: 7px 12px;
          border-radius: 20px;
          font-size: 11px;
        }

        .gallery-content h3 {
          font-size: 21px;
          margin: 16px 0 10px;
        }

        .gallery-content p {
          color: #aab4cc;
          font-size: 13px;
          line-height: 1.8;
          min-height: 45px;
        }

        .gallery-button {
          display: inline-block;
          margin-top: 15px;
          padding: 11px 18px;
          background: #0077b6;
          color: white;
          border-radius: 7px;
          text-decoration: none;
          font-size: 13px;
          transition: 0.3s;
        }

        .gallery-button:hover {
          background: #00bfff;
          color: #080d1c;
        }

        .gallery-bottom {
          text-align: center;
          margin-top: 65px;
          padding: 35px 20px;
          border: 1px solid #203657;
          border-radius: 17px;
          background: #101a32;
        }

        .gallery-bottom h2 {
          font-size: 27px;
        }

        .gallery-bottom p {
          color: #aab4cc;
          line-height: 1.8;
        }

        .gallery-bottom a {
          display: inline-block;
          margin-top: 12px;
          background: #0077b6;
          color: white;
          text-decoration: none;
          padding: 13px 23px;
          border-radius: 8px;
        }

        @media(max-width: 950px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media(max-width: 600px) {
          .gallery-grid {
            grid-template-columns: 1fr;
          }

          .gallery-heading {
            font-size: 33px;
          }

          .gallery-section {
            padding: 65px 5%;
          }
        }

      `}</style>

      <h1 className="gallery-heading">
        Creative <span>Showcase</span>
      </h1>

      <p className="gallery-subtitle">
        Explore Different Website Designs & Digital Experiences
        <br />
        Creative Ideas. Modern Designs. Professional Concepts.
      </p>

      <div className="gallery-grid">

        {websites.map((website, index) => (

          <div className="gallery-card" key={index}>

            <div className="gallery-image">
              <img
                src={website.image}
                alt={website.title}
                loading="lazy"
              />
            </div>

            <div className="gallery-content">

              <span className="gallery-category">
                {website.category}
              </span>

              <h3>{website.title}</h3>

              <p>{website.description}</p>

              <a href="#contact" className="gallery-button">
                View Project ↗
              </a>

            </div>

          </div>

        ))}

      </div>

      <div className="gallery-bottom">

        <h2>Have An Idea For Your Website?</h2>

        <p>
          Let's create something amazing together.
        </p>

        <a href="#contact">
          Contact Me ↗
        </a>

      </div>

    </section>
  );
}

export default Showcase;

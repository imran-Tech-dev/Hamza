
import React from "react";

function Cards() {

  const cards = [
    {
      icon: "💻",
      title: "Web Development",
      description: "I create modern, responsive and professional websites using modern web technologies.",
      number: "01"
    },
    {
      icon: "🎨",
      title: "UI / UX Design",
      description: "I design clean, attractive and user-friendly website interfaces.",
      number: "02"
    },
    {
      icon: "⚡",
      title: "Frontend Development",
      description: "I build interactive websites with React, JavaScript, HTML and CSS.",
      number: "03"
    },
    {
      icon: "⚙️",
      title: "Backend Development",
      description: "I develop server-side functionality and dynamic web applications.",
      number: "04"
    },
    {
      icon: "📱",
      title: "Responsive Design",
      description: "I make websites that work smoothly on mobile, tablet and desktop.",
      number: "05"
    },
    {
      icon: "🚀",
      title: "Creative Solutions",
      description: "I turn creative ideas into practical digital experiences.",
      number: "06"
    }
  ];

  return (
    <section className="cards-section" id="services">

      <style>{`

        .cards-section {
          background: #080d1c;
          color: white;
          padding: 100px 8%;
          font-family: Arial, sans-serif;
        }

        .cards-section * {
          box-sizing: border-box;
        }

        .cards-heading {
          text-align: center;
          font-size: 44px;
          margin-bottom: 12px;
        }

        .cards-heading span {
          color: #00bfff;
        }

        .cards-subtitle {
          color: #aab4cc;
          text-align: center;
          margin-bottom: 60px;
        }

        .cards-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 28px;
        }

        .service-card {
          position: relative;
          padding: 35px 28px;
          min-height: 280px;
          background: linear-gradient(145deg, #14213e, #0b1328);
          border: 1px solid #203657;
          border-radius: 20px;
          overflow: hidden;
          transition: 0.4s ease;
          transform-style: preserve-3d;
        }

        .service-card:hover {
          transform: translateY(-12px) rotateX(3deg);
          border-color: #00bfff;
          box-shadow: 0 15px 40px #00bfff25;
        }

        .card-number {
          position: absolute;
          top: 15px;
          right: 20px;
          font-size: 35px;
          font-weight: bold;
          color: #ffffff12;
        }

        .card-icon {
          width: 65px;
          height: 65px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #00bfff18;
          border: 1px solid #00bfff50;
          border-radius: 16px;
          font-size: 32px;
          margin-bottom: 25px;
          transition: 0.4s;
        }

        .service-card:hover .card-icon {
          transform: rotateY(360deg);
          background: #00bfff30;
        }

        .service-card h3 {
          font-size: 22px;
          margin-bottom: 15px;
        }

        .service-card p {
          color: #aab4cc;
          font-size: 14px;
          line-height: 1.8;
        }

        .card-line {
          width: 40px;
          height: 3px;
          background: #00bfff;
          margin-top: 22px;
          transition: 0.4s;
        }

        .service-card:hover .card-line {
          width: 90px;
        }

        @media(max-width: 600px) {
          .cards-section {
            padding: 70px 5%;
          }

          .cards-heading {
            font-size: 34px;
          }
        }

      `}</style>

      <h1 className="cards-heading">
        My <span>Services</span>
      </h1>

      <p className="cards-subtitle">
        What I Can Do For You
      </p>

      <div className="cards-grid">

        {cards.map((card) => (

          <div className="service-card" key={card.number}>

            <span className="card-number">
              {card.number}
            </span>

            <div className="card-icon">
              {card.icon}
            </div>

            <h3>{card.title}</h3>

            <p>{card.description}</p>

            <div className="card-line"></div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Cards;

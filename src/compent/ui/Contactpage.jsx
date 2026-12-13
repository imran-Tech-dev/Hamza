
import React, { useState } from "react";

function Contactpage() {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = "your-email@example.com";

    const body = `
Name: ${formData.name}
Email: ${formData.email}

Message:
${formData.message}
    `;

    const mailto = `mailto:${email}?subject=${encodeURIComponent(
      formData.subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section className="contactpage" id="contact">

      <style>{`

        .contactpage {
          background: #080d1c;
          color: white;
          padding: 100px 8%;
          font-family: Arial, sans-serif;
        }

        .contactpage * {
          box-sizing: border-box;
        }

        .contact-heading {
          text-align: center;
          font-size: 45px;
          margin-bottom: 12px;
        }

        .contact-heading span {
          color: #00bfff;
        }

        .contact-subtitle {
          text-align: center;
          color: #aab4cc;
          margin-bottom: 60px;
        }

        .contact-container {
          max-width: 1100px;
          margin: auto;
          display: grid;
          grid-template-columns: 1fr 1.3fr;
          gap: 35px;
        }

        .contact-info,
        .contact-form {
          background: #101a32;
          border: 1px solid #203657;
          padding: 35px;
          border-radius: 20px;
        }

        .contact-info h2,
        .contact-form h2 {
          font-size: 27px;
          margin-bottom: 20px;
        }

        .contact-description {
          color: #aab4cc;
          line-height: 1.8;
          margin-bottom: 30px;
        }

        .contact-detail {
          display: flex;
          align-items: center;
          gap: 15px;
          margin-bottom: 25px;
        }

        .contact-icon {
          width: 48px;
          height: 48px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #00bfff20;
          border: 1px solid #00bfff50;
          border-radius: 12px;
          font-size: 22px;
        }

        .contact-detail h4 {
          margin: 0 0 7px;
        }

        .contact-detail p {
          color: #aab4cc;
          margin: 0;
          font-size: 14px;
        }

        .contact-socials {
          display: flex;
          gap: 12px;
          flex-wrap: wrap;
          margin-top: 30px;
        }

        .contact-socials a {
          background: #172846;
          color: #00bfff;
          padding: 11px 15px;
          border-radius: 8px;
          text-decoration: none;
          transition: 0.3s;
        }

        .contact-socials a:hover {
          background: #00bfff;
          color: #080d1c;
        }

        .contact-form input,
        .contact-form textarea {
          width: 100%;
          padding: 15px;
          margin-bottom: 18px;
          background: #080d1c;
          border: 1px solid #203657;
          border-radius: 9px;
          color: white;
          outline: none;
          font-size: 14px;
          font-family: inherit;
        }

        .contact-form input:focus,
        .contact-form textarea:focus {
          border-color: #00bfff;
        }

        .contact-form textarea {
          min-height: 150px;
          resize: vertical;
        }

        .contact-submit {
          width: 100%;
          padding: 15px;
          background: #0077b6;
          color: white;
          border: none;
          border-radius: 9px;
          font-size: 16px;
          font-weight: bold;
          cursor: pointer;
          transition: 0.3s;
        }

        .contact-submit:hover {
          background: #00bfff;
          color: #080d1c;
        }

        @media(max-width: 800px) {
          .contact-container {
            grid-template-columns: 1fr;
          }
        }

        @media(max-width: 600px) {
          .contactpage {
            padding: 70px 5%;
          }

          .contact-heading {
            font-size: 34px;
          }

          .contact-info,
          .contact-form {
            padding: 24px;
          }
        }

      `}</style>

      <h1 className="contact-heading">
        Contact <span>Me</span>
      </h1>

      <p className="contact-subtitle">
        Let's Build Something Amazing Together
      </p>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p className="contact-description">
            Have a project in mind? I would love to hear
            from you. Let's discuss your next big idea!
          </p>

          <div className="contact-detail">
            <div className="contact-icon">📧</div>
            <div>
              <h4>Email</h4>
              <p>your-email@example.com</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">📍</div>
            <div>
              <h4>Location</h4>
              <p>Lahore, Pakistan</p>
            </div>
          </div>

          <div className="contact-detail">
            <div className="contact-icon">💻</div>
            <div>
              <h4>Work</h4>
              <p>Web Developer</p>
            </div>
          </div>

          <div className="contact-socials">
            <a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://instagram.com/" target="_blank" rel="noreferrer">Instagram</a>
          </div>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h2>Send Message</h2>

          <input
            type="text"
            name="name"
            placeholder="Your Full Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            value={formData.subject}
            onChange={handleChange}
            required
          />

          <textarea
            name="message"
            placeholder="Write Your Message..."
            value={formData.message}
            onChange={handleChange}
            required
          />

          <button type="submit" className="contact-submit">
            Send Message ↗
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contactpage;

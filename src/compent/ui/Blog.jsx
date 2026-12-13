
import React from "react";

function Blog() {

  const blogs = [
    {
      image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
      category: "Web Development",
      date: "December 10, 2026",
      title: "The Future of Web Development",
      description: "Explore modern web development technologies and learn how to build powerful websites.",
      link: "#"
    },
    {
      image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
      category: "Programming",
      date: "December 08, 2026",
      title: "Why Every Developer Should Learn React",
      description: "Discover why React is one of the most popular tools for building modern user interfaces.",
      link: "#"
    },
    {
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
      category: "Technology",
      date: "December 05, 2026",
      title: "Technology Changing Our World",
      description: "Learn about the latest technology trends and their impact on our digital future.",
      link: "#"
    }
  ];

  return (
    <section className="blog-section" id="blog">

      <style>{`

        .blog-section {
          background: #080d1c;
          color: white;
          padding: 100px 8%;
          font-family: Arial, sans-serif;
        }

        .blog-section * {
          box-sizing: border-box;
        }

        .blog-title {
          text-align: center;
          font-size: 44px;
          margin-bottom: 12px;
        }

        .blog-title span {
          color: #00bfff;
        }

        .blog-subtitle {
          color: #aab4cc;
          text-align: center;
          margin-bottom: 55px;
        }

        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(270px, 1fr));
          gap: 30px;
        }

        .blog-card {
          background: #101a32;
          border: 1px solid #203657;
          border-radius: 18px;
          overflow: hidden;
          transition: 0.4s;
        }

        .blog-card:hover {
          transform: translateY(-12px);
          border-color: #00bfff;
          box-shadow: 0 15px 35px #00bfff25;
        }

        .blog-image {
          height: 220px;
          overflow: hidden;
        }

        .blog-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: 0.5s;
        }

        .blog-card:hover .blog-image img {
          transform: scale(1.1);
        }

        .blog-content {
          padding: 25px;
        }

        .blog-meta {
          display: flex;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 10px;
          font-size: 12px;
          margin-bottom: 18px;
        }

        .blog-category {
          color: #00bfff;
        }

        .blog-date {
          color: #8c9bb5;
        }

        .blog-content h3 {
          font-size: 22px;
          line-height: 1.4;
          margin-bottom: 14px;
        }

        .blog-content p {
          color: #aab4cc;
          font-size: 14px;
          line-height: 1.8;
          margin-bottom: 23px;
        }

        .blog-read {
          color: #00bfff;
          text-decoration: none;
          font-weight: bold;
          font-size: 14px;
          transition: 0.3s;
        }

        .blog-read:hover {
          color: white;
          letter-spacing: 1px;
        }

        @media(max-width: 600px) {
          .blog-section {
            padding: 70px 5%;
          }

          .blog-title {
            font-size: 34px;
          }
        }

      `}</style>

      <h1 className="blog-title">
        My <span>Blog</span>
      </h1>

      <p className="blog-subtitle">
        Latest Articles, Ideas & Technology Updates
      </p>

      <div className="blog-grid">

        {blogs.map((blog, index) => (

          <article className="blog-card" key={index}>

            <div className="blog-image">
              <img src={blog.image} alt={blog.title} />
            </div>

            <div className="blog-content">

              <div className="blog-meta">
                <span className="blog-category">
                  {blog.category}
                </span>

                <span className="blog-date">
                  {blog.date}
                </span>
              </div>

              <h3>{blog.title}</h3>

              <p>{blog.description}</p>

              <a href={blog.link} className="blog-read">
                Read More ↗
              </a>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Blog;

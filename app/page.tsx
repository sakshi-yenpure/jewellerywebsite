// app/page.tsx
"use client";

import { useEffect } from "react";

export default function Home() {
  useEffect(() => {
    // fade-in animation observer
    const sections = document.querySelectorAll<HTMLElement>(".fade-in");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0px)";
          }
        });
      },
      { threshold: 0.2 }
    );
    sections.forEach((sec) => observer.observe(sec));
  }, []);

  const gallery: string[] = [
    "/img1.jpg",
    "/img2.jpg",
    "/img3.jpg",
    "/img4.jpg",
    "/img5.jpg",
    "/img6.jpg",
    "/img7.jpg",
    "/img8.jpg",
    "/img9.jpg",
  ];

  return (
    <div
      style={{
        fontFamily: "Poppins, sans-serif",
        background: "#fff",
        margin: 0,
        padding: 0,
      }}
    >
      {/* HEADER */}
      <header
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          background: "rgba(255,255,255,0.9)",
          backdropFilter: "blur(10px)",
          boxShadow: "0 2px 10px rgba(0,0,0,0.05)",
          zIndex: 1000,
          padding: "15px 0",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <h1 style={{ color: "#b08d57", fontSize: "3rem" }}>Jewel Aura</h1>
        <nav
          style={{
            display: "flex",
            justifyContent: "left",
            alignItems: "left",
            gap: "40px",
          }}
        >
          <a href="#hero" style={linkStyle}>
            Home
          </a>
          <a href="#about" style={linkStyle}>
            About
          </a>
          <a href="#gallery" style={linkStyle}>
            Collection
          </a>
          <a href="#contact" style={linkStyle}>
            Contact
          </a>
        </nav>
      </header>

      {/* HERO SECTION */}
      <section
        id="hero"
        className="fade-in"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          padding: "120px 20px 60px",
          backgroundImage:
            "linear-gradient(135deg, rgba(254,246,249,0.4), rgba(243,247,255,0.4)), url('/mainimg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",

          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 1s ease",
        }}
      >
        <h2 style={{ fontSize: "3rem", marginBottom: "20px", color: "#222" }}>
          Luxury that Speaks Elegance
        </h2>
        <p
          style={{
            fontSize: "1.2rem",
            color: "#555",
            maxWidth: "600px",
            marginBottom: "30px",
          }}
        >
          Explore handcrafted jewellery designed to make you shine every day ✨
        </p>
        <a
          href="#gallery"
          style={{
            padding: "14px 32px",
            background: "#b08d57",
            color: "#fff",
            borderRadius: "30px",
            fontWeight: 500,
            textDecoration: "none",
            boxShadow: "0 4px 14px rgba(176,141,87,0.4)",
          }}
        >
          Explore Collection
        </a>
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="fade-in"
        style={{
          padding: "100px 10%",
          textAlign: "center",
          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 1s ease",
        }}
      >
        <h3 style={{ fontSize: "2rem", marginBottom: "20px", color: "#222" }}>
          About Us
        </h3>
        <p
          style={{
            fontSize: "1.1rem",
            color: "#666",
            maxWidth: "700px",
            margin: "0 auto",
          }}
        >
          Jewel Aura is where timeless craftsmanship meets modern elegance. Each
          piece is curated with passion and precision, blending classic beauty
          with contemporary trends.
        </p>
      </section>

      {/* GALLERY SECTION */}
      <section
        id="gallery"
        className="fade-in"
        style={{
          padding: "100px 8%",
          background: "#f9f9fb",
          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 1s ease",
        }}
      >
        <h3
          style={{
            fontSize: "2rem",
            marginBottom: "40px",
            textAlign: "center",
            color: "#222",
          }}
        >
          Our Collection
        </h3>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "20px",
          }}
        >
         {gallery.slice(0, 6).map((src, i) => (
  <img
    key={i}
    src={src}
    alt="jewel"
    style={{
      width: "100%",
      height: "490px",
      objectFit: "cover",
      borderRadius: "16px",
      boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
      transition: "transform 0.3s",
      cursor: "pointer",
    }}
    onMouseOver={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
    onMouseOut={(e) => (e.currentTarget.style.transform = "scale(1)")}
  />
))}

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact"
        className="fade-in"
        style={{
          padding: "100px 10%",
          textAlign: "center",
          opacity: 0,
          transform: "translateY(40px)",
          transition: "all 1s ease",
        }}
      >
        <h3 style={{ fontSize: "2rem", marginBottom: "20px", color: "#222" }}>
          Get in Touch
        </h3>
        <p
          style={{
            fontSize: "1.1rem",
            marginBottom: "30px",
            color: "#666",
          }}
        >
          Have questions or want to customize your jewellery? Drop us a message.
        </p>
        <a
          href="mailto:info@jewelaura.com"
          style={{
            padding: "14px 32px",
            background: "#b08d57",
            color: "#fff",
            borderRadius: "30px",
            fontWeight: 500,
            textDecoration: "none",
            boxShadow: "0 4px 14px rgba(176,141,87,0.4)",
          }}
        >
          Contact Us
        </a>
      </section>

      {/* FOOTER */}
      <footer
        style={{
          padding: "30px",
          textAlign: "center",
          background: "#f3f3f5",
          color: "#555",
          fontSize: "0.9rem",
        }}
      >
        © {new Date().getFullYear()} Jewel Aura · Crafted with love by Sakshi
        Yenpure💎
      </footer>
    </div>
  );
}

const linkStyle: React.CSSProperties = {
  textDecoration: "none",
  color: "#333",
  fontWeight: 600,
  transition: "color 0.3s",
};

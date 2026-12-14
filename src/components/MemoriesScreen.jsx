import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import photo1 from "../assets/images/photo_1.jpg";
import photo2 from "../assets/images/photo_2.jpg";
import photo3 from "../assets/images/photo_3.jpg";
import photo4 from "../assets/images/photo_4.jpg";
import photo5 from "../assets/images/photo_5.jpg";
import photo6 from "../assets/images/photo_6.jpg";
import photo7 from "../assets/images/photo_7.jpg";
import photo8 from "../assets/images/photo_8.jpg";
import photo10 from "../assets/images/photo_10.jpg";
import photo11 from "../assets/images/photo_11.jpg";
import photo12 from "../assets/images/photo_12.jpg";
import photo13 from "../assets/images/photo_13.jpg";

const photos = [
  photo1,
  photo2,
  photo3,
  photo4,
  photo5,
  photo6,
  photo7,
  photo8,
  photo10,
  photo11,
  photo12,
  photo13,
];

export default function MemoriesScreen({ active, onBack }) {
  const containerRef = useRef(null);
  const hasAnimated = useRef(false);

  const [isDesktop, setIsDesktop] = useState(window.innerWidth > 640);

  // Track screen width
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth > 640);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Slide‑in from right
  useEffect(() => {
    if (!active || hasAnimated.current) return;
    hasAnimated.current = true;
    gsap.fromTo(
      containerRef.current,
      { x: "100%", opacity: 0 },
      { x: "0%", opacity: 1, duration: 0.8, ease: "power3.out" },
    );
  }, [active]);

  // Floating hearts
  useEffect(() => {
    if (!active) return;
    const container = containerRef.current;
    const hearts = ["❤️", "💕", "💗", "💖", "💘", "💝"];
    for (let i = 0; i < 8; i++) {
      const heart = document.createElement("span");
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
      heart.className = "absolute text-2xl sm:text-3xl pointer-events-none";
      heart.style.left = Math.random() * 100 + "%";
      heart.style.top = Math.random() * 100 + "%";
      heart.style.opacity = 0;
      container.appendChild(heart);

      gsap.fromTo(
        heart,
        { y: 0, opacity: 0, scale: 0.5 },
        {
          y: -(50 + Math.random() * 100),
          opacity: 1,
          scale: 1 + Math.random(),
          duration: 2 + Math.random() * 3,
          ease: "power1.out",
          delay: Math.random() * 1.5,
          onComplete: () => heart.remove(),
        },
      );
    }
  }, [active]);

  const handleReturn = () => {
    gsap.to(containerRef.current, {
      x: "100%",
      opacity: 0,
      duration: 0.6,
      ease: "power3.in",
      onComplete: () => {
        if (onBack) onBack();
      },
    });
  };

  if (!active) return null;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-50 overflow-y-auto"
      style={{ backgroundColor: "#FFFFFF" }}
    >
      {/* 1. Header */}
      <div
        className="w-full flex flex-col items-center justify-center"
        style={{
          height: isDesktop ? "15vh" : "20vh",
          backgroundColor: "transparent",
        }}
      >
        <h1
          style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            color: "#B22222",
            fontSize: "clamp(2rem, 7vw, 3.5rem)",
            textAlign: "center",
            margin: 0,
            textShadow: "0 2px 4px rgba(178,34,34,0.1)",
          }}
        >
          Captured memories
        </h1>
        <div
          style={{
            width: "80px",
            height: "2px",
            background:
              "linear-gradient(90deg, transparent, #D4A574, #D4A574, transparent)",
            marginTop: "0.5rem",
            boxShadow: "0 0 10px rgba(212,165,116,0.3)",
          }}
        />
      </div>

      {/* 2. Responsive photo gallery */}
      <div
        className="mx-auto grid w-full gap-3 p-3 sm:gap-4 sm:p-5"
        style={
          isDesktop
            ? {
                maxWidth: "1200px",
                gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
                borderRadius: "0.5rem",
                boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                border: "4px solid #FFF",
              }
            : {
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                borderRadius: "0.5rem",
                boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
                border: "4px solid #FFF",
              }
        }
      >
        {photos.map((photo, index) => (
          <img
            key={photo}
            src={photo}
            alt={`Memory ${index + 1}`}
            loading="lazy"
            style={{
              width: "100%",
              aspectRatio: "4 / 5",
              objectFit: "cover",
              display: "block",
              borderRadius: "0.25rem",
            }}
          />
        ))}
      </div>

      {/* 3. Return button */}
      <div
        className="w-full flex flex-col items-center justify-center py-6"
        style={{ backgroundColor: "transparent" }}
      >
        <button
          onClick={handleReturn}
          className="px-8 py-3 rounded-full font-semibold bg-red-500 text-white shadow-lg transform transition-all duration-300 hover:bg-red-600 hover:scale-105 active:scale-95"
          style={{
            fontFamily: "'Montserrat', sans-serif",
            fontSize: "clamp(1rem, 4vw, 1.3rem)",
            boxShadow: "0 4px 15px rgba(255,0,0,0.3)",
          }}
        >
          Return
        </button>
      </div>

    </div>
  );
}

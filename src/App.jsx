
import { forwardRef, useRef, useState } from "react";
import HTMLFlipBook from "react-pageflip";
import {
  ArrowLeft,
  ArrowRight,
  Code2,
  UserRound,
  BriefcaseBusiness,
  Mail,
  Sparkles,
} from "lucide-react";
import "./App.css";
import princePicture from "./assets/prince.jpg";

const pages = [
  {
    label: "WELCOME",
    title: "PRINCE PRAISE",
    subtitle: "Creative Thinker. Digital Builder.",
    description:
      "I turn ideas into beautiful digital experiences through web development, creativity, and problem-solving.",
    icon: <Sparkles size={22} />,
  },
  {
    label: "ABOUT ME",
    title: "A LITTLE ABOUT ME",
    subtitle: "Curiosity drives my creativity.",
    description:
      "I'm Prince Praise, an aspiring digital professional building practical skills in web development, mobile app development, data analysis, Python, data entry, digital marketing, and SEO. I enjoy solving problems and turning ideas into useful digital experiences.",
    icon: <UserRound size={22} />,
  },
  {
    label: "MY SKILLS",
    title: "WHAT I CAN DO",
    subtitle: "Learning, building, improving, and bringing beautiful ideas to life.",
    description:
      "My current skill areas include web development, data analysis, Python, data entry, digital marketing, and SEO. I continue to develop my knowledge through learning and practical projects.",
    icon: <Code2 size={22} />,
  },
  {
    label: "MY WORK",
    title: "SELECTED PROJECTS",
    subtitle: "Ideas turned into digital experiences.",
    description: "Explore my work below and see what I'm creating.",
    icon: <BriefcaseBusiness size={22} />,
  },
  {
    label: "CONTACT",
    title: "LET'S CONNECT",
    subtitle: "Have an idea? Let's talk.",
    description:
      "I'm open to conversations, creative collaborations, and opportunities to grow. Use the contact details below to reach me.",
    icon: <Mail size={22} />,
  },
];

const FlipPage = forwardRef(function FlipPage(
  { children, className = "" },
  ref
) {
  return (
    <div ref={ref} className={`flip-page ${className}`}>
      {children}
    </div>
  );
});

function ContactLinks() {
  return (
    <div className="contact-links">
      <a href="mailto:df641991@gmail.com" className="contact-card">
        <strong>Email Me</strong>
        <span>df641991@gmail.com</span>
      </a>

      <a href="tel:+2348106341823" className="contact-card">
        <strong>Call Me</strong>
        <span>+234 810 634 1823</span>
      </a>

      <a
        href="https://wa.me/2348106341823"
        target="_blank"
        rel="noopener noreferrer"
        className="contact-card"
      >
        <strong>WhatsApp Me</strong>
        <span>Start a conversation</span>
      </a>
    </div>
  );
}

function ProjectLinks() {
  return (
    <div className="project-links">
      <a
        href="https://palmpay-wrapped.vercel.app/"
        target="_blank"
        rel="noopener noreferrer"
        className="project-card"
      >
        <strong>PalmPay Wrapped ↗</strong>
        <span>React · Vite · PalmPay transaction summary</span>
        <span>Open live project</span>
      </a>

      <div className="project-card project-card-text">
        <strong>CHIAMO ORDER</strong>
        <span>A business ordering application project.</span>
      </div>

      <div className="project-card project-card-text">
        <strong>PRINCE PRAISE Portfolio</strong>
        <span>An interactive portfolio built with React and Vite.</span>
      </div>
    </div>
  );
}

export default function App() {
  const bookRef = useRef(null);
  const [bookPage, setBookPage] = useState(0);

  const totalBookPages = pages.length + 2;

  function nextPage() {
    bookRef.current?.pageFlip()?.flipNext();
  }

  function previousPage() {
    bookRef.current?.pageFlip()?.flipPrev();
  }

  function openSection(index) {
    bookRef.current?.pageFlip()?.flip(index + 1);
  }

  return (
    <main className="portfolio">
      <header className="topbar">
        <a className="brand" href="#home" aria-label="Prince Praise home">
          <img src={princePicture} alt="Prince Praise" />
        </a>

        <span className="topbar-caption">THE CREATIVE PORTFOLIO</span>

        <a className="topbar-contact" href="mailto:df641991@gmail.com">
          Let's talk <ArrowRight size={16} />
        </a>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="status-dot" />
            WELCOME TO MY WORLD
          </div>

          <h1>
            My work.
            <br />
            My story.
            <br />
            <span>My next chapter.</span>
          </h1>

          <p>
            A personal portfolio designed like a book — each page
            reveals another part of my creative journey.
          </p>

          <div className="hero-note">
            <Sparkles size={18} />
            <span>DESIGNED TO BE DIFFERENT</span>
          </div>
        </div>

        <div className="book-area">
          <div className="book-glow" />

          <div className="physical-book">
            <HTMLFlipBook
              ref={bookRef}
              className="portfolio-flipbook"
             width={280}
height={390}
minWidth={240}
maxWidth={360}
minHeight={330}
maxHeight={430}
              size="stretch"
              drawShadow={true}
              flippingTime={850}
              usePortrait={true}
              startPage={0}
              showCover={true}
              mobileScrollSupport={true}
              maxShadowOpacity={0.55}
              onFlip={(event) => setBookPage(event.data)}
            >
              {/* FRONT COVER */}
              <FlipPage className="front-cover">
                <div className="cover-inner">
                  <div className="cover-portrait">
                    <img src={princePicture} alt="" aria-hidden="true" />
                  </div>

                  <div className="cover-topline">
                    <span>THE CREATIVE PORTFOLIO</span>
                    <Sparkles size={18} />
                  </div>

                  <div className="cover-title">
                    <span>MY STORY. MY WORK.</span>
                    <h2>PRINCE PRAISE</h2>
                    <p>Creative Thinker. Digital Builder.</p>
                  </div>

                  <div className="cover-bottom">
                    <span>PERSONAL EDITION</span>
                    <span>OPEN TO EXPLORE</span>
                  </div>
                </div>
              </FlipPage>

              {/* INSIDE PAGES */}
              {pages.map((item, index) => (
                <FlipPage key={item.label} className="inside-page">
                  <div className={`book-page page-${item.label.toLowerCase().replace(" ", "-")}`}>
                    <div className="page-top">
                      <span>{item.label}</span>
                      <span>
                        {String(index + 1).padStart(2, "0")} /{" "}
                        {String(pages.length).padStart(2, "0")}
                      </span>
                    </div>

                    {index === 0 && (
                      <div className="welcome-mark">
                        <Sparkles size={25} />
                        <span>CREATIVE MIND</span>
                      </div>
                    )}

                    <div className="page-content">
                      <div className="page-icon">{item.icon}</div>
                      <h2>{item.title}</h2>
                      <h3>{item.subtitle}</h3>
                      <p>{item.description}</p>

                      {index === 3 && <ProjectLinks />}
                      {index === 4 && <ContactLinks />}
                    </div>

                    <div className="page-bottom">
                      <span>PERSONAL EDITION</span>
                      <span>PRINCE PRAISE © 2026</span>
                    </div>
                  </div>
                </FlipPage>
              ))}

              {/* BACK COVER */}
              <FlipPage className="back-cover">
                <div className="back-cover-inner">
                  <Sparkles size={30} />
                  <p className="back-cover-kicker">THANK YOU FOR READING</p>
                  <h2>Every great idea starts somewhere.</h2>
                  <p>
                    This is only the beginning of my creative journey.
                    Let's build something meaningful together.
                  </p>
                  <a href="mailto:df641991@gmail.com">
                    GET IN TOUCH <ArrowRight size={16} />
                  </a>
                  <span className="back-cover-signature">
                    PRINCE PRAISE · 2026
                  </span>
                </div>
              </FlipPage>
            </HTMLFlipBook>
          </div>

          <div className="book-controls">
            <button
              className="page-button"
              onClick={previousPage}
              disabled={bookPage === 0}
              aria-label="Previous page"
              type="button"
            >
              <ArrowLeft size={18} />
            </button>

            <div className="page-indicators">
              {pages.map((item, index) => (
                <button
                  key={item.label}
                  className={`page-dot ${
                    bookPage === index + 1 ? "active" : ""
                  }`}
                  onClick={() => openSection(index)}
                  aria-label={`Open ${item.label} page`}
                  type="button"
                />
              ))}
            </div>

            <button
              className="page-button next-button"
              onClick={nextPage}
              disabled={bookPage >= totalBookPages - 1}
              aria-label="Next page"
              type="button"
            >
              <ArrowRight size={18} />
            </button>
          </div>

          <p className="flip-hint">TURN THE PAGES TO EXPLORE</p>
        </div>
      </section>

      <footer className="footer">
        <span>© 2026 PRINCE PRAISE</span>
        <span>CREATIVITY MEETS TECHNOLOGY</span>
      </footer>
    </main>
  );
}

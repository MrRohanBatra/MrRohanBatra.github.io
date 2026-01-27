import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Navbar,
  Nav,
} from "react-bootstrap";
import {
  Github,
  Linkedin,
  Mail,
  ArrowUpRight,
  Cpu,
  Smartphone,
  Terminal,
  Layers,
  Code,
  Briefcase,
  Calendar,
  Download, // <--- FIXED: Added missing import
} from "lucide-react";
import "./App.css";

const GITHUB_USERNAME = "mrrohanbatra";
const RESUME_DRIVE_ID = "1G7DtsOuyhBX4lA-6htYsocE7s_O9e3P-"; 
const RESUME_LINK = `https://drive.google.com/uc?export=download&id=${RESUME_DRIVE_ID}`;

// 1. DATA FROM RESUME
const EXPERIENCES = [
  {
    company: "Rapipay Fintech Pvt Ltd",
    role: "Intern",
    period: "June 2025 - July 2025",
    description:
      "Developed a cross-platform Push Notification SDK supporting Flutter, Android (Kotlin), and iOS. Integrated translation & Text-to-Speech features.",
    tags: ["Flutter", "Kotlin", "Firebase", "REST APIs"],
  },
  {
    company: "Infotrixs",
    role: "Python Developer",
    period: "Nov 2023",
    description:
      "Built image recognition systems using OpenCV and TensorFlow. Optimized model training pipelines for object detection.",
    tags: ["Python", "OpenCV", "TensorFlow", "Deep Learning"],
  },
];

const FEATURED_PROJECTS = [
  {
    name: "Fablefit",
    description:
      "E-commerce platform with Virtual Try-On features using Computer Vision. Built with React & Vite for high performance.",
    language: "React + AI",
    topics: ["Virtual Try-On", "Computer Vision", "E-commerce"],
    html_url: "https://github.com/mrrohanbatra",
  },
  {
    name: "Payment_SDK",
    description:
      "Cross-platform plugin for push notifications with real-time translation and TTS. Supports Android, iOS, and Web.",
    language: "Dart/Kotlin",
    topics: ["SDK Design", "Notification Systems", "Accessibility"],
    html_url: "https://github.com/mrrohanbatra",
  },
  {
    name: "ADAS Car Prototype",
    description:
      "ESP32-based autonomous vehicle prototype with collision avoidance, ultrasonic sensors, and OLED visualization.",
    language: "C++ / IoT",
    topics: ["Embedded Systems", "Hardware", "Real-time"],
    html_url: "https://github.com/mrrohanbatra",
  },
];

const TECH_STACK = [
  {
    icon: <Smartphone size={24} />,
    name: "Kotlin & Android",
    color: "#3DDC84",
  },
  { icon: <Layers size={24} />, name: "Flutter & Dart", color: "#54C5F8" },
  { icon: <Cpu size={24} />, name: "C++ & IoT", color: "#FF5722" },
  { icon: <Terminal size={24} />, name: "Python & ML", color: "#FFD43B" },
  { icon: <Code size={24} />, name: "React & Node", color: "#61DAFB" },
];

const Portfolio = () => {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetch(`https://api.github.com/users/${GITHUB_USERNAME}`)
      .then((res) => res.json())
      .then((data) => setProfile(data))
      .catch((err) => console.error(err));
  }, []);

  const user = profile || {
    name: "Rohan Batra",
    bio: "Full Stack Engineer (Mobile + IoT).",
    avatar_url: "https://github.com/mrrohanbatra.png",
    html_url: "https://github.com/mrrohanbatra",
  };

  return (
    <div className="modern-app">
      {/* BACKGROUND & EFFECTS */}
      <div className="grid-background"></div>
      <div className="glow-orb top-left"></div>
      <div className="glow-orb bottom-right"></div>

      {/* FLOATING DOCK */}
      <Navbar
        fixed="bottom"
        className="justify-content-center pb-4 pointer-events-none"
        style={{ zIndex: 100 }}
      >
        <div className="glass-dock d-flex gap-4 px-4 py-3 pointer-events-auto">
          <Nav.Link href={user.html_url} target="_blank">
            <Github size={24} />
          </Nav.Link>
          <Nav.Link href="https://linkedin.com/in/rohan-batra160705" target="_blank">
            <Linkedin size={24} />
          </Nav.Link>
          <Nav.Link href="mailto:rohanbatra.in@gmail.com">
            <Mail size={24} />
          </Nav.Link>
        </div>
      </Navbar>

      {/* HERO SECTION */}
      <section className="min-vh-100 d-flex align-items-center position-relative overflow-hidden section-pad">
        <Container fluid="xxl">
          <Row className="align-items-center">
            {/* LEFT COLUMN: Text & Buttons */}
            <Col lg={8} className="z-2">
              <div className="identity-tag mb-4">
                <span className="blink-dot"></span> AVAILABLE FOR PROJECTS
              </div>

              <h1 className="display-giant fw-bold lh-1 mb-4">
                BUILDING THE <br />
                <span className="text-gradient-main">INTELLIGENT</span> <br />
                EDGE.
              </h1>
              <p
                className="lead-xl text-light-60 mb-5"
                style={{ maxWidth: "650px" }}
              >
                Not just Web—I build across the stack. <br /> Fluent in{" "}
                <span className="text-white">React</span>,{" "}
                <span className="text-white">Flutter</span>, &{" "}
                <span className="text-white">IoT</span>. <br />
                From payment SDKs to smart devices, I engineer complete product
                ecosystems.
              </p>
              
              <div className="d-flex flex-wrap gap-3 mb-5">
                {TECH_STACK.map((tech, idx) => (
                  <div key={idx} className="tech-pill">
                    {tech.icon} <span>{tech.name}</span>
                  </div>
                ))}
              </div>

              {/* FIXED: Buttons are now inside the column */}
              <div className="d-flex gap-3">
                <Button 
                  variant="outline-light" 
                  size="lg" 
                  href={RESUME_LINK} 
                  className="d-flex align-items-center gap-2 btn-glow  fw-bold"
                >
                  <Download size={18} /> Download Resume
                </Button>
                
                <Button 
                  variant="outline-light" 
                  size="lg" 
                  href="mailto:rohanbatra.in@gmail.com"
                  className="d-flex align-items-center gap-2"
                >
                  <Mail size={18} /> Contact Me
                </Button>
              </div>
            </Col>

            {/* RIGHT COLUMN: Visual */}
            <Col lg={4} className="d-none d-lg-block position-relative">
              <div className="hero-visual-card glass-panel p-2">
                <img
                  src={user.avatar_url}
                  alt="Profile"
                  className="img-fluid w-100 rounded-3 grayscale-hover"
                />
                <div className="visual-overlay">
                  <div className="code-snippet">
                    <span className="text-purple">class</span>{" "}
                    <span className="text-yellow">Rohan</span>{" "}
                    <span className="text-purple">extends</span>{" "}
                    <span className="text-blue">Engineer</span> {"{"} <br />
                    &nbsp;&nbsp;<span className="text-red">
                      current_focus
                    </span>{" "}
                    = [<span className="text-green">'Jetpack Compose'</span>,{" "}
                    <span className="text-green">'GenAI'</span>];
                    <br />
                    {"}"}
                  </div>
                </div>
              </div>
            </Col>
          </Row>
        </Container>
      </section>

      {/* EXPERIENCE SECTION */}
      <section className="py-5 position-relative z-2">
        <Container fluid="xxl">
          <h2 className="display-4 fw-bold mb-5">
            CAREER <span className="text-stroke-sm">TIMELINE</span>
          </h2>

          <div className="timeline-container">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="timeline-item mb-5">
                <div className="timeline-marker"></div>
                <Card className="glass-card border-0 text-white">
                  <Card.Body className="p-4 p-md-5">
                    <div className="d-flex flex-column flex-md-row justify-content-between mb-3">
                      <div>
                        <h3 className="h2 fw-bold mb-1">{exp.company}</h3>
                        <div className="text-teal h5 font-monospace">
                          {exp.role}
                        </div>
                      </div>
                      <div className="d-flex align-items-center text-light-50 mt-2 mt-md-0">
                        <Calendar size={18} className="me-2" /> {exp.period}
                      </div>
                    </div>
                    <Card.Text className="lead text-light-70 mb-4">
                      {exp.description}
                    </Card.Text>
                    <div className="d-flex flex-wrap gap-2">
                      {exp.tags.map((tag) => (
                        <span
                          key={tag}
                          className="topic-tag bg-teal-subtle text-teal border-teal-subtle"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section className="py-5 position-relative z-2 mb-5">
        <Container fluid="xxl">
          <div className="d-flex align-items-end justify-content-between mb-5 px-2">
            <h2 className="display-4 fw-bold m-0">
              FEATURED <span className="text-stroke-sm">WORKS</span>
            </h2>
            <Button
              variant="link"
              href={`${user.html_url}?tab=repositories`}
              className="text-white text-decoration-none d-flex align-items-center gap-2"
            >
              GITHUB ARCHIVE <ArrowUpRight size={20} />
            </Button>
          </div>

          <Row className="g-4">
            {FEATURED_PROJECTS.map((repo, idx) => (
              <Col lg={4} md={6} key={idx}>
                <Card className="h-100 project-card border-0 text-white">
                  <Card.Body className="d-flex flex-column justify-content-between p-4 p-md-5">
                    <div>
                      <div className="d-flex justify-content-between mb-4">
                        <div className="folder-icon">
                          <Terminal size={28} className="text-white" />
                        </div>
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer"
                          className="icon-link"
                        >
                          <ArrowUpRight size={24} />
                        </a>
                      </div>
                      <h3 className="card-title h3 fw-bold mb-3">
                        {repo.name}
                      </h3>
                      <Card.Text className="text-light-60 fs-5">
                        {repo.description}
                      </Card.Text>
                    </div>

                    <div className="mt-4">
                      <div className="d-flex flex-wrap gap-2">
                        {repo.topics?.map((topic) => (
                          <span key={topic} className="topic-tag">
                            #{topic}
                          </span>
                        ))}
                      </div>
                      <div className="mt-3 text-light-40 font-monospace small d-flex align-items-center gap-2">
                        <span className="status-dot"></span> {repo.language}
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>
        </Container>
      </section>

      {/* FOOTER */}
      <footer className="py-5 text-center text-light-40 font-monospace border-top border-secondary-subtle">
        <p>ENGINEERED BY ROHAN BATRA // {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default Portfolio;
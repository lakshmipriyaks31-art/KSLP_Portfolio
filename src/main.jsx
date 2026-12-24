import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  LockKeyhole,
} from "lucide-react";
import "./styles.css";
import { projects } from "./requirments/projects";
import { skills } from "./requirments/skills";

function App() {
  const [menu, setMenu] = useState(false);
  const go = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenu(false);
  };
  return <div className="app">
    <nav className="nav">
      <div className="navin">
        <button className="brand" onClick={() => go("home")}>
          LP<span>.</span>
        </button>
        <div className={"links " + (menu ? "open" : "")}>
          {["about", "skills", "experience", "projects", "contact"].map((x) => (
            <button key={x} onClick={() => go(x)}>
              {x[0].toUpperCase() + x.slice(1)}
            </button>
          ))}
        </div>
        <div className="navactions">
          <a
            href="https://github.com/lakshmipriyaks31-art"
            target="_blank"
            rel="noreferrer"
          >
            <Github size={18} />
          </a>
          <a
            href="https://linkedin.com/in/kslp31"
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin size={18} />
          </a>

          <button className="menub" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </nav>
    <main>
      <section id="home" className="hero section">
        <div>
          <p className="eyebrow">SENIOR SOFTWARE DEVELOPER</p>
          <h1>
            Lakshmi Priya <em>KS</em>
          </h1>
          <h3>Senior Software Developer · MERN · Node.js · React.js</h3>
          <p className="lead">
            4+ years building full-stack applications, scalable REST APIs,
            reusable platforms and production applications.
          </p>
          <div className="buttons">
            <button className="primary" onClick={() => go("projects")}>
              View My Work <ArrowUpRight size={17} />
            </button>
            <a className="secondary" href="mailto:lakshmipriya.ks.31@gmail.com">
              Contact Me <Mail size={17} />
            </a>
          </div>
          <div className="social">
            <a
              href="https://github.com/lakshmipriyaks31-art"
              target="_blank"
              rel="noreferrer"
            >
              <Github size={17} />
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/kslp31"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin size={17} />
              LinkedIn
            </a>
          </div>
        </div>
        <div className="terminal">
          <div className="dots">
            <i />
            <i />
            <i />
          </div>
          <pre>
            {`const developer = {\n  experience: "4+ years",\n  focus: ["MERN", "Node.js", "React.js"],\n  leadership: "up to 10 developers",\n  clients: "13+ implementations",\n  approach: "build · optimize · deliver"\n};`}
          </pre>
        </div>
      </section>
      <section className="stats">
        {[
          ["4+", "Years Experience"],
          ["Upto 10", "Developers Led"],
          ["13+", "Projects Delivered"],
          ["35%", "API Latency Reduction"],
        ].map(([n, l]) => (
          <div className="stat" key={l}>
            <strong>{n}</strong>
            <span>{l}</span>
          </div>
        ))}
      </section>
      <section id="about" className="section">
        <div className="label">01 / ABOUT</div>
        <div className="twocol">
          <h2>
            Building products that are{" "}
            <em>useful, scalable and maintainable.</em>
          </h2>
          <div className="copy">
            <p>
              Senior Software Developer with 4+ years of professional experience building Full-Stack JavaScript applications using React.js, React Native, Node.js, Express.js and MongoDB.
            </p>
            <p>
          Delivered 13+ applications across Youcab Tranvia taxi booking, food delivery, cryptocurrency wallets, NFT marketplaces. Experienced in REST API development, React state management, Redux, asynchronous programming, authentication and authorization, centralized error-handling in React and Nodejs, MongoDB query optimization, Redis caching, WebSockets, AWS deployments. Reduced API latency by 35%, improved frontend performance by up to 50%, and led teams of up to 10 developers.
            </p>
          </div>
        </div>
      </section>
      <section id="skills" className="section muted">
        <div className="label">02 / SKILLS</div>
        <div className="skillgrid">
          {Object.entries(skills).map(([k, v]) => (
            <div key={k}>
              <h3>{k}</h3>
              <div className="chips">
                {v.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section id="experience" className="section">
        <div className="label">03 / EXPERIENCE</div>
        <div className="exp">
          <div className="dot" />
          <div>
            <div className="exphead">
              <div>
                <h2>Senior Software Developer</h2>
                <h3>Maticz Technologies Pvt. Ltd.</h3>
              </div>
              <span>Jan 2021 – Sep 2025</span>
            </div>
            <ul>
              <li>
                Delivered 13+ full-stack applications across Youcab Tranvia taxi booking, Food delivery, decentralized wallets, and NFT marketplaces using JavaScript, React.js, React Native, Node.js, Express.js and MongoDB.
              </li>
              <li>
                Developed YouCab Tranvia, a taxi-booking platform supporting 1,000+ users by building React Native for user and driver applications with React for admin panels, integrating real-time driver tracking, route mapping, ride management, notifications, in-app chat, and payment functionalities.
              </li>
              <li>
                Improved YouCab Tranvia's driver tracking performance by replacing frequent MongoDB location updates with Redis to reduce database load when multiple drivers were online. Used WebSockets to share live driver locations with users. During active rides, stored location updates in Redis every 60 seconds and saved the complete trip history to MongoDB after ride completion or cancellation for user safety. Reduced MongoDB write operations from 30 to 1 per 30-minute ride (96.67% reduction).
              </li>
              <li>
                Migrated a food delivery application from a monolithic backend to a microservices architecture, splitting 5 modules (Buyer, Product, Order, Seller, and Delivery) into 5 independent Node.js services with 5 dedicated MongoDB databases. Improved fault isolation, application reliability, and independent service development and scalability.

              </li>
              <li>
                Reduced API latency by 35% (1,000 ms to 650 ms) through MongoDB query optimization, compound indexing, aggregation pipelines, and efficient pagination.
              </li>
              <li>
                Improved frontend performance across food delivery and NFT marketplace applications using React Hooks, reusable components, lazy loading, and code splitting, reducing code duplication by 40%, bundle size by 25–33%, and page load time by up to 50%. Developed Web3 wallet and NFT functionalities using React.js and Web3.js.   </li>
              <li>
                Developed secure REST APIs with JWT, RBAC, OAuth 2.0, request validation, and centralized error handling.
              </li>
              <li>
                Led teams of up to 10 developers, collaborated on CI/CD and AWS deployments with devops team, developed automated tests using Jest and Supertest, and provided production support across applications.
              </li>

            </ul>
          </div>
        </div>
        <div className="exp trainee">
          <div className="dot" />
          <div className="exphead">
            <div>
              <h2>React Native Developer Trainee</h2>
              <h3>Dot Com Infoway Pvt. Ltd.</h3>
            </div>
            <span>Nov 2020 – Dec 2020</span>
          </div>
          <ul>
            <li>
              Trained in React Native development, built UI components and basic features, performed testing, and gained hands-on exposure to mobile application development workflows.
            </li>
          </ul>
        </div>
      </section>
      <section id="projects" className="section muted">
        <div className="label">04 / SELECTED WORK</div>
        <div className="projects">
          {projects.map((p, i) => (
            <article className="project" key={p.title}>
              <div className="num">0{i + 1}</div>
              <div className="pt">
                <div className="phead">
                  <div>
                    <p>{p.role}</p>
                    <h2>{p.title}</h2>
                    <span>{p.subtitle}</span>
                  </div>
                  <LockKeyhole size={18} />
                </div>
                <div className="chips">
                  {p.stack.map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <ul>
                  {p.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
                {p.metrics && (
                  <div className="metrics">
                    {p.metrics.map(([a, b, c]) => (
                      <div key={a}>
                        <small>{a}</small>
                        <strong>{b}</strong>
                        <span>{c}</span>
                      </div>
                    ))}
                  </div>
                )}
                <div className="foot">
                  <span>
                    <LockKeyhole size={13} />
                    Client project · Public demo unavailable
                  </span>
                  {p.link && (
                    <a href={p.link} target="_blank" rel="noreferrer">
                      Public listing <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="conf">
          <LockKeyhole size={18} />
          <p>
            <strong>Client confidentiality</strong>
            <br />
            Client projects are presented as high-level case studies. Source
            code, screenshots and private demos are not publicly available.
          </p>
        </div>
      </section>
      <section id="contact" className="contact section">
        <div className="label">05 / CONTACT</div>
        <h2>
          Let's build something <em>worth shipping.</em>
        </h2>
        <p>
          Open to Senior Software Developer, MERN, Node.js Backend and Full-Stack JavaScript
          opportunities.
        </p>
        <div className="buttons">
          <a className="primary" href="mailto:lakshmipriya.ks.31@gmail.com">
            Email Me <Mail size={17} />
          </a>
          <a
            className="secondary"
            href="https://linkedin.com/in/kslp31"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn <ArrowUpRight size={17} />
          </a>
        </div>
      </section>
    </main>
    <footer>
      <span>© 2026 Lakshmi Priya KS</span>
      <span>Full-Stack JavaScript · MERN</span>
    </footer>
  </div>
}
createRoot(document.getElementById("root")).render(<App />);

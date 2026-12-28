import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { portfolioData } from "./data/kishandata";

const ease = [0.22, 1, 0.36, 1];

const Reveal = ({ children, className = "", delay = 0, ...props }) => {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: reduceMotion ? 0 : 0.8, delay, ease }}
      {...props}
    >
      {children}
    </motion.div>
  );
};

const SectionLabel = ({ number, children }) => (
  <div className="section-label">
    <span>{number}</span>
    <span>{children}</span>
    <span className="section-label__line" />
  </div>
);

const ProjectArtwork = ({ index }) => (
  <div className={`project-art project-art--${index + 1}`} aria-hidden="true">
    {index === 0 && (
      <>
        <div className="art-campus">
          <span className="art-campus__sun" />
          <span className="art-campus__block art-campus__block--one" />
          <span className="art-campus__block art-campus__block--two" />
          <span className="art-campus__block art-campus__block--three" />
          <span className="art-campus__ground" />
        </div>
        <span className="art-caption">ONE CAMPUS. MANY STORIES.</span>
      </>
    )}
    {index === 1 && (
      <>
        <div className="art-cloud">
          <span className="art-cloud__folder art-cloud__folder--back" />
          <span className="art-cloud__folder art-cloud__folder--front" />
          <span className="art-cloud__spark">✳</span>
        </div>
        <span className="art-caption">YOUR FILES, IN THEIR ELEMENT.</span>
      </>
    )}
    {index === 2 && (
      <>
        <div className="art-film">
          <span className="art-film__frame art-film__frame--one" />
          <span className="art-film__frame art-film__frame--two" />
          <span className="art-film__play">▶</span>
          <span className="art-film__track"><i /><i /><i /><i /><i /><i /><i /></span>
        </div>
        <span className="art-caption">A BETTER WAY THROUGH THE FRAME.</span>
      </>
    )}
    <span className="art-index">0{index + 1}</span>
  </div>
);

const ProjectCard = ({ project, index }) => {
  const reduceMotion = useReducedMotion();
  const hasLinks = project.liveLink || project.githubLink;
  return (
    <Reveal className={`work-card work-card--${index + 1}`} delay={index * 0.08}>
      <ProjectArtwork index={index} />
      <div className="work-card__body">
        <div className="work-card__topline">
          <span className="work-card__kind">{project.status || "Selected work"}</span>
          <span className="work-card__year">NO. 0{index + 1}</span>
        </div>
        <div className="work-card__heading">
          <h3>{project.name}</h3>
          {hasLinks && (
            <motion.a
              className="round-link"
              href={project.liveLink || project.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.name}`}
              whileHover={reduceMotion ? undefined : { rotate: 45 }}
            >
              <ArrowUpRight size={21} />
            </motion.a>
          )}
        </div>
        <p className="work-card__description">{project.description}</p>
        <div className="work-card__tags">
          {(project.tech || []).slice(0, 5).map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        {(project.githubLink || project.liveLink) && (
          <div className="work-card__links">
            {project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer">Live project <ArrowUpRight size={13} /></a>}
            {project.githubLink && <a href={project.githubLink} target="_blank" rel="noopener noreferrer">Source code <Github size={13} /></a>}
          </div>
        )}
      </div>
    </Reveal>
  );
};

const EditorialPortfolio = () => {
  const { personal, projects, skills, exploring, education, experience, clientProjects = [], blogPosts = [] } = portfolioData;
  const featuredProjects = projects.filter((project) => project.featured);
  const reduceMotion = useReducedMotion();
  const contactFormRef = useRef(null);
  const [isSending, setIsSending] = useState(false);
  const [contactStatus, setContactStatus] = useState("");

  const handleContactSubmit = async (event) => {
    event.preventDefault();
    setIsSending(true);
    setContactStatus("");
    try {
      await emailjs.sendForm(
        "service_8hjc37a",
        "template_l64wy22",
        contactFormRef.current,
        { publicKey: "H8P4OdLra6PfJ5V_t" }
      );
      contactFormRef.current.reset();
      setContactStatus("Message sent — thanks for reaching out. I’ll be in touch soon.");
    } catch {
      setContactStatus("That didn’t go through. Please email me directly instead.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="portfolio-shell">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Kishan Rana Ghosh, home">K<span>·</span>RG</a>
        <span className="header-note">Independent developer <span>↗</span> India</span>
        <nav className="site-nav" aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#client-work">Clients</a>
          <a href="#about">About</a>
          <a href="#journal">Writing</a>
          <a href="#contact">Contact <ArrowUpRight size={13} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero__meta">
            <span>PORTFOLIO / 2026</span>
            <span className="hero__availability"><i /> OPEN TO GOOD WORK</span>
          </div>
          <div className="hero__stage">
            <motion.div
              className="hero__portrait-wrap"
              initial={reduceMotion ? false : { opacity: 0, y: 35, rotate: 2 }}
              animate={{ opacity: 1, y: 0, rotate: 0 }}
              transition={{ duration: reduceMotion ? 0 : 1, delay: 0.35, ease }}
            >
              <div className="hero__orbit hero__orbit--one" />
              <div className="hero__orbit hero__orbit--two" />
              <img className="hero__portrait" src="/kishan-portrait.png" alt="Kishan Rana Ghosh" />
              <span className="hero__portrait-note">FIG. 01 — KISHAN, AT WORK</span>
            </motion.div>
            <motion.div
              className="hero__title"
              initial={reduceMotion ? false : { opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.9, delay: 0.1, ease }}
            >
              <span className="hero__eyebrow">MAKING DIGITAL THINGS THAT FEEL HUMAN</span>
              <h1>KISHAN<br /><span>RANA GHOSH</span></h1>
              <p className="hero__role">FULL-STACK <span>+</span> MOBILE ENGINEER</p>
            </motion.div>
          </div>
          <div className="hero__footer">
            <p>I design and build thoughtful software<br />for the way people actually live.</p>
            <a className="hero__scroll" href="#work"><span>SCROLL TO EXPLORE</span><ArrowDownRight size={17} /></a>
            <p className="hero__place"><MapPin size={13} /> MALDA, WEST BENGAL</p>
          </div>
        </section>

        <div className="ticker" aria-label="Designing and engineering thoughtful digital products">
          <div className="ticker__track">
            {[0, 1].map((copy) => (
              <span className="ticker__group" key={copy} aria-hidden={copy ? "true" : undefined}>
                {Array.from({ length: 3 }, (_, index) => (
                  <React.Fragment key={index}>
                    <span>DESIGN WITH INTENTION</span><i>✳</i><span>ENGINEER WITH CARE</span><i>✳</i>
                  </React.Fragment>
                ))}
              </span>
            ))}
          </div>
        </div>

        <section className="work-section section-pad" id="work">
          <SectionLabel number="01" >A FEW THINGS I’VE MADE</SectionLabel>
          <Reveal className="section-heading-row">
            <h2>Selected<br /><em>work.</em></h2>
            <p>Small details, ambitious systems, and the useful things in between. A selection of projects I’ve been building lately.</p>
          </Reveal>
          <div className="work-grid">
            {featuredProjects.map((project, index) => <ProjectCard key={project.id} project={project} index={index} />)}
          </div>
          <div className="work-footnote"><span>01 — 03</span><span>MORE EXPERIMENTS IN THE WORKSHOP</span><a href={personal.github} target="_blank" rel="noopener noreferrer">FIND ME ON GITHUB <ArrowUpRight size={13} /></a></div>
        </section>

        <section className="client-section section-pad" id="client-work">
          <SectionLabel number="02">SELECTED COLLABORATIONS</SectionLabel>
          <Reveal className="client-heading">
            <h2>Good work,<br /><em>together.</em></h2>
            <p>A few things made with people who had a good problem to solve.</p>
          </Reveal>
          <div className="client-grid">
            {clientProjects.map((project, index) => (
              <Reveal className={`client-card${index === 0 ? " client-card--lead" : ""}`} key={project.id || project.url} delay={index * 0.06}>
                <div className="client-card__visual" aria-hidden="true">
                  <div className="client-card__browser">
                    <span><i /><i /><i /></span>
                    <span>{project.domain || project.url}</span>
                    <ArrowUpRight size={13} />
                  </div>
                  <div className="client-card__art">
                    <span className="client-card__orb client-card__orb--one" />
                    <span className="client-card__orb client-card__orb--two" />
                    <span className="client-card__monogram">{project.name.slice(0, 1)}</span>
                    <span className="client-card__wordmark">{project.name}</span>
                  </div>
                  <div className="client-card__visual-footer"><span>CLIENT WORK</span><span>NO. 0{index + 1}</span></div>
                </div>
                <div className="client-card__details">
                  <div className="client-card__meta"><span>{project.label || "CLIENT PROJECT"}</span><span>{project.category}</span></div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  {project.services?.length > 0 && (
                    <div className="client-card__services">{project.services.map((service) => <span key={service}>{service}</span>)}</div>
                  )}
                  {project.url && <a className="client-card__link" href={project.url} target="_blank" rel="noopener noreferrer">VISIT LIVE PROJECT <ArrowUpRight size={15} /></a>}
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="journal-section section-pad" id="journal">
          <SectionLabel number="03">NOTES FROM THE PROCESS</SectionLabel>
          <Reveal className="journal-heading">
            <div>
              <p className="journal-kicker">IDEAS, LEARNINGS & THINGS I’M FIGURING OUT</p>
              <h2>Field<br /><em>notes.</em></h2>
            </div>
            <p className="journal-intro">A place for things worth sharing—from building software to the lessons hiding in the details.</p>
          </Reveal>
          {blogPosts.length > 0 ? (
            <div className="journal-grid">
              {blogPosts.map((post, index) => {
                const href = post.url;
                const content = (
                  <>
                    <div className="journal-card__meta">
                      <span>{post.date || "FIELD NOTE"}</span>
                      {post.readTime && <span>{post.readTime}</span>}
                    </div>
                    <h3>{post.title}</h3>
                    {post.excerpt && <p>{post.excerpt}</p>}
                    <div className="journal-card__bottom">
                      <div>{(post.tags || []).map((tag) => <span key={tag}>{tag}</span>)}</div>
                      {href && <ArrowUpRight size={18} />}
                    </div>
                  </>
                );
                return (
                  <Reveal className="journal-card" key={post.id || post.slug || post.title} delay={index * 0.06}>
                    {href ? <a href={href}>{content}</a> : <article>{content}</article>}
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <Reveal className="journal-empty">
              <div className="journal-empty__stamp" aria-hidden="true"><span>NOTES<br />IN PROGRESS</span><i>✳</i></div>
              <div className="journal-empty__copy">
                <span className="journal-empty__status"><i /> FIRST ENTRY IN THE WORKS</span>
                <h3>Good thoughts<br />take a little <em>time.</em></h3>
                <p>I’m collecting ideas, lessons, and experiments to share here. The first note is on its way—check back soon.</p>
              </div>
              <span className="journal-empty__index">COMING SOON / 001</span>
            </Reveal>
          )}
        </section>

        <section className="about-section section-pad" id="about">
          <SectionLabel number="04">A LITTLE ABOUT ME</SectionLabel>
          <div className="about-grid">
            <Reveal className="about-intro">
              <p className="about-kicker"><Sparkles size={15} /> CURIOUS BY DEFAULT</p>
              <h2>Good software<br />starts with <em>care.</em></h2>
            </Reveal>
            <Reveal className="about-copy" delay={0.12}>
              <p>I’m Kishan, a developer who likes the space where product thinking meets engineering. I build across the stack—from Android experiences to the systems behind them—with a soft spot for clear interfaces and solid foundations.</p>
              <p>When I’m not shipping something, I’m studying Data Science at IIT Madras, learning how things work under the hood, and turning the next interesting idea into a real project.</p>
              <div className="about-signoff">A LITTLE CURIOSITY GOES A LONG WAY <span>↗</span></div>
            </Reveal>
          </div>
        </section>

        <section className="skills-section section-pad" id="skills">
          <SectionLabel number="05">THE TOOLS IN MY KIT</SectionLabel>
          <Reveal className="skills-heading">
            <h2>Built to<br /><em>make things.</em></h2>
            <p>Fluent in a few different worlds.<br />Always learning another.</p>
          </Reveal>
          <div className="skills-list">
            {skills.map((group, index) => (
              <Reveal className="skill-row" key={group.id} delay={index * 0.04}>
                <span className="skill-row__number">0{index + 1}</span>
                <h3>{group.category}</h3>
                <div className="skill-row__items">{group.items.map((skill) => <span key={skill}>{skill}</span>)}</div>
                <ArrowUpRight className="skill-row__arrow" size={18} />
              </Reveal>
            ))}
          </div>
          <div className="exploring-line"><span>ON MY READING LIST</span>{exploring.map((item) => <i key={item}>{item}</i>)}</div>
        </section>

        <section className="journey-section section-pad" id="journey">
          <SectionLabel number="06">WHERE I’VE BEEN</SectionLabel>
          <div className="journey-heading"><h2>Learning<br /><em>by doing.</em></h2><p>A work in progress—in the best way.</p></div>
          <div className="journey-columns">
            <div className="journey-column">
              <h3>EDUCATION <span>01 / 02</span></h3>
              {education.map((item, index) => (
                <Reveal className="journey-item" key={item.id} delay={index * 0.08}>
                  <div className="journey-item__date">{item.year}</div>
                  <div><h4>{item.degree}</h4><p>{item.institution}</p><span>{item.description}</span></div>
                  <ArrowUpRight size={16} />
                </Reveal>
              ))}
            </div>
            <div className="journey-column">
              <h3>EXPERIENCE <span>01 / 01</span></h3>
              {experience.map((item) => (
                <Reveal className="journey-item" key={item.id}>
                  <div className="journey-item__date">{item.period}</div>
                  <div><h4>{item.title}</h4><p>{item.company}</p><span>{item.description}</span></div>
                  <ArrowUpRight size={16} />
                </Reveal>
              ))}
              <div className="journey-note">Currently building, learning, and looking for the next meaningful problem.</div>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <SectionLabel number="07">HAVE A GOOD ONE IN MIND?</SectionLabel>
          <Reveal className="contact-main">
            <p>LET’S MAKE SOMETHING THAT MATTERS.</p>
            <a href={`mailto:${personal.email}`} className="contact-title">Say<br /><em>hello.</em><ArrowUpRight className="contact-title__arrow" /></a>
            <div className="contact-bottom">
              <p>Have a project, a question, or just want to talk about the craft? My inbox is open.</p>
              <a className="contact-email" href={`mailto:${personal.email}`}><Mail size={16} /> {personal.email} <ArrowUpRight size={15} /></a>
            </div>
            <form className="contact-form" ref={contactFormRef} onSubmit={handleContactSubmit}>
              <div className="contact-form__top">
                <label>Name<input name="name" type="text" autoComplete="name" placeholder="Your name" required /></label>
                <label>Email<input name="email" type="email" autoComplete="email" placeholder="you@example.com" required /></label>
              </div>
              <label>Message<textarea name="message" rows="3" placeholder="A little about what you have in mind…" required /></label>
              <div className="contact-form__bottom">
                <p role="status" aria-live="polite">{contactStatus}</p>
                <button type="submit" disabled={isSending}>{isSending ? "SENDING…" : "SEND A NOTE"}<ArrowUpRight size={15} /></button>
              </div>
            </form>
          </Reveal>
          <footer className="site-footer">
            <a className="wordmark" href="#home">K<span>·</span>RG</a>
            <span>DESIGNED & BUILT WITH INTENTION · © {new Date().getFullYear()}</span>
            <div className="footer-links">
              <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
              <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
              <a href={`tel:${personal.phone}`} aria-label="Phone"><Phone size={16} /></a>
            </div>
          </footer>
        </section>
      </main>
    </div>
  );
};

export default EditorialPortfolio;

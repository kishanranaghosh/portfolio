import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import emailjs from "@emailjs/browser";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone, Send } from "lucide-react";
import { SiLeetcode } from "react-icons/si";
import { portfolioData } from "./data/kishandata";

gsap.registerPlugin(ScrollTrigger);

const scenes = [
  { id: "intro", number: "01", title: "Introduction", kind: "intro", tone: "INTRO / ORIGIN" },
  { id: "projects", number: "02", title: "Selected work", kind: "projects", tone: "PRODUCTS / SYSTEMS" },
  { id: "engineering", number: "03", title: "Engineering", kind: "engineering", tone: "TOOLS / CONNECTIONS" },
  { id: "experience", number: "04", title: "Experience", kind: "experience", tone: "PRACTICE / WORK" },
  { id: "education", number: "05", title: "Education", kind: "education", tone: "STUDY / FORMATION" },
  { id: "notes", number: "06", title: "Field notes", kind: "notes", tone: "THOUGHTS / EXPERIMENTS" },
  { id: "contact", number: "07", title: "Contact", kind: "contact", tone: "OPEN CHANNEL" },
];

const projectModes = ["campus", "space", "pipeline"];

function SectionPreview({ scene, index, active }) {
  return <span className={`preview-art preview-${scene.kind}${active ? " preview-active" : ""}`} aria-hidden="true">
    {scene.kind === "intro" && <><i className="mini-orbit"/><i className="mini-person"/><b>KRG</b></>}
    {scene.kind === "projects" && <><i className="mini-product mini-campus"/><i className="mini-product mini-space"/><i className="mini-product mini-pipeline"/><b>WORK</b></>}
    {scene.kind === "engineering" && <><i className="mini-map-line line-a"/><i className="mini-map-line line-b"/><i className="mini-map-line line-c"/><b>SYS</b></>}
    {scene.kind === "experience" && <><i className="mini-log log-a"/><i className="mini-log log-b"/><i className="mini-log log-c"/><b>NOW</b></>}
    {scene.kind === "education" && <><i className="mini-book book-a"/><i className="mini-book book-b"/><b>STUDY</b></>}
    {scene.kind === "notes" && <><i className="mini-note note-a"/><i className="mini-note note-b"/><i className="mini-note note-c"/><b>∿</b></>}
    {scene.kind === "contact" && <><i className="mini-contact-ring"/><i className="mini-contact-dot"/><b>↗</b></>}
    <span className="preview-corner">0{index + 1}</span>
  </span>;
}

function SectionNavigator({ active, progress, onNavigate }) {
  return <aside className="section-rail" aria-label="Portfolio visual index">
    <a className="rail-brand" href="#intro" aria-label="Kishan Rana Ghosh — back to introduction"><span>KR</span><i>G.</i></a>
    <div className="rail-heading"><span>SCENES</span><span>0{scenes.length}</span></div>
    <nav className="rail-nav" aria-label="Portfolio sections">{scenes.map((scene, index) => <a key={scene.id} className={`rail-item${active === scene.id ? " is-current" : ""}`} href={`#${scene.id}`} onClick={(event) => { event.preventDefault(); onNavigate(scene.id); }} aria-current={active === scene.id ? "location" : undefined} aria-label={`${scene.number} — ${scene.title}`}>
      <span className="rail-item-number">{scene.number}</span><SectionPreview scene={scene} index={index} active={active === scene.id}/><span className="rail-item-name">{scene.title}</span><span className="rail-item-progress" style={{ "--scene-progress": active === scene.id ? `${progress * 100}%` : "0%" }}/>
    </a>)}</nav>
    <div className="rail-footer"><span className="rail-current"><i/> {scenes.find((scene) => scene.id === active)?.tone || scenes[0].tone}</span><span className="rail-scroll-meter"><i style={{ height: `${Math.max(3, progress * 100)}%` }}/></span><span className="rail-coordinate">MALDA / IN</span></div>
  </aside>;
}

function MiniIcon({ type }) {
  if (type === "campus") return <div className="product-visual visual-campus" aria-hidden="true"><span className="campus-sky"/><span className="campus-sun"/><div className="campus-building building-one"/><div className="campus-building building-two"/><div className="campus-building building-three"/><div className="campus-wire wire-one"/><div className="campus-wire wire-two"/><div className="campus-wire wire-three"/><span className="campus-label label-one">STUDENT</span><span className="campus-label label-two">FACULTY</span><span className="campus-label label-three">ADMIN</span><span className="campus-core">V</span><span className="product-art-caption">A CAMPUS, CONNECTED</span></div>;
  if (type === "space") return <div className="product-visual visual-space" aria-hidden="true"><div className="space-cube cube-one"/><div className="space-cube cube-two"/><div className="space-cube cube-three"/><span className="space-tile tile-one">IMG_2481<small>4.2 MB</small></span><span className="space-tile tile-two">PROJECTS<small>18 ITEMS</small></span><span className="space-tile tile-three">ARCHIVE<small>820 MB</small></span><span className="product-art-caption">STORAGE / IN EVERY DIMENSION</span></div>;
  return <div className="product-visual visual-pipeline" aria-hidden="true"><div className="pipeline-flow-line"/><div className="pipeline-box"><b>01</b><span>INGEST</span></div><div className="pipeline-box"><b>02</b><span>PROCESS</span></div><div className="pipeline-box"><b>03</b><span>DELIVER</span></div><div className="pipeline-wave">{Array.from({length:30},(_,i)=><i key={i}/>)}</div><span className="product-art-caption">MEDIA / THROUGH THE MACHINE</span></div>;
}

function ProjectModule({ project, index, active, onActivate }) {
  const type = projectModes[index] || "pipeline";
  return <article className={`project-module module-${type}${active ? " module-open" : ""}`}>
    <button className="project-module-trigger" onClick={() => onActivate(active ? null : index)} aria-expanded={active} aria-controls={`project-detail-${project.id}`}>
      <div className="project-module-art"><MiniIcon type={type}/><span className="module-index">PROJECT 0{index + 1}</span><span className="module-expand">{active ? "−" : "+"}</span></div>
      <div className="project-module-title"><span>{project.status || "SELECTED WORK"}</span><h3>{project.name}</h3><i><ArrowUpRight size={17}/></i></div>
    </button>
    <div className="project-detail" id={`project-detail-${project.id}`} hidden={!active}>
      <p>{project.description}</p><div className="project-tech">{(project.tech || []).map((item)=><span key={item}>{item}</span>)}</div><div className="project-detail-links">{project.liveLink && <a href={project.liveLink} target="_blank" rel="noopener noreferrer">OPEN PROJECT <ArrowUpRight size={14}/></a>}{project.githubLink && <a href={project.githubLink} target="_blank" rel="noopener noreferrer">SOURCE CODE <Github size={14}/></a>}{!project.liveLink && !project.githubLink && <span>Currently building</span>}</div>
    </div>
  </article>;
}

function Reveal({ children, className = "" }) { return <div className={`scene-reveal ${className}`}>{children}</div>; }

export default function EditorialPortfolio() {
  const { personal, projects, skills, exploring, education, experience, clientProjects = [], blogPosts = [] } = portfolioData;
  const featured = projects.filter((project) => project.featured);
  const rootRef = useRef(null);
  const contactRef = useRef(null);
  const [activeScene, setActiveScene] = useState("intro");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeProject, setActiveProject] = useState(null);
  const [activeSkill, setActiveSkill] = useState("Backend Development");
  const [sending, setSending] = useState(false);
  const [contactStatus, setContactStatus] = useState("");
  const skillGroup = skills.find((group) => group.category === activeSkill) || skills[0];

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const context = gsap.context(() => {
      const sections = gsap.utils.toArray(".exhibition-scene");
      sections.forEach((section, index) => {
        const reveals = section.querySelectorAll("[data-reveal]");
        if (!reduceMotion && reveals.length) gsap.fromTo(reveals, { opacity: 0, y: index % 2 ? 36 : 24, rotate: index % 3 === 0 ? -1.5 : 0 }, { opacity: 1, y: 0, rotate: 0, duration: .8, stagger: .09, ease: "power3.out", scrollTrigger: { trigger: section, start: "top 70%", once: true } });
        ScrollTrigger.create({ trigger: section, start: "top 55%", end: "bottom 45%", onEnter: () => setActiveScene(section.id), onEnterBack: () => setActiveScene(section.id) });
        if (!reduceMotion) {
          const art = section.querySelector("[data-scene-art]");
          if (art) gsap.fromTo(art, { y: 22, scale: .96 }, { y: -12, scale: 1, ease: "none", scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: .65 } });
        }
      });
      ScrollTrigger.create({ trigger: rootRef.current, start: "top top", end: "bottom bottom", onUpdate: (self) => setScrollProgress(self.progress) });
    }, rootRef);
    const handleResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", handleResize);
    return () => { window.removeEventListener("resize", handleResize); context.revert(); };
  }, []);

  useEffect(() => {
    const section = document.getElementById(activeScene);
    if (section) {
      const sceneIndex = scenes.findIndex((scene) => scene.id === activeScene);
      setScrollProgress(Math.min(1, Math.max(0, (window.scrollY - section.offsetTop + window.innerHeight * .45) / (section.offsetHeight + window.innerHeight * .1))));
      if (sceneIndex === scenes.length - 1 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) setScrollProgress(1);
    }
  }, [activeScene]);

  const navigateTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
  };
  const handleSubmit = async (event) => {
    event.preventDefault(); setSending(true); setContactStatus("");
    try { await emailjs.sendForm("service_8hjc37a", "template_l64wy22", contactRef.current, { publicKey: "H8P4OdLra6PfJ5V_t" }); contactRef.current.reset(); setContactStatus("Message sent — thanks for reaching out. I’ll be in touch soon."); }
    catch { setContactStatus("That didn’t go through. Please email me directly instead."); }
    finally { setSending(false); }
  };

  return <div className="exhibition-shell" ref={rootRef}>
    <SectionNavigator active={activeScene} progress={scrollProgress} onNavigate={navigateTo}/>
    <main className="exhibition-canvas">
      <div className="canvas-topline"><span>KISHAN RANA GHOSH / SELECTED WORKS</span><span>SCROLL TO MOVE THROUGH THE EXHIBITION <i>↓</i></span><span>{scenes.find((scene)=>scene.id===activeScene)?.number} / 07</span></div>
      <section className="exhibition-scene scene-intro" id="intro" data-scene="intro"><div className="intro-grid" data-scene-art><div className="intro-color-field"/><div className="intro-sticker">MALDA<br/>INDIA<br/><b>24°51′N</b></div><div className="intro-photo-wrap"><img src="/kishan-portrait.png" alt="Kishan Rana Ghosh, full-stack and mobile engineer" fetchPriority="high"/><span className="photo-caption">FIG. 001 / BUILDING BY HAND</span></div><div className="intro-name" data-reveal><span className="intro-overline">FULL-STACK ENGINEER <i>/</i> MOBILE ENGINEER</span><h1>KISHAN<br/><em>RANA<br/>GHOSH</em></h1><p>I build software by following the threads—interface to infrastructure, idea to system.</p><a href="#projects" className="scene-cta">ENTER THE WORK <ArrowDownRight size={16}/></a></div><div className="intro-asterisk">✳</div><span className="intro-coordinate">A DIGITAL EXHIBITION<br/>OF THINGS THAT WORK</span></div><div className="scene-foot"><span>01 — ORIGIN</span><span>CURIOUS ABOUT WHAT’S UNDER THE SURFACE</span></div></section>

      <section className="exhibition-scene scene-projects" id="projects" data-scene="projects"><div className="section-topline"><span>02 / SELECTED PROJECTS</span><span>PRODUCTS WITH SOMETHING TO SOLVE</span></div><div className="projects-heading" data-reveal><h2>Working<br/><i>systems.</i></h2><p>Three different problems. Three different scales. Open a project to explore its architecture, decisions, and tools.</p></div><div className="project-mosaic">{featured.map((project,index)=><ProjectModule key={project.id} project={project} index={index} active={activeProject===index} onActivate={setActiveProject}/>)}</div><div className="projects-footer"><span>PROJECT ARCHIVE</span><a href={personal.github} target="_blank" rel="noopener noreferrer">MORE WORK ON GITHUB <ArrowUpRight size={14}/></a>{clientProjects.map((project)=><a key={project.id} href={project.url} target="_blank" rel="noopener noreferrer">{project.name.toUpperCase()} — {project.description} <ArrowUpRight size={13}/></a>)}</div></section>

      <section className="exhibition-scene scene-engineering" id="engineering" data-scene="engineering"><div className="section-topline"><span>03 / ENGINEERING</span><span>HOW THE PARTS TALK TO EACH OTHER</span></div><div className="engineering-stage" data-scene-art><div className="engineering-title" data-reveal><span>NOT JUST THE SCREEN</span><h2>Whole<br/><b>systems.</b></h2><p>My practice moves between product surfaces and the services underneath them. Select a discipline to inspect the tools and ideas in that part of the stack.</p></div><div className="stack-web"><svg viewBox="0 0 600 500" role="presentation" aria-hidden="true"><path d="M300 240 L120 110 M300 240 L470 105 M300 240 L480 380 M300 240 L115 385 M300 240 L300 55 M120 110 L115 385 M470 105 L480 380 M120 110 L300 55 M470 105 L300 55 M115 385 L480 380"/></svg>{skills.map((group,index)=><button key={group.id} className={`stack-node stack-node-${index+1}${activeSkill===group.category?" chosen":""}`} onClick={()=>setActiveSkill(group.category)} aria-pressed={activeSkill===group.category}><span>{String(index+1).padStart(2,"0")}</span>{group.category.replace(" Development","")}</button>)}<span className="stack-core">SYSTEM<br/>DESIGN</span><span className="stack-caption">A NETWORK, NOT A CHECKLIST</span></div><div className="stack-readout" aria-live="polite"><span>DISCIPLINE / {String((skills.findIndex((group)=>group.category===activeSkill)+1)).padStart(2,"0")}</span><h3>{skillGroup.category}</h3><div>{skillGroup.items.map((item)=><i key={item}>{item}</i>)}</div><p>Also exploring: {exploring.join(" · ")}.</p></div></div><div className="scene-foot"><span>TOOLS CHANGE</span><span>THE CURIOSITY DOESN’T</span></div></section>

      <section className="exhibition-scene scene-experience" id="experience" data-scene="experience"><div className="section-topline"><span>04 / EXPERIENCE</span><span>WORKING WITH REAL PROBLEMS</span></div><div className="experience-layout" data-scene-art><div className="experience-heading" data-reveal><span>FIELD RECORD / 001</span><h2>Learning<br/>in <i>motion.</i></h2><p>My professional practice is still early. Here’s the experience I’ve actually gathered so far.</p><div className="experience-orbit"><span>2025</span><i/><b>NOW</b></div></div><div className="experience-entry" data-reveal>{experience.map((item,index)=><article key={item.id}><div className="entry-index">0{index+1}<span/></div><div className="entry-copy"><span>{item.period} / PROFESSIONAL EXPERIENCE</span><h3>{item.title}</h3><h4>{item.company}</h4><p>{item.description}</p><div className="entry-proof">{item.achievements?.map((achievement)=><span key={achievement}>{achievement}</span>)}</div></div></article>)}</div></div><div className="scene-foot"><span>BUILD / COLLABORATE / LEARN</span><span>NO HYPERBOLE. JUST THE WORK.</span></div></section>

      <section className="exhibition-scene scene-education" id="education" data-scene="education"><div className="section-topline"><span>05 / EDUCATION</span><span>KNOWLEDGE IN FORMATION</span></div><div className="education-wall" data-scene-art><div className="education-heading" data-reveal><span>STUDY IS A PRACTICE</span><h2>Learning<br/><i>out loud.</i></h2><p>Formal study, alongside the self-directed work of building software and understanding how it behaves.</p></div><div className="education-records">{education.map((item,index)=><article className={`education-record education-record-${index+1}`} key={item.id} data-reveal><span className="education-year">{item.year}</span><div className="education-glyph"><span>{index===0?"DS":"CS"}</span><i/></div><div className="education-copy"><span>STUDY / 0{index+1}</span><h3>{item.institution}</h3><h4>{item.degree}</h4><p>{item.description}</p></div><span className="record-seal">{index===0?"IITM":"GM"}</span></article>)}</div><span className="education-margin">MALDA ↔ CHENNAI / DISTANCE IS A MEDIUM</span></div><div className="scene-foot"><span>IN PROGRESS</span><span>2024 — PRESENT</span></div></section>

      <section className="exhibition-scene scene-notes" id="notes" data-scene="notes"><div className="section-topline"><span>06 / FIELD NOTES</span><span>THINGS WORTH REMEMBERING</span></div><div className="notes-heading" data-reveal><span>WORKBENCH / OPEN</span><h2>Thinking<br/>in <i>public.</i></h2><p>Engineering thoughts, technical experiments, and the lessons hiding in the details.</p></div>{blogPosts.length ? <div className="notes-publications">{blogPosts.map((post,index)=><a href={post.url||"#notes"} key={post.id||post.slug||post.title} className={`publication publication-${index%3}`}><span>0{index+1} / {post.date||"FIELD NOTE"}</span><h3>{post.title}</h3><p>{post.excerpt}</p><div>{(post.tags||[]).map((tag)=><i key={tag}>{tag}</i>)}</div><ArrowUpRight size={18}/></a>)}</div> : <div className="notes-room" data-scene-art><div className="note-sheet sheet-one"><span>FIELD NOTES / 00—01</span><b>Systems<br/>in the<br/>small.</b><i>01 — IN PROGRESS</i></div><div className="note-sheet sheet-two"><span>EXPERIMENT / 002</span><div className="note-wave">{Array.from({length:18},(_,i)=><i key={i}/>)}</div><b>THE SHAPE<br/>OF A REQUEST</b></div><div className="notes-placeholder"><span>NO PUBLICATIONS YET</span><p>The notebook is open. Articles will appear here as they’re ready—no filler, just ideas worth sharing.</p></div><span className="notes-marker">✳</span></div>}</section>

      <section className="exhibition-scene scene-contact" id="contact" data-scene="contact"><div className="section-topline"><span>07 / CONTACT</span><span>END OF EXHIBITION / BEGINNING OF A CONVERSATION</span></div><div className="contact-scene-layout" data-scene-art><div className="contact-visual" data-reveal><div className="contact-type-art"><span>HELLO</span><i>↗</i><b>LET’S<br/>BUILD<br/>SOMETHING.</b></div><div className="contact-signal-lines"><i/><i/><i/><i/><i/><i/></div><span className="contact-location"><MapPin size={13}/> MALDA, WEST BENGAL, INDIA</span></div><div className="contact-copy" data-reveal><span className="contact-eyebrow">DIRECT LINE / KR-GHOSH</span><h2>What are<br/>you <i>thinking?</i></h2><p>Have a project, a question, or just want to talk about the craft? My inbox is open.</p><a className="contact-email" href={`mailto:${personal.email}`}><Mail size={16}/>{personal.email}<ArrowUpRight size={15}/></a><div className="contact-socials"><a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17}/></a><a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17}/></a><a href={personal.leetcode} target="_blank" rel="noopener noreferrer" aria-label="LeetCode"><SiLeetcode size={17}/></a><a href={`tel:${personal.phone}`} aria-label="Phone"><Phone size={16}/></a></div></div><form className="contact-form" ref={contactRef} onSubmit={handleSubmit} data-reveal><span>WRITE A NOTE</span><label htmlFor="contact-name">YOUR NAME<input id="contact-name" name="name" type="text" autoComplete="name" placeholder="How should I call you?" required/></label><label htmlFor="contact-email">YOUR EMAIL<input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required/></label><label htmlFor="contact-message">MESSAGE<textarea id="contact-message" name="message" rows="3" placeholder="Tell me a little about what you have in mind…" required/></label><div className="contact-submit"><p role="status" aria-live="polite">{contactStatus}</p><button disabled={sending} type="submit">{sending?"SENDING":"SEND NOTE"}<Send size={14}/></button></div></form></div><footer className="contact-footer"><span>KISHAN RANA GHOSH · FULL-STACK / MOBILE ENGINEER</span><span>BUILT IN MALDA · © {new Date().getFullYear()}</span><a href="#intro">BACK TO THE BEGINNING ↑</a></footer></section>
    </main>
    <div className="mobile-scene-status" aria-live="polite"><span>{scenes.find((scene)=>scene.id===activeScene)?.number}</span><i/><b>{scenes.find((scene)=>scene.id===activeScene)?.title}</b></div>
  </div>;
}

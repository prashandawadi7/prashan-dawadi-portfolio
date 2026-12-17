"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Check, Download, ExternalLink, Facebook, Github, Instagram, Linkedin, Menu, Moon, Sun, Music2, X, Youtube } from "lucide-react";

type Project = { index: string; name: string; category: string; description: string; href: string; repo: string };
type SocialProfile = { label: string; href: string; icon: React.ReactNode };

const projects: Project[] = [{
  index: "01",
  name: "ERA Online Class",
  category: "FOUNDER / EDUCATION TECHNOLOGY",
  description: "An online mock-test platform for students preparing for CEE, IOE and AG/VET entrance examinations. The product brings exam practice, daily challenges and performance feedback into one focused preparation space.",
  href: "https://era-online-class.vercel.app/",
  repo: "https://github.com/prashandawadi7/era-online-class"
}];
const skills = ["C", "C++", "Java", "Python", "HTML"];
const prashanAiProfiles: SocialProfile[] = [
  { label: "YOUTUBE", href: "https://youtube.com/@prashanai", icon: <Youtube size={16} /> },
  { label: "TIKTOK", href: "https://www.tiktok.com/@prashan.ai6", icon: <Music2 size={16} /> },
  { label: "FACEBOOK", href: "https://www.facebook.com/profile.php?id=100069388334664", icon: <Facebook size={16} /> },
  { label: "INSTAGRAM", href: "https://www.instagram.com/prashan_ai/", icon: <Instagram size={16} /> }
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);
  const [formState, setFormState] = useState<"idle" | "error" | "success">("idle");
  const [currentYear, setCurrentYear] = useState("2026");

  useEffect(() => {
    const stored = localStorage.getItem("prashan-theme");
    setDark(stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches);
    setCurrentYear(String(new Date().getFullYear()));
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    localStorage.setItem("prashan-theme", dark ? "dark" : "light");
  }, [dark]);

  function submitContact(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();
    if (!name || !/^\S+@\S+\.\S+$/.test(email) || message.length < 12) { setFormState("error"); return; }
    setFormState("success");
    window.location.href = `mailto:prasan.dawadi7@gmail.com?subject=${encodeURIComponent(`Portfolio enquiry from ${name}`)}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`;
  }

  return <main>
    <header className="site-header"><a className="brand" href="#home" aria-label="Prashan Dawadi home"><span className="brand-mark">PD</span><span>PRASHAN DAWADI</span></a><nav className={`desktop-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">{[["About", "#about"], ["Work", "#work"], ["Experience", "#experience"], ["Contact", "#contact"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}</nav><div className="header-tools"><button className="theme-toggle" onClick={() => setDark(!dark)} aria-label={`Switch to ${dark ? "light" : "dark"} mode`}>{dark ? <Sun size={16}/> : <Moon size={16}/>}</button><a className="header-cta" href="#contact">LET&apos;S TALK <ArrowUpRight size={15}/></a><button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation" aria-expanded={menuOpen}>{menuOpen ? <X/> : <Menu/>}</button></div></header>

    <section className="hero section-wrap" id="home"><div className="hero-kicker"><span className="status-dot"/> COMPUTER ENGINEERING / NEPAL <span className="hero-index">PORTFOLIO / 2026</span></div><div className="hero-grid"><div className="hero-copy"><p className="eyebrow">COMPUTER ENGINEERING STUDENT · DEVELOPER · FOUNDER</p><h1>Building ideas<br/><em>into reality.</em></h1><p className="hero-intro">I&apos;m Prashan Dawadi — a computer engineering student, developer and founder interested in turning thoughtful ideas into useful digital experiences.</p><div className="hero-actions"><a className="button button-dark" href="#work">EXPLORE MY WORK <ArrowUpRight size={16}/></a><a className="text-link" href="/cv/Prashan_Dawadi_CV.pdf" download>DOWNLOAD CV <Download size={15}/></a></div><div className="hero-socials"><a href="https://github.com/prashandawadi7" target="_blank" rel="noreferrer"><Github size={17}/> GITHUB <ExternalLink size={11}/></a><a href="https://www.linkedin.com/in/prashan-dawadi-881243393/" target="_blank" rel="noreferrer"><Linkedin size={17}/> LINKEDIN <ExternalLink size={11}/></a></div></div><div className="portrait-frame"><div className="portrait-top"><span>PERSONAL PROFILE</span><span>PD — 001</span></div><div className="portrait-photo"><Image src="/images/profile.webp" alt="Portrait of Prashan Dawadi" fill priority sizes="(max-width: 800px) 90vw, 40vw" style={{objectFit: "cover", objectPosition: "center 38%"}}/></div><div className="portrait-caption"><span>BASED IN NEPAL</span><span>CURIOUS BY NATURE. BUILT TO CREATE.</span></div></div></div><div className="hero-bottom"><span>SCROLL TO DISCOVER</span><span className="scroll-line"/></div></section>
    <section className="intro-band"><p>THREE DIMENSIONS. ONE DIRECTION.</p><div className="intro-band-grid"><span>01 / ENGINEERING</span><span>02 / DEVELOPMENT</span><span>03 / ENTREPRENEURSHIP</span></div></section>
    <section className="content-section section-wrap" id="about"><SectionHeading number="01" label="A LITTLE ABOUT ME" note="THE PERSON BEHIND THE PROJECTS"/><div className="about-grid"><h2>Curiosity is where<br/>every good build <em>begins.</em></h2><div className="about-copy"><p>I bring together computer engineering, software development, entrepreneurship and practical experience with computer hardware and technology.</p><p>I enjoy learning how systems work, solving real problems and turning early ideas into useful, considered products.</p><a className="inline-link" href="#contact">LET&apos;S CONNECT <ArrowUpRight size={15}/></a></div></div></section>
    <section className="work-section" id="work"><div className="section-wrap"><SectionHeading number="02" label="SELECTED WORK" note="A GROWING COLLECTION"/><div className="work-title-row"><h2>Ideas made<br/><em>tangible.</em></h2><p>Projects are where learning meets execution. This collection is designed to grow with the work.</p></div>{projects.map(project => <ProjectCard key={project.index} project={project}/>)}<PrashanAiCard/></div></section>
    <section className="content-section section-wrap" id="skills"><SectionHeading number="03" label="TOOLS & TECHNOLOGIES" note="ALWAYS LEARNING"/><div className="skills-grid"><h2>Learning.<br/><em>Building.</em><br/>Improving.</h2><div className="skill-list">{skills.map((skill, i) => <div className="skill-item" key={skill}><span>0{i + 1}</span><strong>{skill}</strong><span className="skill-arrow">↗</span></div>)}</div></div><p className="skills-footnote">A snapshot of technologies I have worked with. This list will grow as I continue learning and building.</p></section>
    <section className="experience-section" id="experience"><div className="section-wrap"><SectionHeading number="04" label="EXPERIENCE & EDUCATION" note="LEARNING THROUGH PRACTICE"/><div className="timeline-grid"><Timeline title={<>Hands-on<br/><em>experience.</em></>}><div className="timeline-entry"><span className="timeline-label">TECHNICAL & OPERATIONS ASSOCIATE</span><h3>Smart Computer Traders</h3><p className="muted">Chanauli, Chitwan, Nepal</p><p>Computer hardware handling, software installation, troubleshooting, customer support, sales, billing, inventory management and daily computer shop operations.</p><div className="tag-row"><span>HARDWARE</span><span>TECH SUPPORT</span><span>OPERATIONS</span></div></div></Timeline><Timeline title={<>Built on<br/><em>learning.</em></>}><div className="timeline-entry"><span className="timeline-label">2025 BATCH · ONGOING</span><h3>BE Computer Engineering</h3><p className="muted">Pokhara University</p></div><div className="timeline-entry"><span className="timeline-label">COMPLETED 2082 BS</span><h3>+2 Science</h3><p className="muted">Orchid Science College</p></div><div className="timeline-entry"><span className="timeline-label">SECONDARY EDUCATION</span><h3>SEE</h3><p className="muted">Shree Himalaya DN Secondary School</p></div></Timeline></div></div></section>
    <section className="content-section section-wrap" id="contact"><SectionHeading number="05" label="CONTACT" note="OPEN TO GOOD CONVERSATIONS"/><div className="contact-grid"><div><h2>Have an idea?<br/><em>Let&apos;s build it.</em></h2><p className="contact-intro">For project conversations, collaboration or professional opportunities, send a note. The form opens your email client with the details filled in.</p><form className="contact-form" onSubmit={submitContact} noValidate><label>Name<input name="name" type="text" placeholder="Your name" required/></label><label>Email<input name="email" type="email" placeholder="you@example.com" required/></label><label>Message<textarea name="message" rows={4} placeholder="Tell me a little about the idea..." required minLength={12}/></label><button className="button button-dark" type="submit">SEND ENQUIRY <ArrowUpRight size={16}/></button>{formState === "error" && <p className="form-status error" role="alert">Please enter your name, a valid email and a message of at least 12 characters.</p>}{formState === "success" && <p className="form-status" role="status"><Check size={15}/> Your email draft is ready.</p>}</form></div><div className="contact-side"><span className="eyebrow">DIRECT CONTACT</span><a className="email-link" href="mailto:prasan.dawadi7@gmail.com">prasan.dawadi7@gmail.com <ArrowUpRight size={18}/></a><a href="https://github.com/prashandawadi7" target="_blank" rel="noreferrer"><Github/> GitHub <ArrowUpRight size={16}/></a><a href="https://www.linkedin.com/in/prashan-dawadi-881243393/" target="_blank" rel="noreferrer"><Linkedin/> LinkedIn <ArrowUpRight size={16}/></a><p className="form-note">No server-side form is being claimed. Add an email provider and server route later if direct web submissions are needed.</p></div></div></section>
    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">PD</span><span>PRASHAN DAWADI</span></a><span>BUILDING IDEAS INTO REALITY.</span><a href="#home">BACK TO TOP ↑</a><span>© {currentYear} PRASHAN DAWADI</span></footer>
  </main>;
}

function SectionHeading({number, label, note}: {number: string; label: string; note: string}) { return <div className="section-heading"><p className="eyebrow">{number} — {label}</p><span className="section-note">{note}</span></div>; }
function Timeline({title, children}: {title: React.ReactNode; children: React.ReactNode}) { return <div className="timeline-column"><div className="timeline-icon">✦</div><h2>{title}</h2>{children}</div>; }
function ProjectCard({project}: {project: Project}) { return <article className="featured-project"><div className="project-visual"><div className="project-visual-top"><span>ERA / ONLINE CLASS</span><span>PROJECT {project.index}</span></div><div className="project-screen"><div className="screen-brand">era<span>.</span></div><div className="screen-title">Prepare with<br/><em>purpose.</em></div><div className="screen-bottom"><span>MOCK TEST PLATFORM</span><span>CEE · IOE · AG/VET</span></div><div className="screen-orbit orbit-one"/><div className="screen-orbit orbit-two"/></div><span className="visual-caption">EDUCATION TECHNOLOGY / NEPAL</span></div><div className="project-info"><p className="eyebrow">{project.category}</p><h3>{project.name}</h3><p>{project.description}</p><div className="project-facts"><span>01 / MOCK TESTS</span><span>02 / DAILY CHALLENGE</span><span>03 / PERFORMANCE FEEDBACK</span></div><div className="project-links"><a href={project.href} target="_blank" rel="noreferrer">VISIT LIVE PROJECT <ArrowUpRight size={15}/></a><a href={project.repo} target="_blank" rel="noreferrer">VIEW SOURCE <Github size={15}/></a></div></div></article>; }
function PrashanAiCard() { return <article className="featured-project ai-project"><div className="project-visual ai-visual"><div className="project-visual-top"><span>PRASHAN AI / DIGITAL MEDIA</span><span>VENTURE 02</span></div><div className="ai-screen"><span className="ai-screen-kicker">AI-POWERED CONTENT STUDIO</span><strong>PRASHAN<br/><em>AI</em></strong><span className="ai-screen-caption">STORY · MOTION · AUDIENCE</span><span className="ai-screen-line"/></div><span className="visual-caption">FOUNDER-LED DIGITAL MEDIA / NEPAL</span></div><div className="project-info"><p className="eyebrow">FOUNDER &amp; CONTENT CREATOR</p><h3>PRASHAN AI</h3><p>PRASHAN AI is an AI-powered digital content creation brand focused on entertainment, creative storytelling, AI-generated videos and social media content. I develop concepts, lead production and build audiences across platforms.</p><div className="ai-achievement"><strong>40K+</strong><span>COMBINED FOLLOWERS<br/>ACROSS FOUR PLATFORMS<br/>AS OF DECEMBER 2026</span></div><div className="ai-platforms"><span>YOUTUBE · 10K+</span><span>TIKTOK · 10K+</span><span>FACEBOOK · 10K+</span><span>INSTAGRAM · GROWING</span></div><div className="project-links ai-links">{prashanAiProfiles.map(profile => <a key={profile.label} href={profile.href} target="_blank" rel="noreferrer" aria-label={`Visit PRASHAN AI on ${profile.label}`}>{profile.icon}{profile.label}<ExternalLink size={11}/></a>)}</div></div></article>; }

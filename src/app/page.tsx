"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {
  ArrowDown,
  ArrowUpRight,
  Instagram,
  Mail,
  Menu,
  MessageCircle,
  Moon,
  Music2,
  Sun,
  X,
} from "lucide-react";
import { projects } from "@/data/projects";

const skillGroups = [
  { number: "01", title: "Programming languages", items: ["JavaScript", "TypeScript", "PHP", "HTML", "CSS"] },
  { number: "02", title: "Frontend development", items: ["Next.js", "Tailwind CSS", "JavaScript", "TypeScript"] },
  { number: "03", title: "Backend development", items: ["PHP", "Node.js"] },
  { number: "04", title: "Database & services", items: ["MySQL", "PostgreSQL", "Supabase"] },
  { number: "05", title: "Tools & workflow", items: ["Git", "GitHub", "VS Code"] },
];

const profileLinks = [
  { label: "WhatsApp", href: "https://wa.me/6281515272783", icon: MessageCircle },
  { label: "TikTok", href: "https://www.tiktok.com/@breesks", icon: Music2 },
  { label: "Instagram", href: "https://www.instagram.com/brehnatasks/", icon: Instagram },
  { label: "Email", href: "mailto:brehnattasurya@gmail.com", icon: Mail },
];

const links = [
  { label: "ABOUT", href: "#about" },
  { label: "PROJECTS", href: "#projects" },
  { label: "SKILLS", href: "#skills" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "CONTACT", href: "#contact" },
];

function TiltCard({ className, children }: { className: string; children: ReactNode }) {
  const cardRef = useRef<HTMLElement | null>(null);

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const card = cardRef.current;
    if (!card) return;
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;
    card.style.setProperty("--tilt-x", `${(0.5 - y) * 8}deg`);
    card.style.setProperty("--tilt-y", `${(x - 0.5) * 10}deg`);
    card.style.setProperty("--shift-x", `${(x - 0.5) * 24}px`);
    card.style.setProperty("--shift-y", `${(y - 0.5) * 20}px`);
    card.style.setProperty("--pointer-x", `${x * 100}%`);
    card.style.setProperty("--pointer-y", `${y * 100}%`);
  }

  function resetPointer() {
    const card = cardRef.current;
    if (!card) return;
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
    card.style.setProperty("--shift-x", "0px");
    card.style.setProperty("--shift-y", "0px");
    card.style.setProperty("--pointer-x", "50%");
    card.style.setProperty("--pointer-y", "50%");
  }

  return <article ref={(element) => { cardRef.current = element; }} className={`tilt-card ${className}`} onPointerMove={handlePointerMove} onPointerLeave={resetPointer}>{children}</article>;
}

function DraggableIdCard() {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [path, setPath] = useState("");
  const dragStart = useRef({ x: 0, y: 0 });

  function handlePointerDown(event: ReactPointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    event.preventDefault();
    event.stopPropagation();
    dragStart.current = { x: event.clientX - offset.x, y: event.clientY - offset.y };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  }

  function handlePointerMove(event: ReactPointerEvent<HTMLDivElement>) {
    if (!dragging) return;
    event.stopPropagation();
    const next = { x: Math.max(-150, Math.min(150, event.clientX - dragStart.current.x)), y: Math.max(-90, Math.min(145, event.clientY - dragStart.current.y)) };
    setOffset(next);
    const stage = event.currentTarget.parentElement;
    const card = cardRef.current;
    if (!stage || !card) return;
    const scaleX = 500 / stage.clientWidth;
    const scaleY = 575 / stage.clientHeight;
    const anchorX = 250;
    const anchorY = (window.innerWidth <= 650 ? 152 : 191) * scaleY;
    const cardX = anchorX + next.x * scaleX;
    const cardY = (stage.clientHeight - card.offsetHeight + next.y) * scaleY;
    const controlY = Math.max(anchorY + 28, cardY * .68);
    setPath(`M ${anchorX} ${anchorY} C ${anchorX + next.x * scaleX * .14} ${controlY}, ${cardX - next.x * scaleX * .12} ${controlY}, ${cardX} ${cardY + 12}`);
  }

  function releaseCard() {
    setDragging(false);
    setOffset({ x: 0, y: 0 });
    window.setTimeout(() => setPath(""), 440);
  }

  return <div className="id-card-stage">
    <div className="id-lanyard"><span>BREHNATA Â· WEB DEVELOPER</span><b>B.</b></div>
    <svg className={`id-elastic${dragging ? " is-dragging" : ""}`} aria-hidden="true" viewBox="0 0 500 575" preserveAspectRatio="none">{path && <><path d={path} className="id-elastic-shadow" /><path d={path} className="id-elastic-core" /><path d={path} className="id-elastic-highlight" /></>}</svg>
    <div className="id-clip"><i /></div>
    <div ref={cardRef} className={`id-card-drag${dragging ? " is-dragging" : ""}`} style={{ "--drag-x": `${offset.x}px`, "--drag-y": `${offset.y}px` } as React.CSSProperties} onPointerDown={handlePointerDown} onPointerMove={handlePointerMove} onPointerUp={releaseCard} onPointerCancel={releaseCard} role="button" tabIndex={0} aria-label="Tarik kartu identitas untuk meregangkan talinya">
      <div className="id-card">
        <div className="id-card-head"><span>BREHNATA.DEV</span><span>PORTFOLIO / 01</span></div>
        <div className="id-photo"><Image src="/images/foto-jas.jpg" alt="Brehnata mengenakan jas" fill sizes="(max-width: 650px) 230px, 280px" draggable={false} /></div>
        <div className="id-person"><span>FULL-STACK WEB DEVELOPER</span><h3>Brehnata<br />Suryo</h3></div>
        <div className="id-card-bottom"><span>@breesks</span><span>INDONESIA</span></div>
      </div>
    </div>
  </div>;
}

function ProjectArtwork({ url, title }: { url?: string; title: string }) {
  if (!url) return <><span className="art-orbit art-orbit-one" /><span className="art-orbit art-orbit-two" /><span className="art-shape" /></>;
  return <div className="project-live-frame"><iframe src={url} title={`Live preview: ${title}`} loading="lazy" tabIndex={-1} /></div>;
}

export default function Home() {
  const pageRef = useRef<HTMLElement | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);

  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const updateGrid = () => {
      document.documentElement.style.setProperty("--hero-scroll", `${Math.min(window.scrollY, 1400) * -0.18}px`);
    };
    window.addEventListener("scroll", updateGrid, { passive: true });
    updateGrid();

    if (reduceMotion || !pageRef.current) return () => window.removeEventListener("scroll", updateGrid);

    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ autoRaf: false, lerp: 0.09, smoothWheel: true, anchors: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);

    const animations = gsap.context(() => {
      gsap.fromTo(".hero-meta > span", { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.65, stagger: 0.1, ease: "power2.out" });
      gsap.fromTo(".hero-name-left", { autoAlpha: 0, x: -28 }, { autoAlpha: 1, x: 0, duration: 0.85, delay: 0.08, ease: "power3.out" });
      gsap.fromTo(".hero-name-right", { autoAlpha: 0, x: 28 }, { autoAlpha: 1, x: 0, duration: 0.85, delay: 0.08, ease: "power3.out" });
      gsap.fromTo(".hero-portrait", { autoAlpha: 0, clipPath: "inset(0 0 12% 0 round 47% 47% 8px 8px)" }, { autoAlpha: 1, clipPath: "inset(0 0 0 0 round 47% 47% 8px 8px)", duration: 1, ease: "power3.out" });
      gsap.fromTo(".hero-description", { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: 0.7, delay: 0.25, ease: "power2.out" });

      gsap.utils.toArray<HTMLElement>(".about-title, .about-feature-card, .about-photo, .about-note, .toolkit-profile, .toolkit-panel, .section-label, .section-heading-row, .project-card, .experience-copy, .footer-main").forEach((element) => {
        gsap.fromTo(element, { autoAlpha: 0, clipPath: "inset(0 0 10% 0 round 18px)" }, {
          autoAlpha: 1,
          clipPath: "inset(0 0 0 0 round 18px)",
          duration: 0.72,
          ease: "power2.out",
          scrollTrigger: { trigger: element, start: "top 88%", once: true },
        });
      });
    }, pageRef);

    const refresh = window.requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => {
      window.removeEventListener("scroll", updateGrid);
      window.cancelAnimationFrame(refresh);
      animations.revert();
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  function toggleTheme() {
    const next = !light;
    setLight(next);
    document.documentElement.dataset.theme = next ? "light" : "dark";
  }

  return (
    <main ref={pageRef} className="faliq-site">
      <header className="faliq-nav">
        <a className="nav-brand" href="#home" aria-label="Brehnata, home">
          <span className="brand-mark">B.</span>
          <span className="brand-copy"><b>Brehnata</b><small>Full-Stack Web Developer</small></span>
        </a>
        <nav className="nav-links" aria-label="Main navigation">
          {links.map((link) => <a key={link.label} href={link.href}>{link.label}</a>)}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={light ? "Switch to dark theme" : "Switch to light theme"}>
            {light ? <Moon size={16} /> : <Sun size={16} />}
          </button>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}>
            {menuOpen ? <X size={19} /> : <Menu size={19} />}<span>Menu</span>
          </button>
        </div>
        {menuOpen && <nav className="mobile-links" aria-label="Mobile navigation">{links.map((link) => <a key={link.label} href={link.href} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={15} /></a>)}</nav>}
      </header>

      <section className="f-hero" id="home" aria-labelledby="hero-title">
        <div className="hero-meta"><span>FULL-STACK <i /> WEB DEVELOPER <i /> INDONESIA</span><span className="availability"><b /> OPEN TO PROJECTS</span></div>
        <div className="hero-stage">
          <div className="hero-name hero-name-left">Brehnata<span className="social-row"><a href={profileLinks[0].href} target="_blank" rel="noreferrer" aria-label="WhatsApp"><MessageCircle /></a><a href={profileLinks[3].href} aria-label="Email"><Mail /></a></span></div>
          <TiltCard className="hero-portrait">
            <div className="portrait-halo" />
            <Image src="/images/bree.png" alt="Foto Brehnata" fill priority sizes="(max-width: 650px) 64vw, 430px" />
            <span className="portrait-index">01 / PROFILE</span>
          </TiltCard>
          <div className="hero-name hero-name-right">Suryo<span className="hero-period">.</span><span className="social-row"><a href={profileLinks[1].href} target="_blank" rel="noreferrer" aria-label="TikTok"><Music2 /></a><a href={profileLinks[2].href} target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a></span></div>
        </div>
        <h1 id="hero-title" className="sr-only">Brehnata Suryo, Full-Stack Web Developer</h1>
        <div className="hero-description"><span className="hero-role">FULL-STACK WEB DEVELOPER</span><p>Building useful, thoughtful digital experiences for the web.</p><a className="hero-scroll" href="#about">SCROLL TO EXPLORE <ArrowDown size={14} /></a></div>
        <div className="availability-ribbon" aria-label="Building for the web. Open to projects and collaboration.">
          <div className="ribbon-track" aria-hidden="true">{[0, 1].map((copy) => <div className="ribbon-segment" key={copy}><span>FULL-STACK WEB DEVELOPER</span><b>Ã¢Å“Â³</b><span>AVAILABLE FOR PROJECTS</span><b>Ã¢Å“Â³</b><span>BUILDING USEFUL THINGS</span><b>Ã¢Å“Â³</b></div>)}</div>
        </div>
      </section>

      <div className="page-shell">
        <section className="intro-section" id="about">
          <div className="about-title"><span className="section-index">01 / ABOUT</span><h2>ABOUT ME <span aria-hidden="true">Ã¢Å“Â³</span></h2></div>
          <div className="about-feature-grid">
            <TiltCard className="about-feature-card">
              <span className="about-card-index">A LITTLE INTRODUCTION</span>
              <h3>HI, I&apos;M BREHNATA.</h3>
              <p className="about-lead">I am a Full-Stack Web Developer passionate about transforming ideas into functional, scalable, and meaningful digital solutions.</p>
              <p>My experience includes web-based information systems, management platforms, and interactive applications. I enjoy exploring new technologies, solving technical challenges, and building applications that provide meaningful value to their users.</p>
              <div className="about-actions"><a className="contact-button" href="#projects">Explore projects <ArrowUpRight size={16} /></a><a className="about-secondary-link" href="#skills">View my toolkit <ArrowUpRight size={15} /></a></div>
            </TiltCard>
            <TiltCard className="about-photo"><Image src="/images/foto-coding.PNG" alt="Brehnata sedang coding" fill sizes="(max-width: 760px) 92vw, 32vw" /></TiltCard>
          </div>
          <div className="about-notes"><TiltCard className="about-note"><span>01</span><h3>Curiosity first</h3><p>Exploring tools and techniques that help ideas take shape.</p></TiltCard><TiltCard className="about-note"><span>02</span><h3>Built with intent</h3><p>Starting with the user&apos;s needs and choosing a useful approach.</p></TiltCard><TiltCard className="about-note"><span>03</span><h3>Always learning</h3><p>Each project is a chance to refine how I design and build.</p></TiltCard></div>
        </section>

        <section className="toolkit-section" id="skills">
          <TiltCard className="toolkit-profile">
            <div className="toolkit-profile-top"><span className="toolkit-monogram">B.</span><span className="toolkit-project-count">{String(projects.length).padStart(2, "0")} PROJECTS</span></div>
            <span className="toolkit-eyebrow">FULL-STACK WEB DEVELOPER</span>
            <h2>WEB SYSTEMS<br />&amp; APPLICATIONS</h2>
            <p>Building information systems, management platforms, and interactive web applications with a practical focus on useful features.</p>
            <div className="toolkit-tags"><span>Information systems</span><span>Web applications</span><span>Utilities</span></div>
            <div className="toolkit-profile-bottom"><strong>{String(skillGroups.length).padStart(2, "0")}</strong><span>SKILL GROUPS<br />IN MY TOOLKIT</span></div>
          </TiltCard>
          <TiltCard className="toolkit-panel">
            <div className="toolkit-heading"><span aria-hidden="true">&gt;_</span><h2>TECH STACK</h2></div>
            <div className="toolkit-groups">{skillGroups.map((group) => <div className="toolkit-group" key={group.number}><h3>{group.title}</h3><div>{group.items.map((item) => <span key={item}>{item}</span>)}</div></div>)}</div>
          </TiltCard>
        </section>

        <section className="projects-section" id="projects">
          <div className="section-label"><span>02 / SELECTED WORK</span><span>{String(projects.length).padStart(2, "0")} PROJECTS</span></div>
          <div className="section-heading-row"><h2>Made to<br /><em>make sense.</em></h2><p>A selection of web applications, information systems, and small utilities.</p></div>
          <div className="project-grid">
            {projects.map((project, index) => <TiltCard className={`project-card project-${project.accent} project-${project.slug}`} key={project.slug}>
              <div className="project-art" aria-hidden="true">
                {project.previewImage ? <Image className="project-preview-image" src={project.previewImage} alt="" fill sizes="(max-width: 650px) 90vw, (max-width: 900px) 45vw, 580px" /> : <ProjectArtwork url={project.demoUrl} title={project.title} />}
                <span className="art-code">{String(index + 1).padStart(2, "0")}<br /><small>SELECTED WORK</small></span>
              </div>
              <div className="project-info"><div className="project-overline"><span>{project.category.toUpperCase()}</span><span>{project.stack.filter((item) => !item.startsWith("[")).join(" Ã‚Â· ") || "STACK NOT LISTED"}</span></div><h3>{project.title}<ArrowUpRight size={20} /></h3><p>{project.summary}</p><a href={project.demoUrl ?? "#contact"} target={project.demoUrl ? "_blank" : undefined} rel={project.demoUrl ? "noreferrer" : undefined} className="project-link">VIEW PROJECT <ArrowUpRight size={14} /></a></div>
            </TiltCard>)}
          </div>
        </section>

        <section className="experience-section" id="experience">
          <div className="experience-showcase">
            <DraggableIdCard />
            <div className="experience-copy">
              <span className="section-index">04 / EXPERIENCE</span>
              <h2>Where I put<br />skills to work.</h2>
              <p>From web applications to information systems, I enjoy building practical tools that turn ideas into something people can use.</p>
              <a className="contact-button" href="#projects">View my projects <ArrowUpRight size={17} /></a>
            </div>
          </div>
        </section>
      </div>

      <footer className="f-footer" id="contact">
        <div className="footer-inner">
          <div className="footer-main">
            <div className="footer-kicker">05 / CONTACT <span>LET&apos;S TALK</span></div>
            <h2>Have an idea?<br />Let&apos;s build something together.</h2>
            <p>Have a project in mind, an interesting collaboration, or just want to connect? Feel free to reach out.</p>
            <a className="contact-button" href="mailto:brehnattasurya@gmail.com">Contact me <ArrowUpRight size={17} /></a>
            <div className="footer-socials">{profileLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined}><Icon size={17} /> {label}</a>)}</div>
          </div>
          <div className="footer-side"><div className="footer-monogram">B<span>.</span></div><p>Full-Stack Web<br />Developer</p><a href="#home">BACK TO TOP Ã¢â€ â€˜</a></div>
          <div className="footer-bottom"><span>Ã‚Â© {new Date().getFullYear()} Brehnata. All rights reserved.</span><span>Designed with purpose. Built with precision.</span><a href="#home">INDONESIA Ã¢â€ â€”</a></div>
        </div>
      </footer>
    </main>
  );
}

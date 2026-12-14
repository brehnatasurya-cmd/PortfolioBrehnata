import Image from "next/image";
import { ArrowDown, Instagram, Mail, MessageCircle, MoveUpRight, Music2 } from "lucide-react";
import { ContactForm } from "@/components/contact-form";
import { NeonCard } from "@/components/neon-card";
import { ProjectList } from "@/components/project-list";
import { Reveal } from "@/components/reveal";
import { SiteNav } from "@/components/site-nav";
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

export default function Home() {
  const year = new Date().getFullYear();
  const projectCount = projects.length;

  return (
    <>
      <a className="skip-link" href="#main">Lewati ke konten</a>
      <SiteNav />
      <main id="main">
        <section className="hero section-wrap" id="home" aria-labelledby="hero-title">
          <div className="hero-topline"><span>PORTFOLIO / SELECTED WORK</span><span className="hero-location">INDEPENDENT DEVELOPER <i aria-hidden="true" /></span></div>
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-kicker"><span className="kicker-line" /> FULL-STACK WEB DEVELOPER</p>
              <h1 id="hero-title">Building<br /><em>Digital</em><br />Experiences<span className="period">.</span></h1>
              <p className="hero-summary">Full-Stack Web Developer passionate about transforming ideas into functional, scalable, and meaningful digital solutions.</p>
              <div className="hero-actions">
                <a className="button button--primary" href="#projects">Explore my projects <ArrowDown size={16} aria-hidden="true" /></a>
                <span className="cv-note">CV <span>Coming soon</span></span>
              </div>
              <div className="hero-socials" aria-label="Tautan kontak">
                {profileLinks.map(({ label, href, icon: Icon }) => href ? (
                  <a className="profile-link" key={label} href={href} target="_blank" rel="noreferrer"><Icon size={17} aria-hidden="true" /><span>{label}</span><MoveUpRight size={12} aria-hidden="true" /></a>
                ) : (
                  <span className="profile-link profile-link--pending" key={label}><Icon size={17} aria-hidden="true" /><span>{label}</span><small>Segera</small></span>
                ))}
              </div>
            </div>
            <div className="hero-side" aria-label="Identitas portofolio">
              <div className="hero-index"><span>SELECTED WORK</span><strong>{String(projectCount).padStart(2, "0")}<span> PROJECTS</span></strong></div>
              <div className="profile-portrait"><Image src="/images/bree.png" alt="Foto Brehnata" fill priority sizes="(max-width: 760px) 58vw, 320px" /></div>
              <p className="hero-side-caption">Thoughtful interfaces.<br />Useful systems. Built with care.</p>
            </div>
          </div>
          <a className="scroll-cue" href="#about"><span>Scroll to explore</span><span className="scroll-line" /></a>
        </section>

        <section className="about section-wrap section-space" id="about" aria-labelledby="about-title">
          <Reveal><div className="section-heading"><span className="section-index">01 / ABOUT</span><h2 id="about-title">Beyond<br /><em>the code.</em></h2></div></Reveal>
          <div className="about-content">
            <Reveal direction="right"><p className="about-lead">I am a Full-Stack Web Developer passionate about transforming ideas into functional digital solutions.</p></Reveal>
            <Reveal><p className="about-copy">My experience includes developing web-based information systems, management platforms, and interactive applications using various technologies. I enjoy exploring new technologies, solving technical challenges, and building applications that provide meaningful value to their users.</p></Reveal>
            <div className="about-notes">
              <Reveal delay={50}><div><span>01</span><h3>Curiosity first</h3><p>Exploring tools and techniques that help ideas take shape.</p></div></Reveal>
              <Reveal delay={120}><div><span>02</span><h3>Built with intent</h3><p>Starting with the user&apos;s needs and choosing the simplest useful approach.</p></div></Reveal>
              <Reveal delay={190}><div><span>03</span><h3>Always learning</h3><p>Each project is a chance to refine how I design and build.</p></div></Reveal>
            </div>
          </div>
        </section>

        <section className="skills section-wrap section-space" id="skills" aria-labelledby="skills-title">
          <Reveal><div className="section-heading section-heading--wide"><span className="section-index">02 / TOOLKIT</span><h2 id="skills-title">Tools for<br /><em>the work.</em></h2><p className="section-intro">A growing toolkit for shaping interfaces, building systems, and working through ideas.</p></div></Reveal>
          <div className="skills-list">
            {skillGroups.map((group, index) => <Reveal key={group.number} delay={index * 55} direction="right"><NeonCard className="skill-row" accent={index % 3 === 0 ? "blue" : index % 3 === 1 ? "purple" : "green"} phase={index}><div className="skill-row__inner"><span className="skill-number">{group.number}</span><h3>{group.title}</h3><div className="skill-items">{group.items.map((item) => <span key={item}>{item}</span>)}</div></div></NeonCard></Reveal>)}
          </div>
        </section>

        <section className="projects section-wrap section-space" id="projects" aria-labelledby="projects-title">
          <Reveal><div className="project-heading"><div className="section-heading"><span className="section-index">03 / SELECTED WORK</span><h2 id="projects-title">Made to<br /><em>make sense.</em></h2></div><p className="section-intro">A selection of web projects, information systems, and small utilities. Project details can be expanded as more information becomes available.</p></div></Reveal>
          <ProjectList />
        </section>

        <section className="experience section-wrap section-space" id="experience" aria-labelledby="experience-title">
          <Reveal><div className="section-heading"><span className="section-index">04 / EXPERIENCE</span><h2 id="experience-title">The work<br /><em>so far.</em></h2></div></Reveal>
          <div className="timeline-empty"><span className="timeline-marker" /><p>Pengalaman proyek, organisasi, kolaborasi, kompetisi, dan sertifikasi akan ditambahkan di sini.</p><span className="placeholder-label">[Tambahkan riwayat yang terverifikasi]</span></div>
        </section>

        <section className="contact section-wrap section-space" id="contact" aria-labelledby="contact-title">
          <Reveal><div className="contact-heading"><span className="section-index">05 / CONTACT</span><h2 id="contact-title">Have an idea?<br /><em>Let&apos;s build something together.</em></h2><p>Have a project in mind, an interesting collaboration, or just want to connect? Feel free to reach out.</p></div></Reveal>
          <div className="contact-layout">
            <Reveal direction="right"><div className="contact-aside"><span className="contact-aside-label">START A CONVERSATION</span><p>Tell me what you&apos;re working on. I&apos;ll be glad to hear about it.</p><div className="contact-detail"><span>Email</span><span>[Tambahkan alamat email]</span></div><div className="contact-detail"><span>GitHub</span><span>Belum ditautkan</span></div><div className="contact-detail"><span>LinkedIn</span><span>Belum ditautkan</span></div></div></Reveal>
            <Reveal><ContactForm /></Reveal>
          </div>
        </section>
      </main>
      <footer className="site-footer section-wrap">
        <div className="footer-top"><a className="brand" href="#home">BREHNATA<span>.DEV</span></a><p>Building useful things for the web.</p><a className="back-top" href="#home">Back to top <MoveUpRight size={15} aria-hidden="true" /></a></div>
        <div className="footer-bottom"><span>Copyright {year} Brehnata. Crafted with care.</span><div><a href="#about">About</a><a href="#projects">Projects</a><a href="#contact">Contact</a></div><span>INDONESIA / WORLDWIDE</span></div>
      </footer>
    </>
  );
}

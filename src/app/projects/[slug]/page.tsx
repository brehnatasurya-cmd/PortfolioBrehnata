import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import { notFound } from "next/navigation";
import { projects } from "@/data/projects";
import { NeonCard } from "@/components/neon-card";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project ? { title: `${project.title} | Brehnata.dev`, description: project.summary } : { title: "Project not found | Brehnata.dev" };
}

export default async function ProjectDetail({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  return (
    <main className="detail-page">
      <header className="detail-nav section-wrap"><Link className="brand" href="/">BREHNATA<span>.DEV</span></Link><Link className="back-link" href="/#projects"><ArrowLeft size={16} aria-hidden="true" /> Semua proyek</Link></header>
      <article className="detail-content section-wrap">
        <div className="detail-eyebrow"><span>PROJECT / {project.category.toUpperCase()}</span><span>CASE STUDY</span></div>
        <h1>{project.title}<span className="period">.</span></h1>
        <p className="detail-summary">{project.summary}</p>
        <NeonCard accent={project.accent} className="detail-preview">{project.previewImage ? <Image className="detail-preview__image" src={project.previewImage} alt={`Tampilan ${project.title}`} fill sizes="(max-width: 760px) 100vw, 1100px" /> : project.demoUrl ? <iframe className="detail-preview__frame" src={project.demoUrl} title={`Preview live ${project.title}`} loading="lazy" sandbox="allow-scripts allow-forms allow-popups" /> : <div><span>PROJECT PREVIEW</span><strong>Preview belum tersedia</strong><small>Tambahkan screenshot atau URL demo di src/data/projects.ts.</small></div>}</NeonCard>
        <div className="detail-stack"><span>TECHNOLOGY STACK</span><div className="tag-row">{project.stack.map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}</div></div>
        <div className="detail-sections">
          <DetailSection number="01" title="Project overview"><p>{project.solution}</p><p><strong>Peran:</strong> {project.role}</p></DetailSection>
          <DetailSection number="02" title="Problem & solution"><p><strong>Problem:</strong> {project.problem}</p><p><strong>Solution:</strong> {project.solution}</p></DetailSection>
          <DetailSection number="03" title="Key features"><ul>{project.features.map((feature) => <li key={feature}>{feature}</li>)}</ul></DetailSection>
          <DetailSection number="04" title="Technical implementation"><p>{project.implementation}</p></DetailSection>
          <DetailSection number="05" title="Challenges & learnings"><p>{project.learning}</p></DetailSection>
          <DetailSection number="06" title="Screenshots"><p>{project.previewImage ? "Screenshot proyek ditampilkan di atas." : project.demoUrl ? "Preview live ditampilkan di atas. Tambahkan screenshot lokal di previewImage jika ingin menggunakan gambar statis." : "Tambahkan gambar preview ke public/images/projects, lalu isi previewImage di src/data/projects.ts."}</p></DetailSection>
        </div>
        <div className="detail-actions">
          <div className="detail-project-links">
            {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer">Buka demo <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
            {project.repositoryUrl ? <a href={project.repositoryUrl} target="_blank" rel="noreferrer">Lihat source <Github size={15} aria-hidden="true" /></a> : null}
            {!project.demoUrl && !project.repositoryUrl ? <span>URL demo dan repo belum diisi di src/data/projects.ts.</span> : null}
          </div>
          <Link href="/#contact">Hubungi saya <ArrowUpRight size={16} aria-hidden="true" /></Link>
        </div>
        <div className="detail-next"><span>EXPLORE MORE</span><Link href="/#projects">Kembali ke semua proyek <ArrowLeft size={16} aria-hidden="true" /></Link></div>
      </article>
      <footer className="detail-footer section-wrap"><span>© {new Date().getFullYear()} Brehnata</span><Link href="/">BREHNATA.DEV</Link></footer>
    </main>
  );
}

function DetailSection({ number, title, children }: { number: string; title: string; children: React.ReactNode }) {
  return <section className="detail-section"><span>{number}</span><div><h2>{title}</h2>{children}</div></section>;
}

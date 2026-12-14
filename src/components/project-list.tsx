"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { useMemo, useState } from "react";
import { filters, projects, type ProjectCategory } from "@/data/projects";
import { NeonCard } from "@/components/neon-card";
import { Reveal } from "@/components/reveal";

function ProjectPreview({ title, index, image, demoUrl }: { title: string; index: number; image?: string; demoUrl?: string }) {
  return (
    <div className={`project-preview project-preview--${index % 3}`}>
      {image ? <Image className="project-preview__image" src={image} alt={`Tampilan ${title}`} fill sizes="(max-width: 760px) 100vw, 50vw" /> : demoUrl ? <iframe className="project-preview__frame" src={demoUrl} title={`Preview ${title}`} loading="lazy" sandbox="allow-scripts allow-forms allow-popups" tabIndex={-1} aria-hidden="true" /> : null}
      <div className="preview-caption"><span>LIVE PROJECT</span><span>0{index + 1} / {String(projects.length).padStart(2, "0")}</span></div>
      {!image && !demoUrl ? <div className="preview-placeholder"><span>Preview belum tersedia</span><strong>{title}</strong></div> : null}
      <div className="preview-rule" />
    </div>
  );
}

export function ProjectList() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = useMemo(() => filter === "All" ? projects : projects.filter((project) => project.category === filter as ProjectCategory), [filter]);

  return (
    <>
      <div className="filter-row" role="group" aria-label="Filter proyek berdasarkan kategori">
        {filters.map((item) => <button key={item} type="button" className={`filter-button ${filter === item ? "is-active" : ""}`} aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}<span>{item === "All" ? projects.length : projects.filter((project) => project.category === item).length}</span></button>)}
      </div>
      <div className="project-grid" aria-live="polite">
        {visible.map((project) => {
          const index = projects.findIndex((item) => item.slug === project.slug);
          return (
            <Reveal key={project.slug} delay={index * 65}>
              <NeonCard accent={project.accent} phase={index} className="project-card">
                <ProjectPreview title={project.title} index={index} image={project.previewImage} demoUrl={project.demoUrl} />
                <div className="project-card__body">
                  <div className="project-meta"><span>{project.category}</span><span>0{index + 1}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-row">{project.stack.map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}</div>
                  <div className="project-actions">
                    <Link href={`/projects/${project.slug}`}>Lihat studi proyek <ArrowUpRight size={16} aria-hidden="true" /></Link>
                    {project.demoUrl ? <a href={project.demoUrl} target="_blank" rel="noreferrer">Demo <ArrowUpRight size={15} aria-hidden="true" /></a> : null}
                    {project.repositoryUrl ? <a href={project.repositoryUrl} target="_blank" rel="noreferrer">Source <Github size={15} aria-hidden="true" /></a> : null}
                    {!project.demoUrl && !project.repositoryUrl ? <span className="unavailable-link">Tautan demo / repo belum ditambahkan</span> : null}
                  </div>
                </div>
              </NeonCard>
            </Reveal>
          );
        })}
      </div>
    </>
  );
}

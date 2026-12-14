"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useMemo, useState } from "react";
import { filters, projects, type ProjectCategory } from "@/data/projects";
import { NeonCard } from "@/components/neon-card";
import { Reveal } from "@/components/reveal";

function ProjectPreview({ title, index }: { title: string; index: number }) {
  return (
    <div className={`project-preview project-preview--${index % 3}`} aria-label={`Preview proyek ${title} belum ditambahkan`}>
      <div className="preview-caption"><span>PROJECT PREVIEW</span><span>0{index + 1} / 06</span></div>
      <div className="preview-placeholder"><span>Screenshot belum ditambahkan</span><strong>{title}</strong></div>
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
                <ProjectPreview title={project.title} index={index} />
                <div className="project-card__body">
                  <div className="project-meta"><span>{project.category}</span><span>0{index + 1}</span></div>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="tag-row">{project.stack.map((tech) => <span className="tech-tag" key={tech}>{tech}</span>)}</div>
                  <div className="project-actions">
                    <Link href={`/projects/${project.slug}`}>Lihat studi proyek <ArrowUpRight size={16} aria-hidden="true" /></Link>
                    <span className="unavailable-link">Demo / repositori belum tersedia</span>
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

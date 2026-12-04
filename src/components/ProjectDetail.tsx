import React, { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolio';
import { usePortfolioAnimations } from '../hooks/usePortfolioAnimations';
import { GitHubIcon } from './Icons';
import { Footer, Magnetic, Modal, SplitLines } from './Sections';

export function ProjectDetail({
  project,
  navigate,
}: {
  project: ProjectItem;
  navigate: (to: string) => void;
}) {
  const { projects, copy } = PORTFOLIO_DATA;
  const scopeRef = useRef<HTMLDivElement>(null);
  const [zoomedSrc, setZoomedSrc] = useState<string | null>(null);

  usePortfolioAnimations(scopeRef);

  const currentIdx = projects.findIndex((item) => item.id === project.id);
  const nextProject = projects[(currentIdx + 1) % projects.length];

  return (
    <div ref={scopeRef} className="project-detail">
      <main>
        <section className="detail-heading container">
          <a
            href="/#projects"
            className="text-button animated-link"
            onClick={(e) => {
              e.preventDefault();
              navigate('/#projects');
            }}
            data-reveal
          >
            <ArrowLeft size={16} />
            {copy.projectBack}
          </a>

          <div className="detail-title-row">
            <div>
              <span className="eyebrow" data-reveal>
                {project.category} / {project.year}
              </span>
              <h1>
                <SplitLines text={project.title} />
              </h1>
            </div>
            <span className="detail-number" data-reveal>
              0{currentIdx + 1}
            </span>
          </div>

          <p data-reveal>{project.summary}</p>

          <div className="detail-facts" data-reveal>
            <div>
              <span>{copy.projectDiscipline}</span>
              <p>{project.category}</p>
            </div>
            <div>
              <span>{copy.projectToolkit}</span>
              <p>{project.tools.join(' / ')}</p>
            </div>
            <div>
              <span>{copy.projectFiles}</span>
              <p>{project.files.join(' · ')}</p>
            </div>

            <Magnetic>
              <a
                className="button primary"
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <GitHubIcon size={16} />
                {copy.projectVisit}
                <ArrowUpRight size={16} />
              </a>
            </Magnetic>
          </div>
        </section>

        <div className="detail-cover" data-image-reveal>
          <img
            src={project.image}
            alt={`Presentation preview for ${project.title}`}
            width={1100}
            height={760}
            fetchPriority="high"
          />
          <button
            type="button"
            className="detail-zoom icon-button"
            aria-label="Enlarge project preview"
            onClick={() => setZoomedSrc(project.image)}
          >
            <Maximize2 size={20} />
          </button>
        </div>

        <section className="detail-story container">
          <div data-reveal>
            <span className="eyebrow">{copy.projectIdea}</span>
            <h2>
              <SplitLines text={copy.projectIdeaTitle} />
            </h2>
          </div>

          <div>
            <p data-reveal>{project.description}</p>
            {project.approach && (
              <>
                <h3 data-reveal>{copy.projectApproach}</h3>
                <p data-reveal>{project.approach}</p>
              </>
            )}
          </div>
        </section>

        {nextProject && nextProject.id !== project.id && (
          <section className="next-project container" data-reveal>
            <span className="eyebrow">
              {copy.projectUpNext} / 0{((currentIdx + 1) % projects.length) + 1}
            </span>
            <a
              href={`/projects/${nextProject.slug}`}
              onClick={(e) => {
                e.preventDefault();
                navigate(`/projects/${nextProject.slug}`);
              }}
            >
              <h2>{nextProject.title}</h2>
              <ArrowRight size={55} strokeWidth={1} />
            </a>
          </section>
        )}
      </main>

      <Footer navigate={navigate} />

      {zoomedSrc && (
        <Modal
          title={`${project.title} preview`}
          onClose={() => setZoomedSrc(null)}
          className="image-modal"
        >
          <img src={zoomedSrc} alt={`${project.title} full view`} />
        </Modal>
      )}
    </div>
  );
}

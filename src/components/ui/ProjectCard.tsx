import { ExternalLink, Folder } from 'lucide-react';
import type { Project } from '../../data/projects';
import { Tag } from './Tag';
import { BrandIcon } from './BrandIcon';

/** 单个项目卡片 */
export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-bg-tertiary bg-bg-secondary shadow-card transition-all duration-300 hover:-translate-y-2 hover:border-accent/40 hover:shadow-card-hover">
      {/* 封面 */}
      <div className="relative aspect-[16/9] overflow-hidden bg-gradient-to-br from-bg-tertiary via-bg-secondary to-bg-primary">
        {/* 若 image 存在则显示，否则显示渐变 + 大字母占位 */}
        <img
          src={project.image}
          alt={`${project.title} 封面`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          onError={(e) => {
            e.currentTarget.style.display = 'none';
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <Folder size={56} className="text-accent/30 transition-all duration-500 group-hover:scale-110 group-hover:text-accent/50" />
        </div>
        {/* hover 遮罩 */}
        <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/80 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
        {/* 年份徽章 */}
        {project.year && (
          <span className="absolute right-3 top-3 rounded-sm bg-bg-primary/70 px-2 py-1 font-mono text-[11px] text-text-secondary backdrop-blur-sm">
            {project.year}
          </span>
        )}
      </div>

      {/* 内容 */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-lg font-semibold text-text-primary transition-colors duration-200 group-hover:text-accent">
            {project.title}
          </h3>
          <span className="flex shrink-0 items-center gap-1">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} GitHub 仓库`}
                className="rounded-md p-1.5 opacity-70 transition-opacity hover:opacity-100"
              >
                <BrandIcon brand="github" size={18} />
              </a>
            )}
            {project.demoUrl && (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                aria-label={`${project.title} 在线演示`}
                className="rounded-md p-1.5 text-text-muted transition-colors hover:text-accent"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </span>
        </div>

        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-text-secondary">
          {project.description}
        </p>

        {/* 技术标签 */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techs.map((t) => (
            <Tag key={t} variant="chip">
              {t}
            </Tag>
          ))}
        </div>
      </div>

      {/* 底部橙色指示线 */}
      <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-accent to-accent-light transition-transform duration-300 group-hover:scale-x-100" />
    </article>
  );
}

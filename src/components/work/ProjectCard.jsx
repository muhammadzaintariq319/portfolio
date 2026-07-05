import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';






export function ProjectCard({ project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="block group layered-card h-full flex flex-col">
      
      <div
        className="w-full overflow-hidden mb-6 bg-[var(--color-bg)] relative border border-[var(--color-border)] rounded-t-lg">
        
        <div
          className="absolute inset-0 opacity-0 mix-blend-overlay group-hover:opacity-60 transition-opacity duration-500 z-10 rounded-t-lg"
          style={{ background: `linear-gradient(135deg, ${project.heroColor} 0%, transparent 100%)` }} />
        
        {project.image ?
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-64 md:h-72 object-cover object-top rounded-t-lg transition-all duration-500 scale-100 group-hover:scale-105" /> :


        <div className="w-full h-64 md:h-72 bg-[var(--color-border-subtle)] rounded-t-lg" />
        }
      </div>

      <div className="flex flex-wrap items-center gap-2 mb-4">
        {project.categories.map((category) =>
        <span
          key={category}
          className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)]">
          
            {category}
          </span>
        )}
      </div>

      <h3 className="font-display text-2xl text-[var(--color-text-primary)] mb-3 group-hover:text-[var(--color-accent)] transition-colors leading-[1.1]">
        {project.title}
      </h3>
      
      <p className="text-[var(--color-text-secondary)] line-clamp-2 mb-8 text-sm">
        {project.problemStatement}
      </p>

      <div className="mt-auto pt-4 border-t border-[var(--color-border-subtle)] flex items-center justify-between">
        <span className="text-sm font-bold uppercase tracking-wider text-[var(--color-text-primary)] group-hover:text-[var(--color-accent)] transition-colors">
          View Case Study
        </span>
        <div className="w-8 h-8 rounded-full border-2 border-[var(--color-text-primary)] flex items-center justify-center group-hover:bg-[var(--color-text-primary)] group-hover:text-[var(--color-surface)] transition-all">
          <ArrowUpRight size={14} strokeWidth={3} />
        </div>
      </div>
    </Link>);

}
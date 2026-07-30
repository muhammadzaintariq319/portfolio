import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, User, Wrench, CheckCircle, Database, Monitor, Server } from 'lucide-react';
import { projects } from '@/content/projects';
import styles from './WorkDetail.module.css';
import { SectionReveal } from '@/components/shared/SectionReveal';
import { Badge } from '@/components/shared/Badge';

export default function WorkDetail() {
  const { slug } = useParams();
  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projects[projectIndex];

  if (!project) {
    return (
      <main className="w-full flex justify-center pt-28 pb-[var(--spacing-section)]">
        <div className="container-narrow px-6 md:px-10 flex flex-col text-center">
          <h1 className="font-display text-2xl font-bold text-[var(--color-text-primary)]">
            Project not found
          </h1>
          <Link
            to="/work"
            className="mt-4 inline-flex items-center gap-2 text-[var(--color-accent)] hover:text-[var(--color-accent-hover)]">
            <ArrowLeft size={16} />
            Back to Work
          </Link>
        </div>
      </main>
    );
  }

  let nextIdx = (projectIndex + 1) % projects.length;
  while (projects[nextIdx].slug === slug && nextIdx !== projectIndex) {
    nextIdx = (nextIdx + 1) % projects.length;
  }
  const nextProject = projects[nextIdx];

  let prevIdx = (projectIndex - 1 + projects.length) % projects.length;
  while (projects[prevIdx].slug === slug && prevIdx !== projectIndex) {
    prevIdx = (prevIdx - 1 + projects.length) % projects.length;
  }
  const prevProject = projects[prevIdx];

  return (
    <main className={styles.mainWrapper}>
      <div className="container-narrow px-6 md:px-10 flex flex-col">
        {/* Back Link */}
        <SectionReveal>
          <Link
            to="/work"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-[var(--color-text-tertiary)] hover:text-[var(--color-accent)] transition-colors mb-12"
            style={{ transitionDuration: 'var(--duration-fast)' }}>
            <ArrowLeft size={14} />
            All Projects
          </Link>
        </SectionReveal>

        {/* Header */}
        <SectionReveal delay={0.05}>
          <div className="flex flex-wrap gap-2 mb-3">
            {project.categories.map((cat) => (
              <Badge key={cat} variant="accent" className="uppercase tracking-wider font-bold text-xs">
                {cat}
              </Badge>
            ))}
          </div>
        </SectionReveal>

        <SectionReveal delay={0.1}>
          <h1 className={styles.heroTitle}>
            {project.title}
          </h1>
          <p className="text-xl md:text-2xl text-[var(--color-text-secondary)] font-medium mb-6">
            {project.subtitle}
          </p>
        </SectionReveal>

        {/* Outcome */}
        <SectionReveal delay={0.15}>
          <div className={styles.outcomeSection}>
            <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-accent)] mb-4">
              Outcome
            </div>
            <p className={styles.outcomeText}>
              {project.outcome}
            </p>
            {project.outcomeMetric && (
              <div className={styles.outcomeBadge}>
                <Badge variant="accent-solid" className="text-sm font-bold">
                  {project.outcomeMetric}
                </Badge>
              </div>
            )}
          </div>
        </SectionReveal>

        {/* Meta */}
        <SectionReveal delay={0.2}>
          <div className="my-12 py-8 border-y border-[var(--color-border-subtle)] grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider text-gray-500 uppercase mb-2">
                <Calendar size={14} /> Timeline
              </div>
              <div className="text-base font-medium text-[var(--color-text-primary)]">{project.date}</div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider text-gray-500 uppercase mb-2">
                <User size={14} /> Role
              </div>
              <div className="text-base font-medium text-[var(--color-text-primary)]">{project.role}</div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 text-xs md:text-sm font-semibold tracking-wider text-gray-500 uppercase mb-2">
                <Wrench size={14} /> Tools
              </div>
              <div className="text-base font-medium text-[var(--color-text-primary)] leading-relaxed">
                {project.tools.slice(0, 4).join(', ')}
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* Hero Visual Placeholder */}
        <SectionReveal delay={0.25}>
          <div className="mt-10 w-full rounded-2xl overflow-hidden shadow-sm border border-slate-200/60 bg-slate-50 aspect-[16/9] relative flex items-center justify-center">
            {project.image ? (
              <img src={project.image} alt={project.title} className="w-full h-full object-cover object-top" />
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-50 text-slate-400">
                <div className="w-16 h-16 rounded-2xl bg-slate-200 mb-4" />
                <span className="text-sm font-medium">Hero Image Placeholder</span>
              </div>
            )}
          </div>
        </SectionReveal>

        {/* Content Wrapper */}
        <div className="space-y-10 mt-16 md:mt-24">
          
          {/* Problem */}
          <SectionReveal delay={0.1}>
            <div className={styles.cardSection}>
              <h2 className={styles.sectionHeading}>
                The Problem
              </h2>
              <p className={`${styles.bodyText} mt-4`}>
                {project.problemStatement}
              </p>
            </div>
          </SectionReveal>

          {/* Process */}
          <SectionReveal delay={0.1}>
            <div className={styles.cardSection}>
              <h2 className={styles.sectionHeading}>
                Process
              </h2>
              <div className="space-y-6 mt-6">
                {project.process.map((step, i) => {
                  const getProcessIcon = (stepText, index) => {
                    const text = stepText.toLowerCase();
                    if (text.includes('database') || text.includes('mysql')) {
                      return <Database size={18} strokeWidth={1.5} className="shrink-0" />;
                    }
                    if (text.includes('frontend') || text.includes('react') || text.includes('interface')) {
                      return <Monitor size={18} strokeWidth={1.5} className="shrink-0" />;
                    }
                    if (text.includes('backend') || text.includes('php') || text.includes('api')) {
                      return <Server size={18} strokeWidth={1.5} className="shrink-0" />;
                    }
                    return <span className="font-bold">{index + 1}</span>;
                  };

                  return (
                    <div key={i} className="flex gap-5">
                      <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--color-accent-muted)] text-[var(--color-accent)] flex items-center justify-center text-sm">
                        {getProcessIcon(step, i)}
                      </div>
                      <p className={`${styles.bodyText} pt-0.5`}>
                        {step}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>
          </SectionReveal>

          {/* Key Decisions */}
          <SectionReveal delay={0.1}>
            <div className={styles.cardSection}>
              <h2 className={styles.sectionHeading}>
                Key Decisions
              </h2>
              <div className="flex flex-col mt-4">
                {project.keyDecisions.map((decision, i) => (
                  <div key={i} className="py-5 border-b border-[var(--color-border-subtle)] last:border-0">
                    <p className={styles.bodyText}>
                      {decision}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Quality Assurance */}
          {project.qa && (
            <SectionReveal delay={0.1}>
              <div className={styles.cardSection}>
                <h2 className={styles.sectionHeading}>
                  Quality Assurance
                </h2>
                <ul className={`${styles.bulletList} mt-6 space-y-4`}>
                  {project.qa.map((qaItem, i) => (
                    <li key={i} className={styles.bulletItem}>
                      <CheckCircle size={20} className="text-[var(--color-accent)] shrink-0 mt-1" />
                      <span className={`${styles.bodyText}`}>
                        {qaItem}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </SectionReveal>
          )}

          {/* Tools */}
          <SectionReveal delay={0.1}>
            <div className={styles.cardSection}>
              <h2 className={styles.sectionHeading}>
                Tools & Technologies
              </h2>
              <div className="flex flex-wrap gap-2 items-center mt-6">
                {project.tools.map((tool) => (
                  <span key={tool} className="bg-slate-100 px-3 py-1 rounded-full text-sm font-medium text-slate-700">
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* Learnings */}
          <SectionReveal delay={0.1}>
            <div className={styles.cardSection}>
              <h2 className={styles.sectionHeading}>
                What I Learned
              </h2>
              <ul className={`${styles.bulletList} mt-6 space-y-4`}>
                {project.learnings.map((learning, i) => (
                  <li key={i} className={styles.bulletItem}>
                    <CheckCircle size={20} className="text-[var(--color-accent)] shrink-0 mt-1" />
                    <span className={`${styles.bodyText}`}>
                      {learning}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </SectionReveal>

        </div> {/* End Content Wrapper */}

        {/* CTA Button */}
        <SectionReveal delay={0.1}>
          <div className="flex justify-center gap-4 mt-16 mb-16 flex-wrap">
            {!project.hideViewProject && (
              <a href={project.liveUrl || '#'} target="_blank" rel="noopener noreferrer" className={`${styles['btn-primary']} gap-2 group`}>
                View Project <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </a>
            )}
            {project.figmaUrl && (
              <a href={project.figmaUrl} target="_blank" rel="noopener noreferrer" className={`${styles['btn-figma']} gap-2 group`}>
                View Figma <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </a>
            )}
          </div>
        </SectionReveal>

        {/* Navigation */}
        <SectionReveal delay={0.1}>
          <div className={styles.paginationWrapper}>
            {prevProject && prevProject.slug !== slug && (
              <Link
                to={`/work/${prevProject.slug}`}
                className="group flex flex-col items-start gap-2 hover:opacity-80 transition-opacity w-[45%] overflow-hidden">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent)] transition-colors">
                  <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform shrink-0" />
                  Previous
                </div>
                <div className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] truncate w-full text-left">
                  {prevProject.title}
                </div>
              </Link>
            )}
            
            {nextProject && nextProject.slug !== slug && (
              <Link
                to={`/work/${nextProject.slug}`}
                className="group flex flex-col items-end gap-2 text-right hover:opacity-80 transition-opacity w-[45%] overflow-hidden ml-auto">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent)] transition-colors">
                  Next
                  <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
                </div>
                <div className="text-xl md:text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] truncate w-full text-right">
                  {nextProject.title}
                </div>
              </Link>
            )}
          </div>
        </SectionReveal>
      </div>
    </main>
  );
}
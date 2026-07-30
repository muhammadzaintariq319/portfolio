import { useState } from 'react';
import styles from './Work.module.css';
import { motion } from 'framer-motion';
import { projects } from '@/content/projects';
import { ProjectCard } from '@/components/work/ProjectCard';
import { SectionReveal, StaggerContainer, staggerItem } from '@/components/shared/SectionReveal';
import { cn } from '@/lib/utils';

const filters = [
  { label: 'All', value: 'All' },
  { label: 'QA', value: 'QA' },
  { label: 'UI/UX', value: 'UI/UX' },
  { label: 'Dev', value: 'Dev' },
  { label: 'PM', value: 'PM' }];


export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects =
    activeFilter === 'All' ?
      projects :
      projects.filter((p) => p.categories.includes(activeFilter));

  return (
    <main className={styles.mainWrapper}>
      <div className="container-main">
        {/* Header */}
        <SectionReveal>
          <h1
            className="font-display text-3xl md:text-5xl lg:text-6xl text-[var(--color-text-primary)] mb-6 leading-none sm:max-w-[80%] md:max-w-[50%]">
            SELECTED
            <br />
            <span className="font-accent text-[var(--color-accent)]">Work</span>
          </h1>
          <p
            className="text-[var(--color-text-secondary)] max-w-2xl"
            style={{ fontSize: 'var(--text-body-lg)' }}>

            A collection of projects spanning QA strategy, UI/UX design, and full-stack development.
          </p>
        </SectionReveal>

        {/* Filters */}
        <SectionReveal delay={0.1}>
          <div className="flex flex-wrap gap-3" style={{ marginTop: '0.75rem', marginBottom: '1rem' }} role="tablist" aria-label="Filter projects by category">
            {filters.map((filter) =>
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={cn(
                  'relative text-xs font-bold uppercase tracking-wider rounded-full transition-all duration-300 border-2',
                  activeFilter === filter.value ?
                    'border-transparent text-[var(--color-surface)]' :
                    'border-[var(--color-border)] text-[var(--color-text-secondary)] hover:border-[var(--color-text-primary)] hover:text-[var(--color-text-primary)] bg-transparent'
                )}
                style={{ padding: '0.4rem 1rem' }}
                role="tab"
                aria-selected={activeFilter === filter.value}>

                <span className="relative z-10">{filter.label}</span>
                {activeFilter === filter.value &&
                  <motion.div
                    layoutId="filter-indicator"
                    className="absolute inset-0 rounded-full bg-[var(--color-text-primary)] shadow-md"
                    style={{ zIndex: 0 }}
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }} />

                }
              </button>
            )}
          </div>
        </SectionReveal>

        {/* Project Grid */}
        <div>
          <StaggerContainer
            className={styles.projectsGrid}
            key={activeFilter}>

            {filteredProjects.map((project) =>
              <motion.div key={project.slug} variants={staggerItem}>
                <ProjectCard project={project} />
              </motion.div>
            )}
          </StaggerContainer>

          {filteredProjects.length === 0 &&
            <div className="py-20 text-center text-[var(--color-text-tertiary)]">
              No projects in this category yet.
            </div>
          }
        </div>
      </div>
    </main >);

}
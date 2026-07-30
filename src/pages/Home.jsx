import { Link } from 'react-router-dom';
import styles from './Home.module.css';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { MetricCounter } from '@/components/shared/MetricCounter';
import { SectionReveal, StaggerContainer, staggerItem } from '@/components/shared/SectionReveal';
import { ProjectCard } from '@/components/work/ProjectCard';
import { Badge } from '@/components/shared/Badge';
import { StatusBadge } from '@/components/shared/StatusBadge';

export default function Home() {
  const featuredProjects = projects.slice(0, 3);

  return (
    <main className={styles.mainWrapper}>
      {/* ─── Hero Section ────────────────────────────────────────── */}
      <section className={styles.heroSection} style={{ paddingBottom: 'var(--spacing-element)' }} aria-label="Hero">
        <div className="container-main relative z-10 flex flex-col gap-8 md:gap-12 2xl:gap-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

            {/* Left Column — Text */}
            <div className="lg:col-span-7 z-20">
              <SectionReveal>
                <StatusBadge pulse={true} className="mb-8">
                  Open to opportunities
                </StatusBadge>
              </SectionReveal>

              <SectionReveal delay={0.1}>
                <h1
                  className="font-display max-w-[85%] sm:max-w-[80%] md:max-w-[50%] text-2xl sm:text-3xl md:text-5xl italic text-[var(--color-text-primary)] -ml-1 md:-ml-2"
                  style={{ lineHeight: 0.9 }}>

                  I TEST WHAT
                  I <span className="font-accent text-[var(--color-accent)] pr-1">Design</span> AND DESIGN

                  WHAT I BUILD.
                </h1>
              </SectionReveal>

              <SectionReveal delay={0.2}>
                <p
                  className="mt-8 max-w-xl 2xl:max-w-3xl text-[var(--color-text-secondary)] leading-relaxed"
                  style={{ fontSize: 'var(--text-body-lg)' }}>

                  {profile.positioningStatement}
                </p>
              </SectionReveal>

              <SectionReveal delay={0.3}>
                <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4">
                  <Link
                    to="/work"
                    className="btn-pill group">

                    VIEW MY WORK <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
                  </Link>
                  <Link
                    to="/contact"
                    className="btn-pill-outline">

                    GET IN TOUCH
                  </Link>
                </div>
              </SectionReveal>
            </div>

            {/* Right Column — Duotone Portrait */}
            <div className="lg:col-span-5 relative">
              <SectionReveal delay={0.2} direction="left">
                <div className="relative w-full aspect-[4/5] max-w-sm xl:max-w-md mx-auto lg:ml-auto rounded-[100px] md:rounded-[200px] overflow-hidden duotone-container shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500 ease-out border-8 border-white/50">
                  {/* Decorative element if image is missing */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-teal-shadow)] to-[var(--color-accent)] opacity-80 mix-blend-overlay" />

                  <img
                    src="/images/headshot.png"
                    alt="Muhammad Zain Tariq"
                    className="relative z-10 w-full h-full object-cover scale-115 origin-center"
                    onError={(e) => {
                      // Fallback to a solid color if image is missing
                      e.currentTarget.style.display = 'none';
                    }} />
                </div>
              </SectionReveal>

              {/* Decorative floating accent */}
              <motion.div
                className="absolute -bottom-8 -left-8 md:-left-16 w-32 h-32 rounded-full border border-[var(--color-accent)] opacity-30"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }} />

            </div>
          </div>

          {/* Metrics - Layered Cards */}
          <SectionReveal delay={0.4}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 lg:gap-16">
              {profile.metrics.map((metric, i) =>
                <div
                  key={metric.label}
                  className="layered-card bg-[var(--color-surface)] relative p-6 md:p-8 lg:p-12 xl:p-16 flex flex-col justify-center shadow-xl border border-[var(--color-border-subtle)]"
                  style={{ transform: `rotate(${i === 0 ? '-2deg' : i === 1 ? '3deg' : '-2deg'})` }}>

                  <MetricCounter
                    value={metric.value}
                    label={metric.label}
                    description={metric.description} />

                </div>
              )}
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ─── Featured Work ───────────────────────────────────────── */}
      <section className={styles.featuredSection} style={{ paddingTop: 'var(--spacing-element)', paddingBottom: 'var(--spacing-element)' }} aria-label="Featured Work">
        <div className="container-main">
          <SectionReveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div className="max-w-2xl 2xl:max-w-4xl">
                <h2
                  className="font-display text-[var(--color-text-primary)]"
                  style={{ fontSize: 'var(--text-h2)' }}>

                  FEATURED <span className="font-accent text-[var(--color-accent)]">Work</span>
                </h2>
                <p className="mt-4 text-[var(--color-text-secondary)] text-lg">
                  Selected projects showcasing QA rigor, design craft, and development.
                </p>
              </div>
              <Link
                to="/work"
                className="btn-pill-outline group hidden md:inline-flex">

                View All <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>
          </SectionReveal>

          <StaggerContainer className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-6">
            {featuredProjects.map((project, i) =>
              <motion.div
                key={project.slug}
                variants={staggerItem}
                className="relative"
                style={{
                  marginTop: i === 1 ? '2rem' : i === 2 ? '4rem' : '0' // Staggered masonry feel
                }}>

                <ProjectCard project={project} />
              </motion.div>
            )}
          </StaggerContainer>

          <SectionReveal className="mt-12 md:hidden">
            <Link
              to="/work"
              className="btn-pill-outline group w-full">

              View All Projects <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
            </Link>
          </SectionReveal>
        </div>
      </section>

      {/* ─── Hybrid CTA ──────────────────────────────────────────── */}
      <section className={styles.ctaSection} style={{ paddingTop: 'var(--spacing-element)' }} aria-label="About">
        <div className="container-narrow text-center">
          <SectionReveal>
            <h2
              className="font-display text-[var(--color-text-primary)]"
              style={{ fontSize: 'var(--text-h2)', lineHeight: 1 }}>

              NOT JUST ANOTHER
              <br />
              <span className="font-accent text-[var(--color-accent)]">Portfolio.</span>
            </h2>
          </SectionReveal>
          <SectionReveal delay={0.1}>
            <p className="mt-8 text-[var(--color-text-secondary)] leading-relaxed max-w-xl 2xl:max-w-3xl mx-auto" style={{ fontSize: 'var(--text-body-lg)' }}>
              Most people are either QA engineers, UI/UX designers, or developers.
              I'm all three — and that's not a generalist claim, it's an integration advantage.
              When you test what you design, you catch usability issues before they ship.
              When you design what you build, you understand every constraint and every possibility.
            </p>
          </SectionReveal>
          <SectionReveal delay={0.2}>
            <div className="mt-20 flex justify-center">
              <Link
                to="/about"
                className="btn-pill group">

                Learn More About Me <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>
            </div>
          </SectionReveal>
        </div>
      </section>
    </main>);

}
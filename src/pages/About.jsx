import { Link } from 'react-router-dom';
import styles from './About.module.css';
import { ArrowRight, Briefcase, GraduationCap, Award } from 'lucide-react';
import { profile } from '@/content/profile';
import { education } from '@/content/education';
import { experience } from '@/content/experience';
import { certifications } from '@/content/certifications';
import { SectionReveal, StaggerContainer, staggerItem } from '@/components/shared/SectionReveal';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <main className={styles.mainWrapper}>
      <div className="container-narrow">
        <SectionReveal>
          <div className="max-w-3xl mb-8">
            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl text-[var(--color-text-primary)] mb-6 leading-none">
              ABOUT
              <br />
              <span className="font-accent text-[var(--color-accent)]">Me</span>
            </h1>
            <p className="text-[var(--color-text-secondary)] leading-relaxed text-lg md:text-xl font-medium">
              I bridge the gap between design intent, code execution, and software reliability.
            </p>
          </div>
        </SectionReveal>

        {/* ─── Hero ──────────────────────────────────────────────── */}
        <section className={styles.heroSection}>
          <div className="mt-2">
            {profile.bio && profile.bio.split('\n').map((paragraph, index) =>
              <p key={index} className="mb-6 text-lg leading-relaxed text-[var(--color-text-secondary)]">
                {paragraph}
              </p>
            )}
          </div>
        </section>

        {/* Unified Timeline Section */}
        <SectionReveal delay={0.1}>

          {/* MAIN CONTAINER: Yahan space-y-24 aur space-y-32 in teeno sections ko alag karega */}
          <div className="mt-4 md:mt-6 space-y-12 md:space-y-16">

            {/* EXPERIENCE SECTION */}
            <div className="relative">
              {/* EXPERIENCE HEADER */}
              <div className="relative mb-12 mt-4 flex items-center ml-6 md:ml-10">
                <div className="absolute top-1/2 -translate-y-1/2 bg-[var(--color-background)] py-2" style={{ left: '-13px' }}>
                  <Briefcase size={24} className="text-[var(--color-accent)]" />
                </div>
                <h2 className="font-display text-2xl md:text-4xl font-black uppercase tracking-tight text-[var(--color-text-primary)]" style={{ paddingLeft: '3.5rem' }}>
                  EXPERIENCE
                </h2>
              </div>
              {/* EXPERIENCE ITEMS */}
              <div className="relative border-l-2 border-[var(--color-border)] ml-6 md:ml-10 space-y-16 pb-2">
                {experience.map((exp, index) =>
                  <div key={`${exp.company}-${index}`} className="relative">
                    <div style={{ paddingLeft: '3.5rem' }}>
                      <div className="relative flex items-center mb-2">
                        <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[var(--color-accent)] rounded-full" style={{ left: 'calc(-3.5rem - 7px)' }} />
                        <span className="text-sm md:text-base text-[var(--color-accent)] font-semibold">{exp.period}</span>
                      </div>
                      <h3 className="mb-1 text-xl md:text-2xl font-bold text-[var(--color-text-primary)] uppercase tracking-tight">{exp.title}</h3>
                      <p className="mb-4 text-base md:text-lg text-[var(--color-text-secondary)] font-medium">{exp.company}</p>

                      {exp.description && <p className="mb-4 text-sm md:text-base leading-relaxed text-[var(--color-text-secondary)]">{exp.description}</p>}

                      <ul className="list-none space-y-2 text-sm md:text-base text-[var(--color-text-secondary)]">
                        {exp.highlights.map((h, i) => (
                          <li key={i} className="flex items-start gap-3 leading-relaxed">
                            <span className="shrink-0 mt-2.5 w-1.5 h-1.5 rounded-full bg-[var(--color-accent)]" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* EDUCATION SECTION */}
            <div className="relative">
              {/* EDUCATION HEADER */}
              <div className="relative mb-12 flex items-center ml-6 md:ml-10">
                <div className="absolute top-1/2 -translate-y-1/2 bg-[var(--color-background)] py-2" style={{ left: '-13px' }}>
                  <GraduationCap size={24} className="text-[var(--color-accent)]" />
                </div>
                <h2 className="font-display text-2xl md:text-4xl font-black uppercase tracking-tight text-[var(--color-text-primary)]" style={{ paddingLeft: '3.5rem' }}>
                  EDUCATION
                </h2>
              </div>

              {/* EDUCATION ITEMS */}
              <div className="relative border-l-2 border-[var(--color-border)] ml-6 md:ml-10 space-y-16 pb-2">
                {education.map((edu) =>
                  <div key={edu.institution} className="relative">
                    <div style={{ paddingLeft: '3.5rem' }}>
                      <div className="relative flex items-center mb-2">
                        <div className="absolute top-1/2 -translate-y-1/2 w-3 h-3 bg-[var(--color-accent)] rounded-full" style={{ left: 'calc(-3.5rem - 7px)' }} />
                        <span className="text-sm md:text-base text-[var(--color-accent)] font-semibold">{edu.period}</span>
                      </div>
                      <h3 className="mb-1 text-xl md:text-2xl font-bold text-[var(--color-text-primary)] uppercase tracking-tight">{edu.degree}</h3>
                      <p className="mb-3 text-base md:text-lg text-[var(--color-text-secondary)] font-medium">{edu.institution}</p>

                      <div className="inline-flex items-center justify-center gap-2.5 pl-4 pr-5 py-1.5 bg-white border border-gray-200 rounded-full">
                        <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${edu.status === 'Completed' ? 'bg-emerald-500' : 'bg-amber-500'}`}></div>
                        <span className="text-sm font-semibold text-gray-700 whitespace-nowrap">
                          {edu.status}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* CERTIFICATIONS SECTION */}
            <div className="relative">
              {/* CERTIFICATIONS HEADER */}
              <div className="relative flex items-center ml-6 md:ml-10">
                <div className="absolute top-1/2 -translate-y-1/2 bg-[var(--color-background)] py-2" style={{ left: '-13px' }}>
                  <Award size={24} className="text-[var(--color-accent)]" />
                </div>
                <h2 className="font-display text-2xl md:text-4xl font-black uppercase tracking-tight text-[var(--color-text-primary)]" style={{ paddingLeft: '3.5rem' }}>
                  CERTIFICATIONS
                </h2>
              </div>

              {/* CERTIFICATIONS GRID */}
              <div className="ml-6 md:ml-10 mt-8 mb-24 md:mb-32" style={{ paddingLeft: '3.5rem' }}>
                <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {certifications.map((cert) =>
                    <motion.div
                      key={cert.name}
                      variants={staggerItem}
                      className="flex items-center gap-4 rounded-lg bg-white border-2 border-gray-200 px-6 py-4 shadow-md hover:shadow-lg hover:border-[var(--color-accent)] transition-all duration-300">
                      <Award size={24} className="text-[var(--color-accent)] shrink-0" />
                      <span className="text-base md:text-lg text-gray-800 font-semibold">{cert.name}</span>
                    </motion.div>
                  )}
                </StaggerContainer>
              </div>
            </div>

          </div> {/* MAIN SPACER CONTAINER YAHAN CLOSE HOTA HAI */}
        </SectionReveal>

        {/* CTA */}
        <SectionReveal delay={0.1} className="mt-16 md:mt-24 w-full">
          <div className="flex flex-col items-center text-center mt-4 w-full">
            <p className="text-lg md:text-xl text-gray-700 font-medium px-4">
              Want to see how I put all of this into practice?
            </p>

            {/* Buttons Container */}
            <div className="mt-10 flex flex-col sm:flex-row flex-wrap gap-4 w-full sm:px-6 justify-center">

              {/* Button 1 */}
              <Link
                to="/work"
                className="w-full sm:w-auto bg-[var(--color-accent)] text-white hover:opacity-90 hover:shadow-[0_0_20px_var(--color-accent)] transition-all duration-300 ease-in-out flex items-center justify-center gap-2 font-bold rounded-full text-sm tracking-wide py-3.5 px-9 group"
              >
                VIEW MY WORK <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
              </Link>

              {/* Button 2 */}
              <Link
                to="/contact"
                className="w-full sm:w-auto bg-transparent text-black border-2 border-black hover:bg-black hover:text-white transition-colors flex items-center justify-center font-bold rounded-full text-sm tracking-wide py-3.5 px-9"
              >
                GET IN TOUCH
              </Link>

            </div>
          </div>
        </SectionReveal>
      </div>
    </main>
  );
}
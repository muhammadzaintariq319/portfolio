import { skillGroups } from '@/content/skillsData';
import styles from './Skills.module.css';
import { SectionReveal, StaggerContainer, staggerItem } from '@/components/shared/SectionReveal';
import { motion } from 'framer-motion';

export default function Skills() {
  return (
    <main className={styles.mainWrapper}>
      <div className="container-main">
        <SectionReveal>
          <div className="max-w-3xl mb-12">
            <h1
              className="font-display text-3xl md:text-5xl lg:text-6xl text-[var(--color-text-primary)] mb-6 leading-none sm:max-w-[80%] md:max-w-[50%]">

              MY EXPERTISE
              <br />
              <span className="font-accent text-[var(--color-accent)]">& Skills</span>
            </h1>
            <p
              className="text-[var(--color-text-secondary)] leading-relaxed"
              style={{ fontSize: 'var(--text-body-lg)' }}>

              A hybrid approach to product development. I bring the rigor of QA, the empathy of UI/UX, and the execution of development together.
            </p>
          </div>
        </SectionReveal>

        <StaggerContainer className={styles.skillsGrid}>
          {skillGroups.map((group, index) =>
            <motion.div key={group.domain} variants={staggerItem} className={styles.skillCard}>
              <div className="flex items-start mb-6 relative z-0">
                <span className="font-display text-[5rem] md:text-[7rem] text-[var(--color-border)] opacity-20 absolute -top-8 -left-4 -z-10 leading-none select-none">
                  0{index + 1}
                </span>
                <div>
                  <h2 className="font-display text-2xl text-[var(--color-text-primary)] mb-2 uppercase">
                    {group.domain}
                  </h2>
                  <p className="text-[var(--color-text-secondary)] mb-6 font-accent text-lg">
                    {group.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-y-4 gap-x-4">
                {group.skills.map((skill) =>
                  <div key={skill.name} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-[var(--color-accent)] rounded-full" />
                    <span className="text-sm font-bold tracking-wide uppercase text-[var(--color-text-primary)]">
                      {skill.name}
                    </span>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </StaggerContainer>
      </div>
    </main>);

}
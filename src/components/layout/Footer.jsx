import { Mail, Heart } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/shared/BrandIcons';
import { profile } from '@/content/profile';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--color-border)] mt-auto pt-12" role="contentinfo">
      <div className="container-main pb-12 md:pb-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="font-display text-lg font-semibold text-[var(--color-text-primary)]">
              ZT<span className="text-[var(--color-accent)]">.</span>
            </p>
            <p className="mt-1 text-sm text-[var(--color-text-tertiary)]">
              {profile.role}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="p-2.5 rounded-[var(--radius-md)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-muted)] transition-all"
              style={{ transitionDuration: 'var(--duration-fast)' }}
              aria-label="Send email">
              
              <Mail size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-[var(--radius-md)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-muted)] transition-all"
              style={{ transitionDuration: 'var(--duration-fast)' }}
              aria-label="LinkedIn profile">
              
              <LinkedinIcon size={18} />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-[var(--radius-md)] text-[var(--color-text-secondary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-accent-muted)] transition-all"
              style={{ transitionDuration: 'var(--duration-fast)' }}
              aria-label="GitHub profile">
              
              <GithubIcon size={18} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[var(--color-border-subtle)] text-center">
          <p className="text-sm text-[var(--color-text-tertiary)] flex items-center justify-center gap-1.5">
            © {currentYear} Muhammad Zain Tariq. Built with
            <Heart size={12} className="text-[var(--color-accent)]" />
            and attention to detail.
          </p>
        </div>
      </div>
    </footer>);

}
import { useState } from 'react';
import styles from './Contact.module.css';
import { Mail, MapPin, ArrowUpRight, ArrowRight } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '@/components/shared/BrandIcons';
import { profile } from '@/content/profile';
import { SectionReveal } from '@/components/shared/SectionReveal';
import { cn } from '@/lib/utils';

export default function Contact() {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formspreeEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT;

    if (formspreeEndpoint) {
      try {
        const response = await fetch(formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          body: JSON.stringify(formState)
        });

        if (response.ok) {
          setIsSubmitting(false);
          setIsSubmitted(true);
          setFormState({ name: '', email: '', subject: '', message: '' });
        } else {
          throw new Error('Form submission failed');
        }
      } catch (error) {
        console.error('Error submitting form:', error);
        fallbackToMailto();
      }
    } else {
      fallbackToMailto();
    }
  };

  const fallbackToMailto = () => {
    const mailtoLink = `mailto:${profile.email}?subject=${encodeURIComponent(formState.subject)}&body=${encodeURIComponent(
      `From: ${formState.name} (${formState.email})\n\n${formState.message}`
    )}`;
    window.open(mailtoLink, '_blank');

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormState({ name: '', email: '', subject: '', message: '' });
    }, 500);
  };

  const contactLinks = [
    {
      icon: <Mail size={18} />,
      label: 'Email',
      value: profile.email,
      href: `mailto:${profile.email}`
    },
    {
      icon: <LinkedinIcon size={18} />,
      label: 'LinkedIn',
      value: 'Muhammad Zain Tariq',
      href: profile.linkedin
    },
    {
      icon: <GithubIcon size={18} />,
      label: 'GitHub',
      value: 'muhammadzaintariq319',
      href: profile.github
    },
    {
      icon: <MapPin size={18} />,
      label: 'Location',
      value: profile.location,
      href: `https://maps.google.com/?q=${encodeURIComponent(profile.location)}`
    }];


  return (
    <main className={styles.mainWrapper}>
      <div className="container-main flex-1 flex flex-col justify-center">
        <div className={styles.contactGrid}>
          {/* Left Column — Text & Info */}
          <div className="w-full">
            <SectionReveal>
              <h1
                className="font-display text-3xl md:text-5xl lg:text-6xl text-[var(--color-text-primary)] mb-6 leading-none sm:max-w-[80%] md:max-w-[50%]">

                LET'S WORK
                <br />
                <span className="font-accent text-[var(--color-accent)]">Together</span>
              </h1>
            </SectionReveal>

            <SectionReveal delay={0.1}>
              <p
                className="text-[var(--color-text-secondary)] mb-20 max-w-md 2xl:max-w-2xl"
                style={{ fontSize: 'var(--text-body-lg)' }}>

                Have a project that needs QA rigor, thoughtful design, or both?
                I'm always interested in conversations about quality, design, and building software that works for real people.
              </p>
            </SectionReveal>

            <SectionReveal delay={0.2}>
              <div className="space-y-6">
                {contactLinks.map((link) =>
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-6 bg-white border border-[var(--color-border-subtle)] hover:border-[var(--color-accent)] transition-all group shadow-sm hover:shadow-md overflow-hidden">

                    <div className="flex items-center gap-4 min-w-0">
                      <div className="text-[var(--color-accent)] shrink-0">{link.icon}</div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold uppercase tracking-wider text-[var(--color-text-tertiary)] mb-1">
                          {link.label}
                        </div>
                        <div className="font-medium text-[var(--color-text-primary)] break-words">
                          {link.value}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      size={18}
                      className="text-[var(--color-text-tertiary)] group-hover:text-[var(--color-accent)] transition-colors" />

                  </a>
                )}
              </div>
            </SectionReveal>
          </div>

          {/* Right Column — Form */}
          <div className="w-full flex flex-col">
            <SectionReveal delay={0.3} className="flex flex-col h-full justify-center">
              <div className="layered-card flex flex-col px-6 py-6 2xl:px-12 2xl:py-8 justify-center">
                <div className="mb-8 2xl:mb-12">
                  <h2 className="font-display text-2xl 2xl:text-4xl mb-2 2xl:mb-4">SEND A MESSAGE</h2>
                  <p className="text-sm text-[var(--color-text-secondary)] font-accent">
                    I typically reply within 24 hours.
                  </p>
                </div>

                {isSubmitted ?
                  <div className="text-center py-12">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-accent-muted)] text-[var(--color-accent)] mb-4">
                      <Mail size={32} />
                    </div>
                    <h3 className="font-display text-2xl mb-2">Message Sent</h3>
                    <p className="text-[var(--color-text-secondary)] mb-8">
                      Thanks for reaching out! I'll get back to you soon.
                    </p>
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="btn-pill-outline w-full">

                      Send Another Message
                    </button>
                  </div> :

                  <form onSubmit={handleSubmit} className="flex flex-col gap-5 2xl:gap-8">
                    <div className="relative group">
                      <label htmlFor="name" className="block text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1 2xl:mb-2 group-focus-within:text-[var(--color-accent)] transition-colors">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="name"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full bg-transparent border-0 border-b-2 border-[var(--color-border)] py-2 2xl:py-3 px-0 text-[var(--color-text-primary)] placeholder:text-[#888] focus:border-[var(--color-accent)] focus:outline-none focus:ring-0 transition-all text-lg 2xl:text-2xl font-medium"
                        placeholder="Enter your Name" />

                    </div>
                    <div className="relative group">
                      <label htmlFor="email" className="block text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1 2xl:mb-2 group-focus-within:text-[var(--color-accent)] transition-colors">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full bg-transparent border-0 border-b-2 border-[var(--color-border)] py-2 2xl:py-3 px-0 text-[var(--color-text-primary)] placeholder:text-[#888] focus:border-[var(--color-accent)] focus:outline-none focus:ring-0 transition-all text-lg 2xl:text-2xl font-medium"
                        placeholder="Enter Your Email" />

                    </div>
                    <div className="relative group">
                      <label htmlFor="subject" className="block text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1 2xl:mb-2 group-focus-within:text-[var(--color-accent)] transition-colors">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        required
                        value={formState.subject}
                        onChange={(e) => setFormState({ ...formState, subject: e.target.value })}
                        className="w-full bg-transparent border-0 border-b-2 border-[var(--color-border)] py-2 2xl:py-3 px-0 text-[var(--color-text-primary)] placeholder:text-[#888] focus:border-[var(--color-accent)] focus:outline-none focus:ring-0 transition-all text-lg 2xl:text-2xl font-medium"
                        placeholder="What's this about?" />

                    </div>

                    <div className="relative group flex flex-col">
                      <label htmlFor="message" className="block text-xs 2xl:text-sm font-bold uppercase tracking-wider text-[var(--color-text-secondary)] mb-1 2xl:mb-2 group-focus-within:text-[var(--color-accent)] transition-colors">
                        Message
                      </label>
                      <textarea
                        id="message"
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full bg-transparent border-0 border-b-2 border-[var(--color-border)] py-2 2xl:py-3 px-0 text-[var(--color-text-primary)] placeholder:text-[#888] focus:border-[var(--color-accent)] focus:outline-none focus:ring-0 transition-all resize-none min-h-[5rem] 2xl:min-h-[8rem] text-lg 2xl:text-2xl font-medium"
                        placeholder="Tell me about your project..." />

                    </div>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={cn(
                        'btn-pill w-full py-4 2xl:py-6 2xl:text-lg mt-2 group',
                        isSubmitting && 'opacity-70 cursor-not-allowed'
                      )}>

                      {isSubmitting ? 'Sending...' : (
                        <>
                          Send Message <ArrowRight size={18} strokeWidth={1.5} className="group-hover:translate-x-1 transition-transform shrink-0" />
                        </>
                      )}
                    </button>
                  </form>
                }
              </div>
            </SectionReveal>
          </div>
        </div>
      </div>
    </main>);

}
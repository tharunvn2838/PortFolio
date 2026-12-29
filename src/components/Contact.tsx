import { motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Send } from 'lucide-react';
import { type FormEvent, useState } from 'react';
import { PROFILE } from '../data/portfolio';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const EMPTY_FORM: FormState = { name: '', email: '', subject: '', message: '' };

export function Contact() {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      setError('Please fill in your name, email address, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    const subjectLine = encodeURIComponent(
      form.subject.trim() || `Portfolio Inquiry from ${name}`,
    );
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subjectLine}&body=${body}`;
    setSubmitted(true);
    setForm(EMPTY_FORM);
    window.setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section
      id="contact"
      className="relative bg-[#0B0D12] px-5 pt-24 pb-20 sm:px-8 md:pt-32 md:pb-24 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between border-b border-[#F3F0E8]/15 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#C6A76A]">
              06
            </span>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#9FA3AD] uppercase">
              Contact &amp; Inquiries
            </span>
          </div>
          <span className="hidden font-mono text-xs tracking-[0.18em] text-[#C6A76A] uppercase sm:inline">
            Available for Opportunities
          </span>
        </div>

        {/* Monumental Display Headline */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <h2 className="font-display text-[clamp(3.2rem,8.5vw,7.6rem)] font-light leading-[0.9] tracking-[-0.02em] text-[#F3F0E8]">
            Let&apos;s <span className="italic text-[#E5D2A5]">Talk.</span>
          </h2>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="editorial-link font-display text-[clamp(1.3rem,2.6vw,2rem)] text-[#C6A76A] hover:text-[#E5D2A5]"
            >
              {PROFILE.email}
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              className="inline-flex cursor-pointer items-center gap-1.5 border border-[#F3F0E8]/20 px-3 py-1.5 font-mono text-[10.5px] tracking-[0.16em] text-[#C8C3B6] uppercase transition-colors hover:border-[#C6A76A] hover:text-[#E5D2A5]"
            >
              {copied ? (
                <>
                  <Check className="h-3 w-3 text-[#E5D2A5]" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3 w-3" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>
        </motion.div>

        <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Channels */}
          <div className="divide-y divide-[#F3F0E8]/14 border-y border-[#F3F0E8]/14 lg:col-span-5 lg:self-start">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-5 transition-colors hover:text-[#E5D2A5]"
            >
              <div>
                <span className="block font-mono text-[10.5px] tracking-[0.2em] text-[#9FA3AD] uppercase">
                  GitHub
                </span>
                <span className="mt-1 block text-[16px] font-medium text-[#F3F0E8] group-hover:text-[#E5D2A5]">
                  {PROFILE.githubHandle}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#C6A76A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between py-5 transition-colors hover:text-[#E5D2A5]"
            >
              <div>
                <span className="block font-mono text-[10.5px] tracking-[0.2em] text-[#9FA3AD] uppercase">
                  LinkedIn
                </span>
                <span className="mt-1 block text-[16px] font-medium text-[#F3F0E8] group-hover:text-[#E5D2A5]">
                  {PROFILE.linkedinHandle}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#C6A76A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE.phoneHref}
              className="group flex items-center justify-between py-5 transition-colors hover:text-[#E5D2A5]"
            >
              <div>
                <span className="block font-mono text-[10.5px] tracking-[0.2em] text-[#9FA3AD] uppercase">
                  Phone
                </span>
                <span className="mt-1 block text-[16px] font-medium text-[#F3F0E8] group-hover:text-[#E5D2A5]">
                  {PROFILE.phoneDisplay}
                </span>
              </div>
              <ArrowUpRight className="h-5 w-5 text-[#C6A76A] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>

          {/* Right: Hairline Editorial Contact Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="space-y-8 lg:col-span-7"
          >
            <div className="grid gap-8 sm:grid-cols-2">
              <label className="block">
                <span className="block font-mono text-[11px] tracking-[0.22em] text-[#9FA3AD] uppercase">
                  01 / Your Name
                </span>
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  placeholder="Enter your name"
                  required
                  className="mt-3 w-full border-b border-[#F3F0E8]/24 bg-transparent pb-3 text-[16px] text-[#F3F0E8] placeholder-[#9FA3AD]/45 outline-none transition-colors focus:border-[#C6A76A]"
                />
              </label>

              <label className="block">
                <span className="block font-mono text-[11px] tracking-[0.22em] text-[#9FA3AD] uppercase">
                  02 / Email Address
                </span>
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  placeholder="you@company.com"
                  required
                  className="mt-3 w-full border-b border-[#F3F0E8]/24 bg-transparent pb-3 text-[16px] text-[#F3F0E8] placeholder-[#9FA3AD]/45 outline-none transition-colors focus:border-[#C6A76A]"
                />
              </label>
            </div>

            <label className="block">
              <span className="block font-mono text-[11px] tracking-[0.22em] text-[#9FA3AD] uppercase">
                03 / Subject
              </span>
              <input
                type="text"
                name="subject"
                value={form.subject}
                onChange={(e) => setForm((f) => ({ ...f, subject: e.target.value }))}
                placeholder="Role, Internship, or Project Collaboration"
                className="mt-3 w-full border-b border-[#F3F0E8]/24 bg-transparent pb-3 text-[16px] text-[#F3F0E8] placeholder-[#9FA3AD]/45 outline-none transition-colors focus:border-[#C6A76A]"
              />
            </label>

            <label className="block">
              <span className="block font-mono text-[11px] tracking-[0.22em] text-[#9FA3AD] uppercase">
                04 / Message
              </span>
              <textarea
                name="message"
                rows={4}
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about what you are building..."
                required
                className="mt-3 w-full resize-none border-b border-[#F3F0E8]/24 bg-transparent pb-3 text-[16px] text-[#F3F0E8] placeholder-[#9FA3AD]/45 outline-none transition-colors focus:border-[#C6A76A]"
              />
            </label>

            {error && (
              <p role="alert" className="text-[13.5px] text-[#E5D2A5]">
                {error}
              </p>
            )}

            {submitted && (
              <div
                role="status"
                className="flex items-center gap-2.5 border border-[#C6A76A]/45 bg-[#C6A76A]/10 px-4 py-3 text-[13.5px] text-[#E5D2A5]"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>Opening your email client to send the message to {PROFILE.email}.</span>
              </div>
            )}

            <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
              <span className="text-[12.5px] text-[#9FA3AD]">
                Opens directly in your default mail client.
              </span>
              <button
                type="submit"
                className="inline-flex cursor-pointer items-center gap-2.5 bg-[#C6A76A] px-8 py-4 text-xs font-bold tracking-[0.22em] text-[#0B0D12] uppercase transition-colors hover:bg-[#E5D2A5]"
              >
                <span>Send Message</span>
                <Send className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}

"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { FiLinkedin, FiGithub } from 'react-icons/fi';
import styles from './Contact.module.css';

const contactDetails = [
  { icon: Mail,    label: "Email",    value: "shahinoshinsc@gmail.com", href: "mailto:shahinoshinsc@gmail.com" },
  { icon: Phone,   label: "Phone",    value: "+880 1319 312217",        href: "tel:+8801319312217" },
  { icon: MapPin,  label: "Location", value: "Dhaka, Bangladesh",       href: "#" },
];

export default function Contact() {
  const [form, setForm]   = useState({ name: '', email: '', message: '' });
  const [sent, setSent]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({ type: null, message: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (res.ok) {
        setSent(true);
        setStatus({
          type: 'success',
          message: 'Message sent successfully! Thank you for reaching out.',
        });
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => {
          setSent(false);
          setStatus({ type: null, message: '' });
        }, 5000);
      } else {
        setStatus({
          type: 'error',
          message: data.error || 'Failed to send message. Please try again.',
        });
      }
    } catch (error) {
      console.error('Submit error:', error);
      setStatus({
        type: 'error',
        message: 'Something went wrong. Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className={styles.section}>
      <div className={styles.container}>

        {/* ── Header ── */}
        <motion.div
          className={styles.header}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className={styles.subLabel}>08 &mdash; Get In Touch</p>
          <h2 className={styles.mainTitle}>CONTACT</h2>
        </motion.div>

        <div className={styles.layout}>

          {/* ── Left — info ── */}
          <motion.div
            className={styles.infoSide}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className={styles.tagline}>
              Let&apos;s build something<br/>
              <span className={styles.taglineGrad}>extraordinary.</span>
            </p>

            <p className={styles.bio}>
              Open for full-time roles, freelance projects, or a simple
              coffee chat. Drop me a message and I&apos;ll get back to you.
            </p>

            <div className={styles.detailList}>
              {contactDetails.map(({ icon: Icon, label, value, href }, i) => (
                <motion.a
                  key={i}
                  href={href}
                  className={styles.detailRow}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 * i + 0.3 }}
                >
                  <span className={styles.detailIcon}><Icon size={16} /></span>
                  <div>
                    <p className={styles.detailLabel}>{label}</p>
                    <p className={styles.detailValue}>{value}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className={styles.socials}>
              <a href="https://www.linkedin.com/in/shahin-chowdhury-2a0109246/"
                 target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn} aria-label="LinkedIn">
                <FiLinkedin size={19} />
              </a>
              <a href="https://github.com/shahinc213" target="_blank" rel="noopener noreferrer"
                 className={styles.socialBtn} aria-label="GitHub">
                <FiGithub size={19} />
              </a>
            </div>
          </motion.div>

          {/* ── Right — form ── */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            <div className={styles.formCard}>
              <div className={styles.formGlowBorder} />

              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.row}>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="name">Name</label>
                    <input
                      id="name" name="name" type="text" required
                      placeholder="Your name"
                      className={styles.input}
                      value={form.name} onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.fieldLabel} htmlFor="email">Email</label>
                    <input
                      id="email" name="email" type="email" required
                      placeholder="your@email.com"
                      className={styles.input}
                      value={form.email} onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.field}>
                  <label className={styles.fieldLabel} htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message" required rows={5}
                    placeholder="Tell me about your project or idea…"
                    className={styles.textarea}
                    value={form.message} onChange={handleChange}
                  />
                </div>

                <button type="submit" className={styles.sendBtn} disabled={loading || sent}>
                  {loading ? (
                    <span className={styles.sentTxt}>Sending...</span>
                  ) : sent ? (
                    <span className={styles.sentTxt}>✓ Message sent!</span>
                  ) : (
                    <><Send size={16} /> Send Message</>
                  )}
                </button>

                {status.type && (
                  <div className={`${styles.statusMsg} ${status.type === 'success' ? styles.statusSuccess : styles.statusError}`}>
                    {status.message}
                  </div>
                )}
              </form>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

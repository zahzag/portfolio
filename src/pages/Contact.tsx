import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, ExternalLink, Send, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { usePortfolioStore } from '../store/usePortfolioStore';
import type { ContactMessage } from '../types';

export default function Contact() {
  const { addMessage } = usePortfolioStore();
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

    useEffect(() => {
    emailjs.init({
      publicKey: 'I2O3WzMqb5thLDCYU',
      limitRate: {
        id: 'app',
        throttle: 50,
      },
    });
  }, []);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Valid email required';
    if (!formData.subject.trim()) errs.subject = 'Subject is required';
    if (!formData.message.trim() || formData.message.length < 20) errs.message = 'Message must be at least 20 characters';
    return errs;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setErrors({});
    setLoading(true);

    try {
      const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
      const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
      const receiverEmail = import.meta.env.VITE_EMAILJS_RECEIVER_EMAIL;

      await emailjs.send(serviceId, templateId, {
        to_email: receiverEmail,
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject,
        message: formData.message,
      });

      const msg: ContactMessage = {
        id: Date.now().toString(),
        ...formData,
        createdAt: new Date().toISOString(),
        read: false
      };
      addMessage(msg);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch (error) {
      console.error('EmailJS Error:', error);
      setErrors({ submit: 'Failed to send email. Please try again or contact directly.' });
    } finally {
      setLoading(false);
    }
  };

  const contactItems = [
    { icon: Mail, label: 'Email', value: 'aymanzahir3@gmail.com', href: 'mailto:aymanzahir3@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+212 6 99 13 30 89', href: 'tel:+212699133089' },
    { icon: MapPin, label: 'Location', value: 'Morocco 🇲🇦', href: null },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 text-center"
        >
          <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-3">Get In Touch</div>
          <h1 className="section-heading mb-4">Contact Me</h1>
          <p className="text-slate-400 max-w-lg mx-auto">
            Open to research collaborations, PhD opportunities, consulting, and senior engineering roles. Let's build something remarkable.
          </p>
          <div className="w-16 h-0.5 bg-amber-400 mx-auto mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info — left */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-4"
          >
            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-white font-semibold mb-5" style={{ fontFamily: 'Playfair Display' }}>Contact Info</h2>
              <div className="space-y-4">
                {contactItems.map(item => (
                  <div key={item.label} className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-400/10 flex items-center justify-center flex-shrink-0">
                      <item.icon size={15} className="text-amber-400" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-sm text-slate-300 hover:text-amber-400 transition-colors break-all">
                          {item.value}
                        </a>
                      ) : (
                        <span className="text-sm text-slate-300">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <h2 className="text-white font-semibold mb-5" style={{ fontFamily: 'Playfair Display' }}>Online Profiles</h2>
              <div className="space-y-3">
                {[
                  { label: 'LinkedIn', href: 'https://linkedin.com/in/ayman-zahir', icon: ExternalLink, desc: 'Professional network' },
                  { label: 'Google Scholar', href: 'https://scholar.google.com/citations?user=9kUyj9IAAAAJ&hl=en', icon: ExternalLink, desc: 'Research publications' },
                ].map(profile => (
                  <a
                    key={profile.label}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-xl bg-white/3 border border-white/5 hover:border-amber-400/20 hover:bg-amber-400/5 transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <profile.icon size={15} className="text-amber-400" />
                      <div>
                        <p className="text-sm text-slate-300 font-medium group-hover:text-amber-400 transition-colors">{profile.label}</p>
                        <p className="text-xs text-slate-600">{profile.desc}</p>
                      </div>
                    </div>
                    <ExternalLink size={12} className="text-slate-600 group-hover:text-amber-400 transition-colors" />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-sm text-emerald-400 font-medium">Available</span>
              </div>
              <p className="text-slate-400 text-sm">
                Open to research collaborations, PhD programs, and senior engineering positions in HPC, AI, and full-stack development.
              </p>
            </div>
          </motion.div>

          {/* Form — right */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-3"
          >
            <div className="glass-card rounded-2xl p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-16 h-16 rounded-full bg-emerald-400/15 flex items-center justify-center mx-auto mb-4">
                    <CheckCircle size={32} className="text-emerald-400" />
                  </div>
                  <h3 className="text-white font-semibold text-xl mb-2" style={{ fontFamily: 'Playfair Display' }}>
                    Message Sent!
                  </h3>
                  <p className="text-slate-400 mb-6">
                    Thank you for reaching out. I'll get back to you within 24 hours.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setFormData({ name: '', email: '', subject: '', message: '' }); }}
                    className="btn-outline"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h2 className="text-white font-semibold text-xl mb-6" style={{ fontFamily: 'Playfair Display' }}>
                    Send a Message
                  </h2>

                  {errors.submit && (
                    <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center gap-2">
                      <AlertCircle size={16} className="text-rose-400 flex-shrink-0" />
                      <span className="text-sm text-rose-400">{errors.submit}</span>
                    </div>
                  )}

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs text-slate-400 uppercase tracking-widest font-medium mb-2">Name</label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                        className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors ${errors.name ? 'border-rose-500' : 'border-white/10'}`}
                        placeholder="Your full name"
                      />
                      {errors.name && <p className="text-rose-400 text-xs mt-1">{errors.name}</p>}
                    </div>
                    <div>
                      <label className="block text-xs text-slate-400 uppercase tracking-widest font-medium mb-2">Email</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData(p => ({ ...p, email: e.target.value }))}
                        className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors ${errors.email ? 'border-rose-500' : 'border-white/10'}`}
                        placeholder="your@email.com"
                      />
                      {errors.email && <p className="text-rose-400 text-xs mt-1">{errors.email}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 uppercase tracking-widest font-medium mb-2">Subject</label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={e => setFormData(p => ({ ...p, subject: e.target.value }))}
                      className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors ${errors.subject ? 'border-rose-500' : 'border-white/10'}`}
                      placeholder="Research collaboration / Job opportunity / General inquiry"
                    />
                    {errors.subject && <p className="text-rose-400 text-xs mt-1">{errors.subject}</p>}
                  </div>

                  <div>
                    <label className="block text-xs text-slate-400 uppercase tracking-widest font-medium mb-2">Message</label>
                    <textarea
                      rows={5}
                      value={formData.message}
                      onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                      className={`w-full bg-white/5 border rounded-lg px-4 py-3 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 transition-colors resize-none ${errors.message ? 'border-rose-500' : 'border-white/10'}`}
                      placeholder="Tell me about your project, research idea, or opportunity..."
                    />
                    <div className="flex justify-between mt-1">
                      {errors.message && <p className="text-rose-400 text-xs">{errors.message}</p>}
                      <span className="text-xs text-slate-600 ml-auto">{formData.message.length} chars</span>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="btn-gold w-full justify-center disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}

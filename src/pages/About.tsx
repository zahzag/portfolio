import { motion } from 'framer-motion';
import { FlaskConical, BookOpen, GraduationCap, ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import { researchInterests } from '../data/portfolio';

export default function About() {
  const { education, publications, achievements } = usePortfolioStore();

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-3">About Me</div>
          <h1 className="section-heading mb-6">Researcher. Engineer. Builder.</h1>
          <div className="w-16 h-0.5 bg-amber-400" />
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-20">
          {/* Left Sidebar - Profile Image & Contact */}
          <div
            className="lg:col-span-1 space-y-6"
          >
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="relative rounded-2xl overflow-hidden glass-card p-1 border-2 border-amber-400/50 glow-gold shadow-2xl shadow-amber-500/30">
              <img 
                src="/portfolio/profile.jpg"
                alt="Ayman Zahir" 
                className="w-full h-auto rounded-xl object-cover aspect-[3/4]"
                onError={(e) => {
                  const img = e.currentTarget;
                  img.style.display = 'none';
                  const fallback = document.createElement('div');
                  fallback.className = 'w-full aspect-[3/4] rounded-xl bg-gradient-to-br from-amber-500 to-indigo-600 flex items-center justify-center text-6xl font-bold text-white';
                  fallback.textContent = 'AZ';
                  img.parentNode?.appendChild(fallback);
                }}
              />
            </div>
            </motion.div>

            {/* Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-xl p-5 border border-amber-400/30 text-center"
            >
              <h3 className="text-white font-semibold text-lg mb-1" style={{ fontFamily: 'Playfair Display' }}>Ayman Zahir</h3>
              <p className="text-amber-400 text-xs font-medium mb-3">PhD Researcher</p>
              <div className="flex justify-center gap-1 mb-4">
                {[1,2,3,4,5].map(i => <span key={i} className="text-amber-400 text-sm">★</span>)}
              </div>
              <p className="text-slate-400 text-xs">Energy-Efficient HPC Specialist</p>
            </motion.div>

            {/* Contact Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="glass-card rounded-xl p-5 border border-amber-400/20 space-y-3"
            >
              {[
                { icon: Mail, label: 'aymanzahir3@gmail.com', href: 'mailto:aymanzahir3@gmail.com' },
                { icon: Phone, label: '+212699133089', href: 'tel:+212699133089' },
                { icon: MapPin, label: 'Morocco', href: null },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-lg bg-amber-400/10 flex items-center justify-center flex-shrink-0">
                    <item.icon size={12} className="text-amber-400" />
                  </div>
                  {item.href ? (
                    <a href={item.href} className="text-xs text-slate-400 hover:text-amber-400 transition-colors truncate">
                      {item.label}
                    </a>
                  ) : (
                    <span className="text-xs text-slate-400">{item.label}</span>
                  )}
                </div>
              ))}

              <div className="pt-3 border-t border-white/5 space-y-2">
                <a href="https://linkedin.com/in/ayman-zahir" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs text-slate-400 hover:text-amber-400 transition-colors">
                  LinkedIn <ExternalLink size={10} />
                </a>
                <a href="https://scholar.google.com/citations?user=9kUyj9IAAAAJ&hl=en" target="_blank" rel="noopener noreferrer"
                  className="flex items-center justify-between text-xs text-slate-400 hover:text-amber-400 transition-colors">
                  Scholar <ExternalLink size={10} />
                </a>
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card rounded-xl p-5 border border-indigo-400/20"
            >
              <h3 className="text-xs font-semibold text-slate-300 uppercase tracking-widest mb-4">Highlights</h3>
              <div className="space-y-3">
                {achievements.slice(0, 3).map((ach) => (
                  <div key={ach.id} className="flex items-start gap-2">
                    <span className="text-lg flex-shrink-0">{ach.icon}</span>
                    <div>
                      <p className="text-xs text-white font-medium leading-tight">{ach.title}</p>
                      <p className="text-xs text-slate-500">{ach.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Content - Main Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Who I Am */}
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-white mb-4" style={{ fontFamily: 'Playfair Display' }}>
                Who I Am
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed text-sm">
                <p>
                  I'm <span className="text-amber-400 font-semibold">Ayman Zahir</span>, a PhD researcher at{' '}
                  <span className="text-white">Mohammed VI Polytechnic University (UM6P)</span>, specializing in{' '}
                  <span className="text-amber-400 font-semibold">energy-efficient computing</span> with deep expertise in{' '}
                  <span className="text-indigo-400">GPU and CPU optimization</span>. My research focuses on developing{' '}
                  <span className="text-amber-400">intelligent, adaptive power management strategies</span> that dynamically
                  adjust frequency and voltage based on real-time workload demands using machine learning and reinforcement learning.
                </p>
                <p>
                  I specialize in <span className="text-amber-400">modeling complex low-level systems</span>, combining{' '}
                  <span className="text-indigo-400">DVFS optimization</span> with advanced ML techniques. My toolkit includes{' '}
                  <span className="text-amber-400">RAPL & nvidia-smi</span> for hardware-level energy profiling,{' '}
                  <span className="text-amber-400">queueing theory & Markov chains</span> for stochastic system modeling, and{' '}
                  <span className="text-amber-400">ML/RL models</span> to minimize Energy-Delay Product (EDP).
                </p>
                <p>
                  I'm a <span className="text-emerald-400 font-semibold">Backend & Systems Engineer</span> with production experience
                  at <span className="text-white">Capgemini Engineering</span>. This hybrid profile positions me uniquely at the
                  frontier of <span className="text-amber-400">HPC design</span>, <span className="text-amber-400">AI-powered optimization</span>,
                  and <span className="text-amber-400">sustainable computing</span>.
                </p>
              </div>
            </div>

            {/* Research Vision */}
            <div className="glass-card rounded-2xl p-8">
              <h2 className="text-xl font-semibold text-white mb-4 flex items-center gap-2" style={{ fontFamily: 'Playfair Display' }}>
                <FlaskConical size={20} className="text-indigo-400" />
                Research & Mission
              </h2>
              <div className="space-y-4 text-slate-400 leading-relaxed text-sm">
                <p>
                  My goal is to develop <em className="text-white not-italic font-medium">adaptive, self-optimizing HPC systems</em> that
                  autonomously balance energy consumption and computational performance using real-time ML/RL inference and stochastic
                  control theory. I believe sustainable supercomputing requires deep interdisciplinary expertise spanning processor
                  architectures, control theory, and machine learning.
                </p>
                <p>
                  I'm a <em className="text-white not-italic font-medium">socially-driven researcher</em> guided by values of faith,
                  honesty, and respect. My mission: earn a high-quality PhD, become a trusted expert, and craft a career blending
                  rigorous research with mentorship—ultimately leaving a positive impact through sustainable high-performance computing.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Research Interests */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <FlaskConical size={24} className="text-indigo-400" />
            <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Research Interests</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {researchInterests.map((interest, i) => (
              <motion.div
                key={interest.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -4 }}
                className="glass-card rounded-xl p-5 border border-indigo-500/10 hover:border-indigo-500/30 transition-colors"
              >
                <div className="text-2xl mb-3">{interest.icon}</div>
                <h3 className="text-white font-semibold text-sm mb-2">{interest.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{interest.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Publications */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="flex items-center gap-3 mb-8">
            <BookOpen size={24} className="text-amber-400" />
            <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Publications</h2>
          </div>
          <div className="space-y-4">
            {publications.map((pub, i) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-xl p-6 border-l-4 border-amber-400/50"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-white font-semibold text-base leading-snug" style={{ fontFamily: 'Playfair Display' }}>
                    {pub.title}
                  </h3>
                  <span className="text-amber-400 text-sm font-bold flex-shrink-0">{pub.year}</span>
                </div>
                <p className="text-amber-400/80 text-sm mb-2 font-medium">{pub.venue}</p>
                <p className="text-slate-500 text-xs mb-3">Authors: {pub.authors.join(', ')}</p>
                {pub.abstract && (
                  <p className="text-slate-400 text-sm leading-relaxed mb-3">{pub.abstract}</p>
                )}
                <div className="flex items-center gap-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                    pub.type === 'workshop' ? 'bg-violet-500/15 text-violet-400'
                    : pub.type === 'conference' ? 'bg-blue-500/15 text-blue-400'
                    : 'bg-amber-500/15 text-amber-400'
                  }`}>
                    {pub.type.charAt(0).toUpperCase() + pub.type.slice(1)}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Education */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap size={24} className="text-emerald-400" />
            <h2 className="text-2xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Education</h2>
          </div>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card rounded-xl p-6 border-l-4 border-emerald-400/50"
              >
                <div className="flex items-start justify-between gap-4 mb-2">
                  <h3 className="text-white font-semibold" style={{ fontFamily: 'Playfair Display' }}>
                    {edu.degree} — {edu.field}
                  </h3>
                  <span className="text-emerald-400 text-sm font-bold flex-shrink-0">
                    {edu.startYear}–{edu.endYear}
                  </span>
                </div>
                <p className="text-emerald-400/80 font-medium text-sm mb-2">{edu.institution}</p>
                {edu.description && (
                  <p className="text-slate-400 text-sm leading-relaxed">{edu.description}</p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.section>
      </div>
    </div>
  );
}

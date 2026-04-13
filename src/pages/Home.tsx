import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Download, ArrowRight, FlaskConical, Code2, ExternalLink, Star, ChevronDown } from 'lucide-react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import ProjectCard from '../components/ProjectCard';
import { generateAndDownloadPDF } from '../utils/pdfGenerator';



export default function Home() {
  const { projects } = usePortfolioStore();
  const featured = projects.filter((p) => p.featured).slice(0, 4);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; a: number }[] = [];
    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        r: Math.random() * 1.5 + 0.5,
        a: Math.random() * 0.5 + 0.1
      });
    }

    let raf: number;
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245,158,11,${p.a})`;
        ctx.fill();
      });

      // Draw connecting lines
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(245,158,11,${0.07 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      raf = requestAnimationFrame(draw);
    };
    draw();
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0f]">
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />
        
        {/* Gradient orbs */}
        <div className="orb orb-gold w-[600px] h-[600px] -top-40 -right-40 opacity-60" />
        <div className="orb orb-purple w-[500px] h-[500px] -bottom-20 -left-20 opacity-50" />
        <div className="orb orb-gold w-[300px] h-[300px] top-1/2 left-1/3 opacity-30" />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-16">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left — Text */}
            <div>
              {/* Badge row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex flex-wrap gap-2 mb-6"
              >
                <span className="research-badge">
                  <FlaskConical size={10} />
                  PhD Researcher
                </span>
                <span className="industry-badge">
                  <Code2 size={10} />
                  Full-Stack Engineer
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-4 leading-tight"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                <span className="text-white">Ayman</span>
                <br />
                <span className="gold-text">Zahir</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="text-slate-300 text-lg leading-relaxed mb-4"
              >
                PhD Researcher in{' '}
                <span className="text-amber-400 font-semibold">Energy-Efficient HPC Systems</span>
                {' '}at UM6P, specializing in GPU DVFS optimization, queueing theory, and ML-driven performance modeling.
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45 }}
                className="text-slate-400 text-base leading-relaxed mb-8"
              >
                Also a seasoned{' '}
                <span className="text-emerald-400 font-semibold">Full-Stack Engineer & Data Scientist</span>
                {' '}delivering production-grade systems at Capgemini Engineering.
              </motion.p>

              {/* Stats row */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-3 gap-4 mb-8 border border-white/5 rounded-xl p-4 bg-white/2"
              >
                {[
                  { val: '2', label: 'Publications', color: 'text-amber-400' },
                  { val: '7+', label: 'Projects', color: 'text-indigo-400' },
                  { val: '4', label: 'Certifications', color: 'text-emerald-400' },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className={`text-2xl font-bold ${s.color}`}>{s.val}</div>
                    <div className="text-xs text-slate-500 mt-0.5">{s.label}</div>
                  </div>
                ))}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="flex flex-wrap gap-3"
              >
                <button onClick={generateAndDownloadPDF} className="btn-gold">
                  <Download size={16} />
                  Download CV
                </button>
                <Link to="/projects" className="btn-outline">
                  View Projects
                  <ArrowRight size={16} />
                </Link>
                <a
                  href="https://scholar.google.com/ayman-zahir"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                >
                  Google Scholar
                  <ExternalLink size={14} />
                </a>
              </motion.div>
            </div>

            {/* Right — Professional Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="hidden lg:flex items-center justify-center"
            >
              <div className="relative w-full max-w-md">
                {/* Glow effect background */}
                <div className="absolute inset-0 bg-gradient-to-br from-amber-500/20 to-indigo-500/20 blur-2xl rounded-3xl" />
                
                {/* Main image container */}
                <div className="relative rounded-3xl overflow-hidden glass-card p-2 border-2 border-amber-400/50 glow-gold shadow-2xl shadow-amber-500/20">
                  <img 
                    src={`${import.meta.env.BASE_URL}profile.jpg`}
                    alt="Ayman Zahir" 
                    className="w-full h-auto rounded-2xl object-cover"
                    onError={(e) => {
                      const img = e.currentTarget;
                      img.style.display = 'none';
                      const fallback = document.createElement('div');
                      fallback.className = 'w-full aspect-square rounded-2xl bg-gradient-to-br from-amber-500 to-indigo-600 flex items-center justify-center text-7xl font-bold text-white';
                      fallback.textContent = 'AZ';
                      img.parentNode?.appendChild(fallback);
                    }}
                  />
                </div>

                {/* Bottom info card */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="absolute -bottom-20 left-0 right-0 mx-auto w-11/12 glass-card rounded-xl p-4 border border-amber-400/30"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-white font-semibold text-sm">Ayman Zahir</h4>
                      <p className="text-amber-400 text-xs">PhD Researcher · UM6P</p>
                    </div>
                    <div className="text-right">
                      <div className="text-amber-400 font-bold text-lg">5.0</div>
                      <div className="flex gap-0.5">
                        {[1,2,3,4,5].map(i => <Star key={i} size={8} className="text-amber-400 fill-amber-400" />)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1"
          >
            <span className="text-slate-600 text-xs">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              <ChevronDown size={16} className="text-amber-400/60" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Dual Dimension Banner */}
      <section className="py-16 border-y border-white/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-6">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8 border-l-4 border-indigo-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center">
                  <FlaskConical size={20} className="text-indigo-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold" style={{ fontFamily: 'Playfair Display' }}>Academic & Research</h3>
                  <span className="research-badge">PhD · UM6P</span>
                </div>
              </div>
              <ul className="space-y-2">
                {[
                  'GPU DVFS & Energy-Efficient HPC',
                  'Queueing Theory & Markov Chain Modeling',
                  'ML for EDP Optimization',
                  'Parallel Computing (MPI, OpenMP, CUDA)',
                  'Published at E2DC & ICAISE'
                ].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center gap-1 text-indigo-400 text-sm mt-4 hover:text-indigo-300 transition-colors">
                Research Profile <ArrowRight size={12} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-card rounded-2xl p-8 border-l-4 border-emerald-500"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                  <Code2 size={20} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-white font-semibold" style={{ fontFamily: 'Playfair Display' }}>Industry & Engineering</h3>
                  <span className="industry-badge">Capgemini · C2M · UIR</span>
                </div>
              </div>
              <ul className="space-y-2">
                {[
                  'Full-Stack Development (React, Spring Boot, Laravel)',
                  'ML & Computer Vision Pipelines',
                  'VR + AI Industrial Simulation',
                  'IoT Real-Time Systems (Cassandra, MQTT)',
                  'Power BI & Data Science'
                ].map(item => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/experience" className="inline-flex items-center gap-1 text-emerald-400 text-sm mt-4 hover:text-emerald-300 transition-colors">
                Industry Experience <ArrowRight size={12} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-2">Featured Work</div>
              <h2 className="section-heading">Selected Projects</h2>
            </div>
            <Link to="/projects" className="btn-outline hidden sm:inline-flex">
              All Projects <ArrowRight size={14} />
            </Link>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {featured.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                viewport={{ once: true }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-8 sm:hidden">
            <Link to="/projects" className="btn-outline">All Projects <ArrowRight size={14} /></Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card rounded-2xl p-12 glow-gold relative overflow-hidden"
          >
            <div className="orb orb-gold w-64 h-64 -top-20 -right-20" />
            <div className="relative z-10">
              <h2 className="section-heading text-4xl mb-4">Let's Collaborate</h2>
              <p className="text-slate-400 max-w-xl mx-auto mb-8">
                Open to research collaborations, PhD opportunities, and senior engineering roles in HPC, AI systems, and data science.
              </p>
              <div className="flex flex-wrap gap-3 justify-center">
                <Link to="/contact" className="btn-gold">Get in Touch <ArrowRight size={16} /></Link>
                <a href="https://linkedin.com/in/ayman-zahir" target="_blank" rel="noopener noreferrer" className="btn-outline">
                  LinkedIn <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

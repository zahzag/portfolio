import { motion } from 'framer-motion';
import { ExternalLink, Award, Cpu, Cloud, Brain, Database, Star } from 'lucide-react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import type { Certificate } from '../types';

const categoryConfig: Record<Certificate['category'], { label: string; icon: React.ElementType; color: string; bg: string }> = {
  hpc: { label: 'HPC & Computing', icon: Cpu, color: 'text-amber-400', bg: 'bg-amber-400/10' },
  cloud: { label: 'Cloud & DevOps', icon: Cloud, color: 'text-blue-400', bg: 'bg-blue-400/10' },
  ai: { label: 'AI & ML', icon: Brain, color: 'text-rose-400', bg: 'bg-rose-400/10' },
  data: { label: 'Data Science', icon: Database, color: 'text-emerald-400', bg: 'bg-emerald-400/10' },
  other: { label: 'Other', icon: Award, color: 'text-slate-400', bg: 'bg-slate-400/10' },
};

export default function Certificates() {
  const { certificates } = usePortfolioStore();

  const grouped = Object.entries(categoryConfig).map(([key, config]) => ({
    key: key as Certificate['category'],
    ...config,
    certs: certificates.filter(c => c.category === key)
  })).filter(g => g.certs.length > 0);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-3">Credentials</div>
          <h1 className="section-heading mb-4">Certifications & Training</h1>
          <p className="text-slate-400 max-w-xl">
            Professional certifications from leading organizations in HPC, cloud computing, AI, and data science.
          </p>
          <div className="w-16 h-0.5 bg-amber-400 mt-6" />
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-12">
          {grouped.map((g, i) => (
            <motion.div
              key={g.key}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card rounded-xl p-4 text-center"
            >
              <div className={`w-10 h-10 rounded-full ${g.bg} flex items-center justify-center mx-auto mb-2`}>
                <g.icon size={18} className={g.color} />
              </div>
              <div className={`text-2xl font-bold ${g.color}`}>{g.certs.length}</div>
              <div className="text-xs text-slate-500 mt-0.5">{g.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Certificates by category */}
        <div className="space-y-10">
          {grouped.map((group, gi) => (
            <motion.section
              key={group.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.1 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <div className={`w-8 h-8 rounded-lg ${group.bg} flex items-center justify-center`}>
                  <group.icon size={16} className={group.color} />
                </div>
                <h2 className={`text-lg font-semibold ${group.color}`} style={{ fontFamily: 'Playfair Display' }}>
                  {group.label}
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {group.certs.map((cert, i) => (
                  <motion.div
                    key={cert.id}
                    initial={{ opacity: 0, scale: 0.97 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    whileHover={{ y: -3 }}
                    className="glass-card rounded-xl p-5 border border-white/5 hover:border-amber-400/20 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-xl ${group.bg} flex items-center justify-center flex-shrink-0`}>
                        <Award size={22} className={group.color} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-white font-semibold text-sm leading-snug group-hover:text-amber-400 transition-colors">
                          {cert.title}
                        </h3>
                        <p className={`text-xs mt-1 font-medium ${group.color}`}>{cert.issuer}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-slate-500 flex items-center gap-1">
                            <Star size={10} className="text-amber-400 fill-amber-400" />
                            {cert.year}
                          </span>
                          {cert.link && (
                            <a
                              href={cert.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-slate-500 hover:text-amber-400 transition-colors flex items-center gap-1"
                            >
                              View <ExternalLink size={10} />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>
          ))}
        </div>

      </div>
    </div>
  );
}

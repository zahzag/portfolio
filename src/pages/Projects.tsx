import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FlaskConical, Code2, Zap } from 'lucide-react';
import { usePortfolioStore } from '../store/usePortfolioStore';
import ProjectCard from '../components/ProjectCard';

type Filter = 'all' | 'research' | 'industry' | 'featured';

export default function Projects() {
  const { projects } = usePortfolioStore();
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = projects.filter(p => {
    if (filter === 'all') return true;
    if (filter === 'featured') return p.featured;
    return p.type === filter;
  });

  const filters: { key: Filter; label: string; icon?: React.ReactNode; count: number }[] = [
    { key: 'all', label: 'All Projects', count: projects.length },
    { key: 'featured', label: 'Featured', icon: <Zap size={12} className="fill-amber-400" />, count: projects.filter(p => p.featured).length },
    { key: 'research', label: 'Research', icon: <FlaskConical size={12} />, count: projects.filter(p => p.type === 'research').length },
    { key: 'industry', label: 'Industry', icon: <Code2 size={12} />, count: projects.filter(p => p.type === 'industry').length },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-3">Portfolio</div>
          <h1 className="section-heading mb-4">Projects</h1>
          <p className="text-slate-400 max-w-xl">
            Research and industry projects spanning HPC energy optimization, ML systems, full-stack engineering, and real-time data platforms.
          </p>
          <div className="w-16 h-0.5 bg-amber-400 mt-6" />
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-wrap gap-2 mb-10"
        >
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-amber-400 text-black'
                  : 'glass-card text-slate-400 hover:text-amber-400 border border-white/5 hover:border-amber-400/20'
              }`}
            >
              {f.icon}
              {f.label}
              <span className={`text-xs px-1.5 py-0.5 rounded-full ml-1 ${
                filter === f.key ? 'bg-black/20 text-black/80' : 'bg-white/10'
              }`}>
                {f.count}
              </span>
            </button>
          ))}
        </motion.div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-indigo-400">{projects.filter(p => p.type === 'research').length}</div>
            <div className="text-xs text-slate-500 mt-1">Research Projects</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-emerald-400">{projects.filter(p => p.type === 'industry').length}</div>
            <div className="text-xs text-slate-500 mt-1">Industry Projects</div>
          </div>
          <div className="glass-card rounded-xl p-4 text-center">
            <div className="text-2xl font-bold text-amber-400">{projects.filter(p => p.featured).length}</div>
            <div className="text-xs text-slate-500 mt-1">Featured</div>
          </div>
        </div>

        {/* Projects grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid md:grid-cols-2 lg:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06 }}
              >
                <ProjectCard project={project} showFull={false} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-slate-600">
            No projects found for this filter.
          </div>
        )}
      </div>
    </div>
  );
}

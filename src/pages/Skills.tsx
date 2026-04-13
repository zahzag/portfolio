import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '../store/usePortfolioStore';
import type { Skill } from '../types';

const categories: { key: Skill['category']; label: string; icon: string; color: string }[] = [
  { key: 'hpc', label: 'HPC & Systems', icon: '⚡', color: 'text-amber-400' },
  { key: 'programming', label: 'Programming', icon: '💻', color: 'text-blue-400' },
  { key: 'parallel', label: 'Parallel Computing', icon: '🔗', color: 'text-purple-400' },
  { key: 'ml', label: 'Machine Learning', icon: '🤖', color: 'text-rose-400' },
  { key: 'data', label: 'Data & BI', icon: '📊', color: 'text-emerald-400' },
  { key: 'tools', label: 'Tools & DevOps', icon: '🛠️', color: 'text-slate-300' },
];

const levelLabels = ['', 'Beginner', 'Familiar', 'Proficient', 'Advanced', 'Expert'];

export default function Skills() {
  const { skills } = usePortfolioStore();
  const [activeCategory, setActiveCategory] = useState<Skill['category'] | 'all'>('all');

  const grouped = categories.map(cat => ({
    ...cat,
    skills: skills.filter(s => s.category === cat.key)
  }));

  const filtered = activeCategory === 'all'
    ? grouped
    : grouped.filter(g => g.key === activeCategory);

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-3">Expertise</div>
          <h1 className="section-heading mb-4">Technical Skills</h1>
          <p className="text-slate-400 max-w-xl">
            A comprehensive toolkit spanning HPC systems research, parallel computing, machine learning, and full-stack engineering.
          </p>
          <div className="w-16 h-0.5 bg-amber-400 mt-6" />
        </motion.div>

        {/* Category filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          <button
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeCategory === 'all' ? 'bg-amber-400 text-black' : 'glass-card text-slate-400 hover:text-amber-400'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeCategory === cat.key ? 'bg-amber-400 text-black' : 'glass-card text-slate-400 hover:text-amber-400'
              }`}
            >
              <span>{cat.icon}</span>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skill groups */}
        <div className="grid lg:grid-cols-2 gap-6">
          {filtered.map((group, gi) => (
            <motion.div
              key={group.key}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: gi * 0.08 }}
              className="glass-card rounded-2xl p-6"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="text-2xl">{group.icon}</span>
                <h2 className={`font-semibold text-lg ${group.color}`} style={{ fontFamily: 'Playfair Display' }}>
                  {group.label}
                </h2>
              </div>

              <div className="space-y-4">
                {group.skills.map((skill, si) => (
                  <motion.div
                    key={skill.id}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: si * 0.05 }}
                  >
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-sm text-slate-300 font-medium">{skill.name}</span>
                      <span className="text-xs text-slate-500">{levelLabels[skill.level]}</span>
                    </div>
                    <div className="skill-bar-bg">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(skill.level / 5) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: si * 0.05, ease: 'easeOut' }}
                      />
                    </div>
                    <div className="flex gap-1 mt-1">
                      {[1,2,3,4,5].map(dot => (
                        <div
                          key={dot}
                          className={`w-1.5 h-1.5 rounded-full ${dot <= skill.level ? 'bg-amber-400' : 'bg-white/10'}`}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Legend */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 glass-card rounded-xl p-4 flex flex-wrap gap-6 justify-center"
        >
          {[1,2,3,4,5].map(level => (
            <div key={level} className="flex items-center gap-2">
              <div className="flex gap-0.5">
                {[1,2,3,4,5].map(dot => (
                  <div key={dot} className={`w-2 h-2 rounded-full ${dot <= level ? 'bg-amber-400' : 'bg-white/10'}`} />
                ))}
              </div>
              <span className="text-xs text-slate-500">{levelLabels[level]}</span>
            </div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}

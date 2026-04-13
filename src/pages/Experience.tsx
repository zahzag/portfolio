import { useState } from 'react';
import { motion } from 'framer-motion';
import { FlaskConical, Code2, BookOpen, Calendar, MapPin, ChevronDown, ChevronUp } from 'lucide-react';
import { usePortfolioStore } from '../store/usePortfolioStore';

type Filter = 'all' | 'research' | 'industry' | 'teaching';

const typeConfig = {
  research: { icon: FlaskConical, color: 'text-indigo-400', bg: 'bg-indigo-500/15', border: 'border-indigo-500/30', badge: 'research-badge', label: 'Research' },
  industry: { icon: Code2, color: 'text-emerald-400', bg: 'bg-emerald-500/15', border: 'border-emerald-500/30', badge: 'industry-badge', label: 'Industry' },
  teaching: { icon: BookOpen, color: 'text-amber-400', bg: 'bg-amber-500/15', border: 'border-amber-500/30', badge: '', label: 'Teaching' },
};

function formatDate(date: string | 'Present') {
  if (date === 'Present') return 'Present';
  const [year, month] = date.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(month) - 1]} ${year}`;
}

function ExperienceCard({ exp, index }: { exp: any; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const config = typeConfig[exp.type as keyof typeof typeConfig];
  const Icon = config.icon;

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08 }}
      className="relative pl-12"
    >
      {/* Timeline dot */}
      <div className={`absolute left-0 top-6 w-10 h-10 rounded-full ${config.bg} border-2 ${config.border} flex items-center justify-center z-10`}>
        <Icon size={16} className={config.color} />
      </div>

      {/* Card */}
      <div className="glass-card rounded-xl p-6 mb-1">
        <div className="flex items-start justify-between gap-4 mb-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              {exp.type === 'research' && <span className="research-badge"><FlaskConical size={9} />Research</span>}
              {exp.type === 'industry' && <span className="industry-badge"><Code2 size={9} />Industry</span>}
              {exp.type === 'teaching' && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 text-[10px] font-semibold border border-amber-500/25 uppercase tracking-wider">
                  <BookOpen size={9} />Teaching
                </span>
              )}
            </div>
            <h3 className="text-white font-semibold text-lg leading-tight" style={{ fontFamily: 'Playfair Display' }}>
              {exp.role}
            </h3>
            <p className={`text-sm font-medium mt-0.5 ${config.color}`}>{exp.organization}</p>
          </div>
          <div className="text-right flex-shrink-0">
            <div className="flex items-center gap-1 text-xs text-slate-500 justify-end">
              <Calendar size={11} />
              <span>{formatDate(exp.startDate)} – {exp.endDate === 'Present' ? <span className="text-emerald-400 font-medium">Present</span> : formatDate(exp.endDate)}</span>
            </div>
            <div className="flex items-center gap-1 text-xs text-slate-600 justify-end mt-1">
              <MapPin size={11} />
              <span>{exp.location}</span>
            </div>
          </div>
        </div>

        {/* Description */}
        <ul className="space-y-1.5 mb-4">
          {(expanded ? exp.description : exp.description.slice(0, 3)).map((item: string, i: number) => (
            <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
              <div className={`w-1.5 h-1.5 rounded-full ${config.color.replace('text-', 'bg-')} flex-shrink-0 mt-1.5`} />
              {item}
            </li>
          ))}
        </ul>

        {exp.description.length > 3 && (
          <button
            onClick={() => setExpanded(!expanded)}
            className={`flex items-center gap-1 text-xs ${config.color} hover:opacity-70 transition-opacity mb-3`}
          >
            {expanded ? <><ChevronUp size={12} /> Show less</> : <><ChevronDown size={12} /> Show {exp.description.length - 3} more</>}
          </button>
        )}

        {/* Technologies */}
        {exp.technologies && (
          <div className="flex flex-wrap gap-1.5 pt-3 border-t border-white/5">
            {exp.technologies.map((tech: string) => (
              <span key={tech} className="tag">{tech}</span>
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

export default function Experience() {
  const { experiences } = usePortfolioStore();
  const [filter, setFilter] = useState<Filter>('all');

  const filtered = filter === 'all' ? experiences : experiences.filter(e => e.type === filter);

  const filters: { key: Filter; label: string; count: number }[] = [
    { key: 'all', label: 'All', count: experiences.length },
    { key: 'research', label: 'Research', count: experiences.filter(e => e.type === 'research').length },
    { key: 'industry', label: 'Industry', count: experiences.filter(e => e.type === 'industry').length },
    { key: 'teaching', label: 'Teaching', count: experiences.filter(e => e.type === 'teaching').length },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0f] pt-24 pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="text-amber-400 text-sm font-medium uppercase tracking-widest mb-3">Career Timeline</div>
          <h1 className="section-heading mb-4">Experience</h1>
          <p className="text-slate-400 max-w-xl">
            A dual-track career spanning academic research in HPC systems and industry engineering across full-stack, AI, and data platforms.
          </p>
          <div className="w-16 h-0.5 bg-amber-400 mt-6" />
        </motion.div>

        {/* Filter tabs */}
        <div className="flex flex-wrap gap-2 mb-10">
          {filters.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-amber-400 text-black'
                  : 'glass-card text-slate-400 hover:text-amber-400 hover:border-amber-400/30'
              }`}
            >
              {f.label}
              <span className={`ml-1.5 text-xs px-1.5 py-0.5 rounded-full ${
                filter === f.key ? 'bg-black/20' : 'bg-white/10'
              }`}>
                {f.count}
              </span>
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-5 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-amber-400/20 to-transparent" />

          <div className="space-y-6">
            {filtered.map((exp, i) => (
              <ExperienceCard key={exp.id} exp={exp} index={i} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

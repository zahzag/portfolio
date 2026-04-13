import { motion } from 'framer-motion';
import { ExternalLink, FileText, Zap, Code2, FlaskConical } from 'lucide-react';
import type { Project } from '../types';

interface Props {
  project: Project;
  showFull?: boolean;
}

export default function ProjectCard({ project, showFull = false }: Props) {
  const isResearch = project.type === 'research';

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="glass-card rounded-xl overflow-hidden h-full flex flex-col group"
    >
      {/* Header stripe */}
      <div className={`h-1 w-full ${isResearch ? 'bg-gradient-to-r from-indigo-500 to-violet-500' : 'bg-gradient-to-r from-emerald-500 to-teal-500'}`} />

      <div className="p-6 flex flex-col flex-1">
        {/* Top row */}
        <div className="flex items-start justify-between mb-3">
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
            isResearch ? 'bg-indigo-500/15' : 'bg-emerald-500/15'
          }`}>
            {isResearch
              ? <FlaskConical size={18} className="text-indigo-400" />
              : <Code2 size={18} className="text-emerald-400" />
            }
          </div>
          <div className="flex items-center gap-2">
            {project.featured && (
              <span className="flex items-center gap-1 text-amber-400 text-[10px] font-semibold uppercase tracking-widest">
                <Zap size={10} className="fill-amber-400" /> Featured
              </span>
            )}
            <span className="text-slate-600 text-xs">{project.year}</span>
          </div>
        </div>

        {/* Badge */}
        <div className="mb-3">
          {isResearch
            ? <span className="research-badge"><FlaskConical size={9} />Research</span>
            : <span className="industry-badge"><Code2 size={9} />Industry</span>
          }
        </div>

        {/* Title */}
        <h3 className="text-white font-semibold text-base mb-2 leading-snug group-hover:text-amber-400 transition-colors"
          style={{ fontFamily: 'Playfair Display' }}>
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-slate-400 text-sm leading-relaxed mb-4 flex-1">
          {showFull ? project.description : project.description.slice(0, 130) + (project.description.length > 130 ? '…' : '')}
        </p>

        {/* Outcomes */}
        {project.outcomes && project.outcomes.length > 0 && (
          <ul className="mb-4 space-y-1">
            {project.outcomes.slice(0, showFull ? undefined : 2).map((o, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-400/60 flex-shrink-0 mt-1.5" />
                {o}
              </li>
            ))}
          </ul>
        )}

        {/* Technologies */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.slice(0, showFull ? undefined : 4).map((tech) => (
            <span key={tech} className="tag">{tech}</span>
          ))}
          {!showFull && project.technologies.length > 4 && (
            <span className="tag">+{project.technologies.length - 4}</span>
          )}
        </div>

        {/* Links */}
        <div className="flex gap-2 pt-3 border-t border-white/5">
          {project.github && (
            <a href={project.github} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-amber-400 transition-colors">
              <ExternalLink size={13} /> Code
            </a>
          )}
          {project.paper && (
            <span className="flex items-center gap-1 text-xs text-slate-400">
              <FileText size={13} /> {project.paper}
            </span>
          )}
          {project.link && (
            <a href={project.link} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-amber-400 transition-colors">
              <ExternalLink size={13} /> Live
            </a>
          )}
          {!project.github && !project.paper && !project.link && (
            <span className="text-xs text-slate-600">Private / In Progress</span>
          )}
        </div>
      </div>
    </motion.div>
  );
}

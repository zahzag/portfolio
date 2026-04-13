import { useState } from 'react';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import {
  LayoutDashboard, FlaskConical, Briefcase, GraduationCap,
  Award, Wrench, Trophy, MessageSquare, LogOut, Plus,
  Pencil, Trash2, Check, X, BookOpen, ChevronDown, ChevronUp
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import type { Project, Experience, Publication, Certificate, Skill, Achievement } from '../../types';

type Section = 'overview' | 'projects' | 'experiences' | 'publications' | 'certificates' | 'skills' | 'achievements' | 'messages';

// ─── Reusable Inline Edit Field ───────────────────────────────────────────────
function Field({ label, value, onChange, type = 'text', rows }: {
  label: string; value: string; onChange: (v: string) => void; type?: string; rows?: number;
}) {
  return (
    <div>
      <label className="block text-xs text-slate-400 uppercase tracking-widest mb-1">{label}</label>
      {rows ? (
        <textarea rows={rows} value={value} onChange={e => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400 resize-none" />
      ) : (
        <input type={type} value={value} onChange={e => onChange(e.target.value)}
          className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder-slate-600 focus:outline-none focus:border-amber-400" />
      )}
    </div>
  );
}

function SelectField({ label, value, onChange, options }: {
  label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[];
}) {
  return (
    <div>
      <label className="block text-xs text-slate-400 uppercase tracking-widest mb-1">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full bg-[#111118] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-amber-400">
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

// ─── Sidebar ──────────────────────────────────────────────────────────────────
const navItems: { key: Section; label: string; icon: React.ElementType }[] = [
  { key: 'overview', label: 'Overview', icon: LayoutDashboard },
  { key: 'projects', label: 'Projects', icon: FlaskConical },
  { key: 'experiences', label: 'Experience', icon: Briefcase },
  { key: 'publications', label: 'Publications', icon: BookOpen },
  { key: 'certificates', label: 'Certificates', icon: Award },
  { key: 'skills', label: 'Skills', icon: Wrench },
  { key: 'achievements', label: 'Achievements', icon: Trophy },
  { key: 'messages', label: 'Messages', icon: MessageSquare },
];

// ─── Overview Section ─────────────────────────────────────────────────────────
function OverviewSection() {
  const { projects, experiences, publications, certificates, skills, achievements, messages } = usePortfolioStore();
  const stats = [
    { label: 'Projects', value: projects.length, icon: FlaskConical, color: 'text-indigo-400' },
    { label: 'Experiences', value: experiences.length, icon: Briefcase, color: 'text-emerald-400' },
    { label: 'Publications', value: publications.length, icon: BookOpen, color: 'text-amber-400' },
    { label: 'Certificates', value: certificates.length, icon: Award, color: 'text-blue-400' },
    { label: 'Skills', value: skills.length, icon: Wrench, color: 'text-rose-400' },
    { label: 'Messages', value: messages.filter(m => !m.read).length, icon: MessageSquare, color: 'text-violet-400', suffix: ' unread' },
  ];
  return (
    <div>
      <h2 className="text-xl font-semibold text-white mb-6" style={{ fontFamily: 'Playfair Display' }}>Dashboard Overview</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {stats.map(s => (
          <div key={s.label} className="glass-card rounded-xl p-4">
            <div className={`${s.color} mb-2`}><s.icon size={20} /></div>
            <div className={`text-2xl font-bold ${s.color}`}>{s.value}{s.suffix || ''}</div>
            <div className="text-xs text-slate-500 mt-1">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="mt-6 glass-card rounded-xl p-4">
        <p className="text-sm text-slate-400">
          Welcome to the <span className="text-amber-400 font-semibold">Ayman Zahir Portfolio Admin Panel</span>. 
          Use the sidebar to manage all portfolio content including projects, experiences, publications, and more.
          All changes are saved locally and persist between sessions.
        </p>
      </div>
    </div>
  );
}

// ─── Projects Section ─────────────────────────────────────────────────────────
function ProjectsSection() {
  const { projects, addProject, updateProject, deleteProject } = usePortfolioStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const blank: Omit<Project, 'id'> = { title: '', description: '', type: 'research', technologies: [], featured: false, year: new Date().getFullYear(), outcomes: [] };
  const [form, setForm] = useState<Omit<Project, 'id'>>(blank);

  const save = () => {
    if (editingId) {
      updateProject(editingId, form);
      setEditingId(null);
    } else {
      addProject({ id: Date.now().toString(), ...form });
      setShowAdd(false);
    }
    setForm(blank);
  };

  const startEdit = (p: Project) => {
    setForm({ title: p.title, description: p.description, type: p.type, technologies: p.technologies, featured: p.featured, year: p.year, outcomes: p.outcomes || [], link: p.link, paper: p.paper });
    setEditingId(p.id);
    setShowAdd(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Projects</h2>
        <button onClick={() => { setShowAdd(true); setEditingId(null); setForm(blank); }} className="btn-gold text-xs py-2 px-3">
          <Plus size={14} /> Add Project
        </button>
      </div>

      {/* Add/Edit Form */}
      {(showAdd || editingId) && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 mb-6 border border-amber-400/20">
          <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-widest">{editingId ? 'Edit Project' : 'Add New Project'}</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
            <SelectField label="Type" value={form.type} onChange={v => setForm(p => ({ ...p, type: v as any }))} options={[{ value: 'research', label: 'Research' }, { value: 'industry', label: 'Industry' }]} />
            <div className="sm:col-span-2">
              <Field label="Description" value={form.description} onChange={v => setForm(p => ({ ...p, description: v }))} rows={3} />
            </div>
            <Field label="Technologies (comma-separated)" value={form.technologies.join(', ')} onChange={v => setForm(p => ({ ...p, technologies: v.split(',').map(t => t.trim()).filter(Boolean) }))} />
            <Field label="Year" value={String(form.year)} onChange={v => setForm(p => ({ ...p, year: parseInt(v) || 2024 }))} type="number" />
            <div className="sm:col-span-2">
              <Field label="Outcomes (one per line)" value={(form.outcomes || []).join('\n')} onChange={v => setForm(p => ({ ...p, outcomes: v.split('\n').map(l => l.trim()).filter(Boolean) }))} rows={3} />
            </div>
            <Field label="Paper/Venue (optional)" value={form.paper || ''} onChange={v => setForm(p => ({ ...p, paper: v }))} />
            <Field label="Live URL (optional)" value={form.link || ''} onChange={v => setForm(p => ({ ...p, link: v }))} />
          </div>
          <div className="flex items-center gap-3 mt-4">
            <label className="flex items-center gap-2 text-sm text-slate-400 cursor-pointer">
              <input type="checkbox" checked={form.featured} onChange={e => setForm(p => ({ ...p, featured: e.target.checked }))} className="accent-amber-400" />
              Featured
            </label>
            <div className="ml-auto flex gap-2">
              <button onClick={() => { setShowAdd(false); setEditingId(null); }} className="btn-outline text-xs py-2 px-3"><X size={14} /></button>
              <button onClick={save} className="btn-gold text-xs py-2 px-3"><Check size={14} /> Save</button>
            </div>
          </div>
        </motion.div>
      )}

      {/* List */}
      <div className="space-y-3">
        {projects.map(p => (
          <div key={p.id} className="glass-card rounded-xl p-4 flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span className={p.type === 'research' ? 'research-badge' : 'industry-badge'}>{p.type}</span>
                {p.featured && <span className="tag">Featured</span>}
                <span className="text-xs text-slate-500">{p.year}</span>
              </div>
              <h4 className="text-white font-medium text-sm mt-1 truncate">{p.title}</h4>
              <p className="text-slate-500 text-xs mt-0.5 truncate">{p.technologies.slice(0,4).join(' · ')}</p>
            </div>
            <div className="flex gap-2 flex-shrink-0">
              <button onClick={() => startEdit(p)} className="p-2 rounded-lg bg-amber-400/10 text-amber-400 hover:bg-amber-400/20 transition-colors"><Pencil size={13} /></button>
              <button onClick={() => deleteProject(p.id)} className="p-2 rounded-lg bg-rose-400/10 text-rose-400 hover:bg-rose-400/20 transition-colors"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Experience Section ───────────────────────────────────────────────────────
function ExperienceSection() {
  const { experiences, addExperience, updateExperience, deleteExperience } = usePortfolioStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const blank: Omit<Experience, 'id'> = { role: '', organization: '', location: '', startDate: '', endDate: '', type: 'industry', description: [], technologies: [] };
  const [form, setForm] = useState<Omit<Experience, 'id'>>(blank);

  const save = () => {
    if (editingId) { updateExperience(editingId, form); setEditingId(null); }
    else { addExperience({ id: Date.now().toString(), ...form }); setShowAdd(false); }
    setForm(blank);
  };

  const startEdit = (e: Experience) => {
    setForm({ role: e.role, organization: e.organization, location: e.location, startDate: e.startDate, endDate: e.endDate, type: e.type, description: e.description, technologies: e.technologies || [] });
    setEditingId(e.id); setShowAdd(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Experience</h2>
        <button onClick={() => { setShowAdd(true); setEditingId(null); setForm(blank); }} className="btn-gold text-xs py-2 px-3"><Plus size={14} /> Add</button>
      </div>
      {(showAdd || editingId) && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 mb-6 border border-amber-400/20">
          <h3 className="text-amber-400 font-semibold mb-4 text-sm uppercase tracking-widest">{editingId ? 'Edit' : 'Add'} Experience</h3>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Role/Title" value={form.role} onChange={v => setForm(p => ({ ...p, role: v }))} />
            <Field label="Organization" value={form.organization} onChange={v => setForm(p => ({ ...p, organization: v }))} />
            <Field label="Location" value={form.location} onChange={v => setForm(p => ({ ...p, location: v }))} />
            <SelectField label="Type" value={form.type} onChange={v => setForm(p => ({ ...p, type: v as any }))} options={[{ value: 'research', label: 'Research' }, { value: 'industry', label: 'Industry' }, { value: 'teaching', label: 'Teaching' }]} />
            <Field label="Start Date (YYYY-MM)" value={form.startDate} onChange={v => setForm(p => ({ ...p, startDate: v }))} />
            <Field label="End Date (YYYY-MM or Present)" value={form.endDate as string} onChange={v => setForm(p => ({ ...p, endDate: v }))} />
            <div className="sm:col-span-2"><Field label="Description (one bullet per line)" value={form.description.join('\n')} onChange={v => setForm(p => ({ ...p, description: v.split('\n').map(l => l.trim()).filter(Boolean) }))} rows={4} /></div>
            <div className="sm:col-span-2"><Field label="Technologies (comma-separated)" value={(form.technologies || []).join(', ')} onChange={v => setForm(p => ({ ...p, technologies: v.split(',').map(t => t.trim()).filter(Boolean) }))} /></div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => { setShowAdd(false); setEditingId(null); }} className="btn-outline text-xs py-2 px-3"><X size={14} /></button>
            <button onClick={save} className="btn-gold text-xs py-2 px-3"><Check size={14} /> Save</button>
          </div>
        </motion.div>
      )}
      <div className="space-y-3">
        {experiences.map(exp => (
          <div key={exp.id} className="glass-card rounded-xl p-4 flex items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <span className={exp.type === 'research' ? 'research-badge' : exp.type === 'teaching' ? 'tag' : 'industry-badge'}>{exp.type}</span>
              <h4 className="text-white font-medium text-sm mt-1">{exp.role}</h4>
              <p className="text-slate-500 text-xs">{exp.organization} · {exp.startDate} – {exp.endDate}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => startEdit(exp)} className="p-2 rounded-lg bg-amber-400/10 text-amber-400 hover:bg-amber-400/20"><Pencil size={13} /></button>
              <button onClick={() => deleteExperience(exp.id)} className="p-2 rounded-lg bg-rose-400/10 text-rose-400 hover:bg-rose-400/20"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Publications Section ─────────────────────────────────────────────────────
function PublicationsSection() {
  const { publications, addPublication, updatePublication, deletePublication } = usePortfolioStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const blank: Omit<Publication, 'id'> = { title: '', venue: '', year: 2024, authors: [], type: 'conference', abstract: '', link: '' };
  const [form, setForm] = useState<Omit<Publication, 'id'>>(blank);

  const save = () => {
    if (editingId) { updatePublication(editingId, form); setEditingId(null); }
    else { addPublication({ id: Date.now().toString(), ...form }); setShowAdd(false); }
    setForm(blank);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Publications</h2>
        <button onClick={() => { setShowAdd(true); setEditingId(null); setForm(blank); }} className="btn-gold text-xs py-2 px-3"><Plus size={14} /> Add</button>
      </div>
      {(showAdd || editingId) && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 mb-6 border border-amber-400/20">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2"><Field label="Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} /></div>
            <Field label="Venue/Conference" value={form.venue} onChange={v => setForm(p => ({ ...p, venue: v }))} />
            <Field label="Year" value={String(form.year)} onChange={v => setForm(p => ({ ...p, year: parseInt(v) || 2024 }))} type="number" />
            <Field label="Authors (comma-separated)" value={form.authors.join(', ')} onChange={v => setForm(p => ({ ...p, authors: v.split(',').map(a => a.trim()) }))} />
            <SelectField label="Type" value={form.type} onChange={v => setForm(p => ({ ...p, type: v as any }))} options={[{ value: 'conference', label: 'Conference' }, { value: 'workshop', label: 'Workshop' }, { value: 'journal', label: 'Journal' }]} />
            <div className="sm:col-span-2"><Field label="Abstract" value={form.abstract || ''} onChange={v => setForm(p => ({ ...p, abstract: v }))} rows={3} /></div>
            <Field label="Link (optional)" value={form.link || ''} onChange={v => setForm(p => ({ ...p, link: v }))} />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => { setShowAdd(false); setEditingId(null); }} className="btn-outline text-xs py-2 px-3"><X size={14} /></button>
            <button onClick={save} className="btn-gold text-xs py-2 px-3"><Check size={14} /> Save</button>
          </div>
        </motion.div>
      )}
      <div className="space-y-3">
        {publications.map(pub => (
          <div key={pub.id} className="glass-card rounded-xl p-4 flex items-start justify-between gap-4">
            <div className="flex-1">
              <span className="tag">{pub.type}</span>
              <h4 className="text-white font-medium text-sm mt-1 line-clamp-1">{pub.title}</h4>
              <p className="text-slate-500 text-xs">{pub.venue} · {pub.year}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setForm({ title: pub.title, venue: pub.venue, year: pub.year, authors: pub.authors, type: pub.type, abstract: pub.abstract || '', link: pub.link || '' }); setEditingId(pub.id); setShowAdd(false); }} className="p-2 rounded-lg bg-amber-400/10 text-amber-400 hover:bg-amber-400/20"><Pencil size={13} /></button>
              <button onClick={() => deletePublication(pub.id)} className="p-2 rounded-lg bg-rose-400/10 text-rose-400 hover:bg-rose-400/20"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Certificates Section ─────────────────────────────────────────────────────
function CertificatesSection() {
  const { certificates, addCertificate, updateCertificate, deleteCertificate } = usePortfolioStore();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showAdd, setShowAdd] = useState(false);
  const blank: Omit<Certificate, 'id'> = { title: '', issuer: '', year: 2024, category: 'other' };
  const [form, setForm] = useState<Omit<Certificate, 'id'>>(blank);

  const save = () => {
    if (editingId) { updateCertificate(editingId, form); setEditingId(null); }
    else { addCertificate({ id: Date.now().toString(), ...form }); setShowAdd(false); }
    setForm(blank);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Certificates</h2>
        <button onClick={() => { setShowAdd(true); setEditingId(null); setForm(blank); }} className="btn-gold text-xs py-2 px-3"><Plus size={14} /> Add</button>
      </div>
      {(showAdd || editingId) && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 mb-6 border border-amber-400/20">
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2"><Field label="Certificate Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} /></div>
            <Field label="Issuer" value={form.issuer} onChange={v => setForm(p => ({ ...p, issuer: v }))} />
            <Field label="Year" value={String(form.year)} onChange={v => setForm(p => ({ ...p, year: parseInt(v) || 2024 }))} type="number" />
            <SelectField label="Category" value={form.category} onChange={v => setForm(p => ({ ...p, category: v as any }))} options={[{ value: 'hpc', label: 'HPC' }, { value: 'cloud', label: 'Cloud' }, { value: 'ai', label: 'AI' }, { value: 'data', label: 'Data' }, { value: 'other', label: 'Other' }]} />
            <Field label="Link (optional)" value={form.link || ''} onChange={v => setForm(p => ({ ...p, link: v }))} />
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => { setShowAdd(false); setEditingId(null); }} className="btn-outline text-xs py-2 px-3"><X size={14} /></button>
            <button onClick={save} className="btn-gold text-xs py-2 px-3"><Check size={14} /> Save</button>
          </div>
        </motion.div>
      )}
      <div className="space-y-3">
        {certificates.map(cert => (
          <div key={cert.id} className="glass-card rounded-xl p-4 flex items-center justify-between gap-4">
            <div>
              <span className="tag">{cert.category}</span>
              <h4 className="text-white font-medium text-sm mt-1">{cert.title}</h4>
              <p className="text-slate-500 text-xs">{cert.issuer} · {cert.year}</p>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setForm({ title: cert.title, issuer: cert.issuer, year: cert.year, category: cert.category, link: cert.link }); setEditingId(cert.id); setShowAdd(false); }} className="p-2 rounded-lg bg-amber-400/10 text-amber-400 hover:bg-amber-400/20"><Pencil size={13} /></button>
              <button onClick={() => deleteCertificate(cert.id)} className="p-2 rounded-lg bg-rose-400/10 text-rose-400 hover:bg-rose-400/20"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Skills Section ───────────────────────────────────────────────────────────
function SkillsSection() {
  const { skills, addSkill, updateSkill, deleteSkill } = usePortfolioStore();
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const blank: Omit<Skill, 'id'> = { name: '', category: 'programming', level: 3 };
  const [form, setForm] = useState<Omit<Skill, 'id'>>(blank);

  const save = () => {
    if (editingId) { updateSkill(editingId, form); setEditingId(null); }
    else { addSkill({ id: Date.now().toString(), ...form }); setShowAdd(false); }
    setForm(blank);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Skills</h2>
        <button onClick={() => { setShowAdd(true); setEditingId(null); setForm(blank); }} className="btn-gold text-xs py-2 px-3"><Plus size={14} /> Add</button>
      </div>
      {(showAdd || editingId) && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 mb-6 border border-amber-400/20">
          <div className="grid sm:grid-cols-3 gap-4">
            <Field label="Skill Name" value={form.name} onChange={v => setForm(p => ({ ...p, name: v }))} />
            <SelectField label="Category" value={form.category} onChange={v => setForm(p => ({ ...p, category: v as any }))} options={[{ value: 'hpc', label: 'HPC' }, { value: 'programming', label: 'Programming' }, { value: 'parallel', label: 'Parallel' }, { value: 'ml', label: 'ML' }, { value: 'data', label: 'Data' }, { value: 'tools', label: 'Tools' }]} />
            <div>
              <label className="block text-xs text-slate-400 uppercase tracking-widest mb-1">Level (1-5)</label>
              <input type="range" min={1} max={5} value={form.level} onChange={e => setForm(p => ({ ...p, level: parseInt(e.target.value) }))} className="w-full accent-amber-400" />
              <div className="text-xs text-amber-400 text-center">{form.level}/5</div>
            </div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => { setShowAdd(false); setEditingId(null); }} className="btn-outline text-xs py-2 px-3"><X size={14} /></button>
            <button onClick={save} className="btn-gold text-xs py-2 px-3"><Check size={14} /> Save</button>
          </div>
        </motion.div>
      )}
      <div className="space-y-2">
        {skills.map(s => (
          <div key={s.id} className="glass-card rounded-xl p-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="tag">{s.category}</span>
              <span className="text-white text-sm">{s.name}</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-0.5">{[1,2,3,4,5].map(d => <div key={d} className={`w-2 h-2 rounded-full ${d <= s.level ? 'bg-amber-400' : 'bg-white/10'}`} />)}</div>
              <button onClick={() => { setForm({ name: s.name, category: s.category, level: s.level }); setEditingId(s.id); setShowAdd(false); }} className="p-1.5 rounded-lg bg-amber-400/10 text-amber-400 hover:bg-amber-400/20"><Pencil size={12} /></button>
              <button onClick={() => deleteSkill(s.id)} className="p-1.5 rounded-lg bg-rose-400/10 text-rose-400 hover:bg-rose-400/20"><Trash2 size={12} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Achievements Section ─────────────────────────────────────────────────────
function AchievementsSection() {
  const { achievements, addAchievement, updateAchievement, deleteAchievement } = usePortfolioStore();
  const [showAdd, setShowAdd] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const blank: Omit<Achievement, 'id'> = { title: '', description: '', year: 2024, icon: '🏆' };
  const [form, setForm] = useState<Omit<Achievement, 'id'>>(blank);

  const save = () => {
    if (editingId) { updateAchievement(editingId, form); setEditingId(null); }
    else { addAchievement({ id: Date.now().toString(), ...form }); setShowAdd(false); }
    setForm(blank);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>Achievements</h2>
        <button onClick={() => { setShowAdd(true); setEditingId(null); setForm(blank); }} className="btn-gold text-xs py-2 px-3"><Plus size={14} /> Add</button>
      </div>
      {(showAdd || editingId) && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="glass-card rounded-xl p-5 mb-6 border border-amber-400/20">
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Title" value={form.title} onChange={v => setForm(p => ({ ...p, title: v }))} />
            <Field label="Icon (emoji)" value={form.icon || '🏆'} onChange={v => setForm(p => ({ ...p, icon: v }))} />
            <Field label="Year" value={String(form.year)} onChange={v => setForm(p => ({ ...p, year: parseInt(v) || 2024 }))} type="number" />
            <div className="sm:col-span-2"><Field label="Description" value={form.description} onChange={v => setForm(p => ({ ...p, description: v }))} rows={2} /></div>
          </div>
          <div className="flex justify-end gap-2 mt-4">
            <button onClick={() => { setShowAdd(false); setEditingId(null); }} className="btn-outline text-xs py-2 px-3"><X size={14} /></button>
            <button onClick={save} className="btn-gold text-xs py-2 px-3"><Check size={14} /> Save</button>
          </div>
        </motion.div>
      )}
      <div className="space-y-3">
        {achievements.map(a => (
          <div key={a.id} className="glass-card rounded-xl p-4 flex items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="text-2xl">{a.icon}</span>
              <div>
                <h4 className="text-white font-medium text-sm">{a.title}</h4>
                <p className="text-slate-500 text-xs mt-0.5">{a.description.slice(0, 80)}...</p>
                <span className="text-xs text-amber-400">{a.year}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => { setForm({ title: a.title, description: a.description, year: a.year, icon: a.icon }); setEditingId(a.id); setShowAdd(false); }} className="p-2 rounded-lg bg-amber-400/10 text-amber-400 hover:bg-amber-400/20"><Pencil size={13} /></button>
              <button onClick={() => deleteAchievement(a.id)} className="p-2 rounded-lg bg-rose-400/10 text-rose-400 hover:bg-rose-400/20"><Trash2 size={13} /></button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Messages Section ─────────────────────────────────────────────────────────
function MessagesSection() {
  const { messages, markMessageRead, deleteMessage } = usePortfolioStore();
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-white" style={{ fontFamily: 'Playfair Display' }}>
          Messages <span className="text-sm text-amber-400 font-normal ml-2">({messages.filter(m => !m.read).length} unread)</span>
        </h2>
      </div>
      {messages.length === 0 && <p className="text-slate-500 text-sm">No messages yet.</p>}
      <div className="space-y-3">
        {[...messages].reverse().map(msg => (
          <div key={msg.id} className={`glass-card rounded-xl overflow-hidden border ${!msg.read ? 'border-amber-400/20' : 'border-white/5'}`}>
            <div className="p-4 flex items-center justify-between gap-4 cursor-pointer" onClick={() => { setExpanded(expanded === msg.id ? null : msg.id); if (!msg.read) markMessageRead(msg.id); }}>
              <div className="flex items-center gap-3">
                {!msg.read && <div className="w-2 h-2 rounded-full bg-amber-400 flex-shrink-0" />}
                <div>
                  <h4 className="text-white font-medium text-sm">{msg.name} <span className="text-slate-500 font-normal">— {msg.subject}</span></h4>
                  <p className="text-slate-500 text-xs">{msg.email} · {new Date(msg.createdAt).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={(e) => { e.stopPropagation(); deleteMessage(msg.id); }} className="p-2 rounded-lg bg-rose-400/10 text-rose-400 hover:bg-rose-400/20"><Trash2 size={13} /></button>
                {expanded === msg.id ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
              </div>
            </div>
            {expanded === msg.id && (
              <div className="px-4 pb-4 border-t border-white/5 pt-3">
                <p className="text-slate-300 text-sm leading-relaxed">{msg.message}</p>
                <a href={`mailto:${msg.email}?subject=Re: ${msg.subject}`} className="btn-gold text-xs py-2 px-3 mt-3 inline-flex">Reply via Email</a>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Dashboard ───────────────────────────────────────────────────────────
export default function AdminDashboard() {
  const [activeSection, setActiveSection] = useState<Section>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { logoutAdmin, messages } = usePortfolioStore();
  const navigate = useNavigate();

  const handleLogout = () => { logoutAdmin(); navigate('/admin'); };

  const unread = messages.filter(m => !m.read).length;

  const sectionComponents: Record<Section, React.ReactNode> = {
    overview: <OverviewSection />,
    projects: <ProjectsSection />,
    experiences: <ExperienceSection />,
    publications: <PublicationsSection />,
    certificates: <CertificatesSection />,
    skills: <SkillsSection />,
    achievements: <AchievementsSection />,
    messages: <MessagesSection />,
  };

  return (
    <div className="min-h-screen bg-[#0a0a0f] flex">
      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-[#0d0d15] border-r border-white/5 flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        {/* Logo */}
        <div className="p-5 border-b border-white/5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg gold-gradient flex items-center justify-center font-bold text-sm text-black">AZ</div>
            <div>
              <div className="text-white font-semibold text-sm">Admin Panel</div>
              <div className="text-amber-400 text-xs">Portfolio Manager</div>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {navItems.map(item => (
            <button
              key={item.key}
              onClick={() => { setActiveSection(item.key); setSidebarOpen(false); }}
              className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeSection === item.key ? 'bg-amber-400/10 text-amber-400' : 'text-slate-400 hover:text-amber-400 hover:bg-amber-400/5'
              }`}
            >
              <div className="flex items-center gap-3">
                <item.icon size={16} />
                {item.label}
              </div>
              {item.key === 'messages' && unread > 0 && (
                <span className="w-5 h-5 rounded-full bg-amber-400 text-black text-xs font-bold flex items-center justify-center">{unread}</span>
              )}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="p-4 border-t border-white/5 space-y-2">
          <a href="/" className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-slate-400 hover:text-amber-400 hover:bg-amber-400/5 transition-all">
            <LayoutDashboard size={15} /> View Portfolio
          </a>
          <button onClick={handleLogout} className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-rose-400 hover:bg-rose-400/10 transition-all">
            <LogOut size={15} /> Logout
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main content */}
      <main className="flex-1 lg:ml-64 min-h-screen">
        {/* Top bar */}
        <div className="sticky top-0 z-20 bg-[#0a0a0f]/90 backdrop-blur border-b border-white/5 px-4 sm:px-6 py-4 flex items-center gap-4">
          <button onClick={() => setSidebarOpen(true)} className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-amber-400 hover:bg-amber-400/10">
            <LayoutDashboard size={18} />
          </button>
          <h1 className="text-white font-semibold capitalize">{activeSection}</h1>
          <div className="ml-auto flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-slate-500">Admin</span>
          </div>
        </div>

        {/* Section content */}
        <div className="p-4 sm:p-6 max-w-4xl">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {sectionComponents[activeSection]}
          </motion.div>
        </div>
      </main>
    </div>
  );
}

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type {
  Project, Publication, Experience, Education,
  Certificate, Skill, Achievement, ContactMessage
} from '../types';
import {
  projects as initialProjects,
  publications as initialPublications,
  experiences as initialExperiences,
  education as initialEducation,
  certificates as initialCertificates,
  skills as initialSkills,
  achievements as initialAchievements
} from '../data/portfolio';

interface PortfolioState {
  projects: Project[];
  publications: Publication[];
  experiences: Experience[];
  education: Education[];
  certificates: Certificate[];
  skills: Skill[];
  achievements: Achievement[];
  messages: ContactMessage[];
  isAdminAuthenticated: boolean;

  // Auth
  loginAdmin: (password: string) => boolean;
  logoutAdmin: () => void;

  // Projects CRUD
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  deleteProject: (id: string) => void;

  // Publications CRUD
  addPublication: (pub: Publication) => void;
  updatePublication: (id: string, pub: Partial<Publication>) => void;
  deletePublication: (id: string) => void;

  // Experience CRUD
  addExperience: (exp: Experience) => void;
  updateExperience: (id: string, exp: Partial<Experience>) => void;
  deleteExperience: (id: string) => void;

  // Education CRUD
  addEducation: (edu: Education) => void;
  updateEducation: (id: string, edu: Partial<Education>) => void;
  deleteEducation: (id: string) => void;

  // Certificates CRUD
  addCertificate: (cert: Certificate) => void;
  updateCertificate: (id: string, cert: Partial<Certificate>) => void;
  deleteCertificate: (id: string) => void;

  // Skills CRUD
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  deleteSkill: (id: string) => void;

  // Achievements CRUD
  addAchievement: (ach: Achievement) => void;
  updateAchievement: (id: string, ach: Partial<Achievement>) => void;
  deleteAchievement: (id: string) => void;

  // Messages
  addMessage: (msg: ContactMessage) => void;
  markMessageRead: (id: string) => void;
  deleteMessage: (id: string) => void;
}

const ADMIN_PASSWORD = 'AymanAdmin2025!';

export const usePortfolioStore = create<PortfolioState>()(
  persist(
    (set) => ({
      projects: initialProjects,
      publications: initialPublications,
      experiences: initialExperiences,
      education: initialEducation,
      certificates: initialCertificates,
      skills: initialSkills,
      achievements: initialAchievements,
      messages: [],
      isAdminAuthenticated: false,

      loginAdmin: (password: string) => {
        if (password === ADMIN_PASSWORD) {
          set({ isAdminAuthenticated: true });
          return true;
        }
        return false;
      },
      logoutAdmin: () => set({ isAdminAuthenticated: false }),

      // Projects
      addProject: (project) => set((s) => ({ projects: [...s.projects, project] })),
      updateProject: (id, project) =>
        set((s) => ({ projects: s.projects.map((p) => (p.id === id ? { ...p, ...project } : p)) })),
      deleteProject: (id) => set((s) => ({ projects: s.projects.filter((p) => p.id !== id) })),

      // Publications
      addPublication: (pub) => set((s) => ({ publications: [...s.publications, pub] })),
      updatePublication: (id, pub) =>
        set((s) => ({ publications: s.publications.map((p) => (p.id === id ? { ...p, ...pub } : p)) })),
      deletePublication: (id) => set((s) => ({ publications: s.publications.filter((p) => p.id !== id) })),

      // Experience
      addExperience: (exp) => set((s) => ({ experiences: [...s.experiences, exp] })),
      updateExperience: (id, exp) =>
        set((s) => ({ experiences: s.experiences.map((e) => (e.id === id ? { ...e, ...exp } : e)) })),
      deleteExperience: (id) => set((s) => ({ experiences: s.experiences.filter((e) => e.id !== id) })),

      // Education
      addEducation: (edu) => set((s) => ({ education: [...s.education, edu] })),
      updateEducation: (id, edu) =>
        set((s) => ({ education: s.education.map((e) => (e.id === id ? { ...e, ...edu } : e)) })),
      deleteEducation: (id) => set((s) => ({ education: s.education.filter((e) => e.id !== id) })),

      // Certificates
      addCertificate: (cert) => set((s) => ({ certificates: [...s.certificates, cert] })),
      updateCertificate: (id, cert) =>
        set((s) => ({ certificates: s.certificates.map((c) => (c.id === id ? { ...c, ...cert } : c)) })),
      deleteCertificate: (id) => set((s) => ({ certificates: s.certificates.filter((c) => c.id !== id) })),

      // Skills
      addSkill: (skill) => set((s) => ({ skills: [...s.skills, skill] })),
      updateSkill: (id, skill) =>
        set((s) => ({ skills: s.skills.map((sk) => (sk.id === id ? { ...sk, ...skill } : sk)) })),
      deleteSkill: (id) => set((s) => ({ skills: s.skills.filter((sk) => sk.id !== id) })),

      // Achievements
      addAchievement: (ach) => set((s) => ({ achievements: [...s.achievements, ach] })),
      updateAchievement: (id, ach) =>
        set((s) => ({ achievements: s.achievements.map((a) => (a.id === id ? { ...a, ...ach } : a)) })),
      deleteAchievement: (id) => set((s) => ({ achievements: s.achievements.filter((a) => a.id !== id) })),

      // Messages
      addMessage: (msg) => set((s) => ({ messages: [...s.messages, msg] })),
      markMessageRead: (id) =>
        set((s) => ({ messages: s.messages.map((m) => (m.id === id ? { ...m, read: true } : m)) })),
      deleteMessage: (id) => set((s) => ({ messages: s.messages.filter((m) => m.id !== id) })),
    }),
    {
      name: 'portfolio-storage',
      partialize: (state) => ({
        projects: state.projects,
        publications: state.publications,
        experiences: state.experiences,
        education: state.education,
        certificates: state.certificates,
        skills: state.skills,
        achievements: state.achievements,
        messages: state.messages,
      }),
    }
  )
);

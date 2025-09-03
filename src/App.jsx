import React, { useState } from 'react';
import { Moon, Sun, Mail, MapPin, Linkedin, Github, Download } from 'lucide-react';
import { motion } from 'framer-motion';
import './App.css';
import photo from './components/photo.jpg';

const Badge = ({ children }) => (
  <span className="inline-block text-xs font-medium px-2 py-1 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100">
    {children}
  </span>
);

const Section = ({ id, title, children }) => (
  <section id={id} className="mb-10">
    <h2 className="text-2xl font-semibold mb-4">{title}</h2>
    {children}
  </section>
);

export default function App() {
  const [dark, setDark] = useState(false);

  const profile = {
    name: 'Gurpreet Singh',
    role: 'BCA Student • Aspiring AI / Full-Stack Developer',
    location: 'West Delhi, India',
    email: 'gurpreetsinghsahni2005@gmail.com',
    linkedin: 'https://www.linkedin.com/in/gurpreet-singh-205a631b4',
    github: 'https://github.com/Gurpreet-Singh-codes',
    summary:
      "I build clean, maintainable web apps and I love learning new AI tools. Currently pursuing BCA and preparing for a Master's abroad in AI/Tech. I'm focused on growth—technical skills, design sense and personal discipline.",
    photo: photo,
  };

  const education = [
    {
      degree: 'BCA (Bachelor of Computer Applications) ',
      inst: 'Maharaja Surajmal Institute, Delhi',
      duration: '2023 - 2026',
    },
    {
      degree: 'Senior Secondary (12th)',
      inst: 'Gurusharan Convent School, Delhi',
      duration: '2023',
    },
  ];

  const skills = {
    Programming: ['Java', 'Python', 'ReactJS', 'AI fundamentals'],
    Web: ['React', 'TailwindCSS', 'HTML', 'CSS', 'REST APIs'],
    Tools: ['Git', 'VSCode', 'Figma', 'Recharts'],
  };

  const projects = [
    {
      name: 'Tic Tac Toe AI',
      desc: 'An AI-powered Tic Tac Toe game where the computer uses minimax algorithm to play optimally against the user.',
      link: 'https://github.com/Gurpreet0110/CODSOFT/blob/7881e8ce96ff9a7878c280fe6287454268b5bc97/tictactoe/tictactoe.py#L3'

    },
    {
      name: 'Recommendation System',
      desc: 'Built a content-based and collaborative filtering recommendation engine to suggest items based on user behavior.',
      link: 'https://github.com/Gurpreet-Singh-codes/CODSOFT/blob/7881e8ce96ff9a7878c280fe6287454268b5bc97/recommemdationsystm/recommensys.py',
    },
  ];
 const handlePrint = () => window.print();

  return (
    <div className={dark ? 'dark' : ''}>
      <div className="min-h-screen bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 transition-colors">
        <div className="max-w-3xl mx-auto px-6 py-10">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold">Resume</h1>
            <div className="flex gap-3">
              <button
                onClick={() => setDark(!dark)}
                className="p-2 rounded-lg bg-slate-200 dark:bg-slate-700"
              >
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </button>
              <button
                onClick={handlePrint}
                className="p-2 rounded-lg bg-slate-200 dark:bg-slate-700"
              >
                <Download size={18} />
              </button>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="flex items-center gap-6">
              {profile.photo && (
                <img
                  src={profile.photo}
                  alt="Profile"
                  className="w-28 h-28 rounded-full object-cover border-4 border-slate-300 dark:border-slate-700"
                />
              )}
              <div>
                <h2 className="text-2xl font-bold">{profile.name}</h2>
                <p className="text-lg text-slate-600 dark:text-slate-300">{profile.role}</p>
                <div className="flex flex-wrap gap-4 mt-3 text-sm text-slate-600 dark:text-slate-300">
                  <span className="flex items-center gap-1">
                    <MapPin size={14} /> {profile.location}
                  </span>
                  <a href={`mailto:${profile.email}`} className="flex items-center gap-1">
                    <Mail size={14} /> {profile.email}
                  </a>
                  <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1">
                    <Linkedin size={14} /> LinkedIn
                  </a>
                  <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1">
                    <Github size={14} /> GitHub
                  </a>
                </div>
              </div>
            </div>
            <p className="mt-6 text-slate-700 dark:text-slate-300 leading-relaxed">{profile.summary}</p>
          </motion.div>

          <Section id="education" title="Education">
            {education.map((edu, idx) => (
              <div key={idx} className="mb-4">
                <p className="font-medium">{edu.degree}</p>
                <p className="text-sm text-slate-600 dark:text-slate-400">
                  {edu.inst} • {edu.duration}
                </p>
              </div>
            ))}
          </Section>

          <Section id="skills" title="Skills">
            <div className="flex flex-col gap-6">
              {Object.entries(skills).map(([category, items]) => (
                <div key={category}>
                  <p className="font-medium mb-2">{category}</p>
                  <div className="flex flex-wrap gap-3">
                    {items.map((item, idx) => (
                      <Badge key={idx}>{item}</Badge>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="projects" title="Projects">
            <div className="space-y-6">
              {projects.map((proj, idx) => (
                <div key={idx}>
                  <a href={proj.link} className="text-lg font-medium hover:underline">
                    {proj.name}
                  </a>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{proj.desc}</p>
                </div>
              ))}
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}
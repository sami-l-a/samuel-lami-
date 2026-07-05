import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Terminal, 
  FileCode, 
  Code2, 
  FileText, 
  FolderClosed, 
  GraduationCap, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  Download, 
  ExternalLink, 
  MapPin, 
  Calendar, 
  Briefcase, 
  ChevronRight, 
  GitBranch,
  ArrowUpRight
} from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, EXPERIENCES, EDUCATION } from './data';
import TerminalSimulator from './components/TerminalSimulator';
import InteractiveSkills from './components/InteractiveSkills';
import ContactForm from './components/ContactForm';
import { TabId } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('hero');

  // Sync active tab with scroll position
  useEffect(() => {
    const sections: TabId[] = ['hero', 'about', 'skills', 'experience', 'projects', 'contact'];
    
    const observers = sections.map((id) => {
      const el = document.getElementById(id);
      if (!el) return null;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveTab(id);
          }
        },
        { 
          threshold: 0.15,
          rootMargin: '-100px 0px -50% 0px' 
        }
      );
      observer.observe(el);
      return { observer, el };
    });

    return () => {
      observers.forEach((obs) => {
        if (obs) obs.observer.unobserve(obs.el);
      });
    };
  }, []);

  const handleTabClick = (id: TabId) => {
    setActiveTab(id);
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of sticky nav bar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const tabsConfig = [
    { id: 'hero' as TabId, name: 'hero.tsx', icon: <Terminal className="w-4 h-4 text-[#7CD68C]" /> },
    { id: 'about' as TabId, name: 'about.md', icon: <FileText className="w-4 h-4 text-[#56D8C4]" /> },
    { id: 'skills' as TabId, name: 'skills.json', icon: <Code2 className="w-4 h-4 text-[#FFB020]" /> },
    { id: 'experience' as TabId, name: 'experience.log', icon: <FileText className="w-4 h-4 text-[#E8735A]" /> },
    { id: 'projects' as TabId, name: 'projects/', icon: <FolderClosed className="w-4 h-4 text-[#8FA0B8]" /> },
    { id: 'contact' as TabId, name: 'contact.sh', icon: <Terminal className="w-4 h-4 text-[#56D8C4]" /> },
  ];

  return (
    <div className="min-h-screen bg-[#0B1220] text-[#E7ECF2] font-sans bg-grid-pattern selection:bg-[#FFB020] selection:text-[#0B1220]">
      
      {/* Visual background ambient glow highlights */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#56D8C4]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-[#FFB020]/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-[#E8735A]/3 rounded-full blur-3xl pointer-events-none" />

      {/* Editor top-bar layout */}
      <nav className="sticky top-0 z-50 bg-[#0B1220]/90 backdrop-blur-md border-b border-[#233248] select-none">
        <div className="max-w-[1000px] mx-auto px-4 flex items-center justify-between">
          <div className="flex items-stretch overflow-x-auto scrollbar-none">
            {tabsConfig.map((tab) => (
              <button
                key={tab.id}
                onClick={() => handleTabClick(tab.id)}
                className={`flex items-center gap-2 px-5 py-3.5 border-r border-[#1B2739] text-xs font-mono transition-all relative cursor-pointer group whitespace-nowrap ${
                  activeTab === tab.id 
                    ? 'text-[#FFB020] bg-[#0E1726]/80 border-b-2 border-b-[#FFB020]' 
                    : 'text-[#54637C] hover:text-[#E7ECF2] hover:bg-[#121D30]/30'
                }`}
              >
                {tab.icon}
                <span>{tab.name}</span>
                {activeTab === tab.id && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFB020] ml-0.5" />
                )}
              </button>
            ))}
          </div>

          {/* Git active branch visual cue */}
          <div className="hidden md:flex items-center gap-1.5 font-mono text-xs text-[#54637C] pr-2">
            <GitBranch className="w-3.5 h-3.5 text-[#7CD68C]" />
            <span>git:</span>
            <span className="text-[#8FA0B8]">main</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#7CD68C]" title="Clean repository status" />
          </div>
        </div>
      </nav>

      {/* Main Container */}
      <div className="max-w-[1000px] mx-auto px-6 space-y-24 py-12 pb-24">
        
        {/* HERO SECTION */}
        <section id="hero" className="scroll-mt-28">
          <div className="grid grid-cols-1 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <TerminalSimulator />
            </motion.div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#FFB020] tracking-wider">01 — intro</span>
              <div className="h-[1px] bg-[#233248] flex-grow"></div>
            </div>

            <div className="flex items-baseline gap-2">
              <h2 className="font-mono text-xl md:text-2xl font-bold">about</h2>
              <span className="font-mono text-sm text-[#54637C]">.md</span>
            </div>

            {/* Custom line-numbered IDE Markdown Viewer */}
            <div className="bg-[#121D30] border border-[#233248] rounded-xl overflow-hidden shadow-xl">
              <div className="px-4 py-2.5 bg-[#0E1726] border-b border-[#233248] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#54637C] uppercase tracking-wider">Markdown Editor — Read-only</span>
                <div className="flex gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-[#54637C]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#54637C]"></span>
                  <span className="w-2 h-2 rounded-full bg-[#54637C]"></span>
                </div>
              </div>

              <div className="flex font-mono text-sm leading-relaxed p-6 select-text overflow-x-auto">
                {/* Gutter Line Numbers */}
                <div className="text-[#1B2739] pr-6 border-r border-[#1B2739] text-right select-none space-y-1.5 font-medium hidden sm:block">
                  <div>1</div>
                  <div>2</div>
                  <div>3</div>
                  <div>4</div>
                  <div>5</div>
                  <div>6</div>
                  <div>7</div>
                  <div>8</div>
                  <div>9</div>
                  <div>10</div>
                  <div>11</div>
                </div>

                {/* Markdown Styled Text Content */}
                <div className="sm:pl-6 space-y-4 text-[#8FA0B8] font-sans">
                  <p className="font-mono text-base md:text-lg text-[#E7ECF2] font-semibold flex items-center gap-2">
                    <span className="text-[#FFB020]">#</span> Samuel Lami — Computer Science Graduate
                  </p>
                  <p className="font-mono text-sm text-[#56D8C4] font-medium">
                    <span className="text-[#E8735A]">##</span> Expected Graduation: 2026 @ Arsi University
                  </p>
                  <p className="leading-relaxed text-[#8FA0B8]">
                    I am a software engineer focused on full-stack technologies, particularly the <strong className="text-[#E7ECF2] font-semibold">MERN stack</strong> (MongoDB, Express, React, Node.js) and <strong className="text-[#E7ECF2] font-semibold">Python</strong> systems. My engineering passion lies in crafting durable, high-utility cloud architectures and tailoring data algorithms. I specialize in backend API construction, database design, and lightweight analytics integrations, such as content-based recommendation logic built using <strong className="text-[#E7ECF2] font-semibold">NumPy</strong>.
                  </p>
                  <p className="leading-relaxed text-[#8FA0B8]">
                    During my Software Engineering Internship at the <strong className="text-[#E7ECF2] font-semibold">Ethironics Institute of Robotics</strong>, I gained experience working directly with a multi-disciplinary robotics hardware and software engineering team. This allowed me to map clean REST web APIs to physical robot commands and establish standard team deployment workflows.
                  </p>
                  <p className="font-mono text-xs text-[#54637C] pt-2 border-t border-[#1B2739]">
                    * Focus: full-stack structures, backend microservices, data matching, database optimizations
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#FFB020] tracking-wider">02 — expertise</span>
              <div className="h-[1px] bg-[#233248] flex-grow"></div>
            </div>

            <div className="flex items-baseline gap-2">
              <h2 className="font-mono text-xl md:text-2xl font-bold">skills</h2>
              <span className="font-mono text-sm text-[#54637C]">.json</span>
            </div>

            <InteractiveSkills />
          </motion.div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section id="experience" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#FFB020] tracking-wider">03 — history</span>
              <div className="h-[1px] bg-[#233248] flex-grow"></div>
            </div>

            <div className="flex items-baseline gap-2">
              <h2 className="font-mono text-xl md:text-2xl font-bold">experience</h2>
              <span className="font-mono text-sm text-[#54637C]">.log</span>
            </div>

            {/* Custom Log-Themed Experience Timeline */}
            <div className="bg-[#121D30] border border-[#233248] rounded-xl overflow-hidden shadow-xl">
              <div className="px-4 py-2.5 bg-[#0E1726] border-b border-[#233248] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#54637C]">CONSOLE LOGGER — RECENT LOGS</span>
                <span className="text-[10px] font-mono text-[#7CD68C] px-1.5 py-0.5 rounded bg-[#7CD68C]/10 border border-[#7CD68C]/20">Active</span>
              </div>

              <div className="p-6 space-y-6">
                {EXPERIENCES.map((exp) => (
                  <div key={exp.id} className="relative pl-6 sm:pl-8 border-l border-[#233248]">
                    
                    {/* Timestamp Marker */}
                    <div className="absolute -left-1.5 top-1.5 w-3 h-3 rounded-full bg-[#7CD68C] border border-[#0B1220]" />

                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="text-base md:text-lg font-bold text-[#E7ECF2] font-mono">
                          {exp.role} <span className="text-[#56D8C4]">@ {exp.company}</span>
                        </h3>
                        <div className="flex items-center gap-1 text-xs font-mono text-[#54637C]">
                          <Calendar className="w-3.5 h-3.5" />
                          <span>{exp.duration}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 text-xs font-mono text-[#8FA0B8]">
                        <MapPin className="w-3.5 h-3.5 text-[#E8735A]" />
                        <span>{exp.location}</span>
                      </div>

                      <ul className="space-y-2.5 text-sm md:text-base text-[#8FA0B8] list-none pl-0">
                        {exp.points.map((pt, idx) => (
                          <li key={idx} className="flex gap-2.5 items-start">
                            <span className="font-mono text-xs text-[#7CD68C] pt-1 shrink-0">[LOG]</span>
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </section>

        {/* PROJECTS SECTION */}
        <section id="projects" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#FFB020] tracking-wider">04 — engineering</span>
              <div className="h-[1px] bg-[#233248] flex-grow"></div>
            </div>

            <div className="flex items-baseline gap-2">
              <h2 className="font-mono text-xl md:text-2xl font-bold">projects</h2>
              <span className="font-mono text-sm text-[#54637C]">/</span>
            </div>

            {/* Repos Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PROJECTS.map((project) => (
                <div 
                  key={project.id}
                  className="bg-[#121D30] border border-[#233248] rounded-xl overflow-hidden hover:border-[#56D8C4] hover:shadow-lg transition-all duration-300 flex flex-col group h-full"
                >
                  {/* Repo header */}
                  <div className="px-5 py-3 bg-[#0E1726]/80 border-b border-[#233248] flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FolderClosed className="w-4 h-4 text-[#8FA0B8] group-hover:text-[#56D8C4] transition-colors" />
                      <span className="font-mono text-xs text-[#8FA0B8]">repository.git</span>
                    </div>
                    <span className="font-mono text-[10px] text-[#FFB020] border border-[#FFB020]/30 px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                      {project.role}
                    </span>
                  </div>

                  {/* Repo details */}
                  <div className="p-5 flex-grow flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <h3 className="font-mono font-bold text-base text-[#E7ECF2] group-hover:text-[#56D8C4] transition-colors flex items-center gap-1.5">
                        {project.name}
                      </h3>
                      <p className="text-sm text-[#8FA0B8] leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="space-y-3 pt-2">
                      {/* Stack Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((st) => (
                          <span 
                            key={st}
                            className="text-[11px] font-mono bg-[#0B1220] text-[#8FA0B8] border border-[#1B2739] px-2 py-0.5 rounded"
                          >
                            {st}
                          </span>
                        ))}
                      </div>

                      {/* Repo Action Links */}
                      <div className="flex items-center gap-4 pt-1.5 border-t border-[#1B2739]/50 text-xs font-mono">
                        {project.githubUrl && (
                          <a 
                            href={project.githubUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-[#8FA0B8] hover:text-[#56D8C4] flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <Github className="w-3.5 h-3.5" />
                            <span>Source Code</span>
                          </a>
                        )}
                        {project.liveUrl && (
                          <a 
                            href={project.liveUrl} 
                            target="_blank" 
                            rel="noopener noreferrer" 
                            className="text-[#8FA0B8] hover:text-[#FFB020] flex items-center gap-1 hover:underline cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                            <span>Live Demo</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#FFB020] tracking-wider">05 — academics</span>
              <div className="h-[1px] bg-[#233248] flex-grow"></div>
            </div>

            <div className="flex items-baseline gap-2">
              <h2 className="font-mono text-xl md:text-2xl font-bold">education</h2>
              <span className="font-mono text-sm text-[#54637C]">.yml</span>
            </div>

            {/* YAML Rendered Card */}
            <div className="bg-[#121D30] border border-[#233248] rounded-xl overflow-hidden shadow-xl">
              <div className="px-4 py-2.5 bg-[#0E1726] border-b border-[#233248] flex items-center justify-between">
                <span className="font-mono text-[11px] text-[#54637C]">yaml-serializer — validation passed</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#7CD68C]" title="Status OK" />
              </div>

              <div className="p-6 grid grid-cols-1 md:grid-cols-12 gap-6">
                <div className="md:col-span-5 font-mono text-xs bg-[#0B1220] border border-[#1B2739] p-4 rounded-lg text-[#8FA0B8] leading-relaxed overflow-x-auto">
                  <div><span className="text-[#56D8C4]">degree</span>: <span className="text-[#FFB020]">"B.Sc. in Computer Science"</span></div>
                  <div><span className="text-[#56D8C4]">school</span>: <span className="text-[#FFB020]">"Arsi University"</span></div>
                  <div><span className="text-[#56D8C4]">expected_grad</span>: <span className="text-[#FFB020]">"2026"</span></div>
                  <div><span className="text-[#56D8C4]">location</span>: <span className="text-[#FFB020]">"Asella, Ethiopia"</span></div>
                  <div><span className="text-[#56D8C4]">coursework</span>:</div>
                  <div className="pl-4"><span className="text-[#E8735A]">-</span> "Database Systems"</div>
                  <div className="pl-4"><span className="text-[#E8735A]">-</span> "Algorithms &amp; Data"</div>
                  <div className="pl-4"><span className="text-[#E8735A]">-</span> "Software Engineering"</div>
                  <div className="pl-4"><span className="text-[#E8735A]">-</span> "Artificial Intelligence"</div>
                  <div className="pl-4"><span className="text-[#E8735A]">-</span> "Web Programming"</div>
                </div>

                <div className="md:col-span-7 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-lg text-[#E7ECF2]">Bachelor of Science in Computer Science</h3>
                    <p className="font-mono text-sm text-[#FFB020]">Arsi University</p>
                    <p className="text-sm text-[#8FA0B8] leading-relaxed">
                      Rigorous study covering core computational structures, database design optimization, clean coding standards, object-oriented paradigms, and complete full-stack engineering principles. Completed club activities and core projects supporting student volunteer structures.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-2">
                    {EDUCATION[0].courses?.map((course) => (
                      <span 
                        key={course}
                        className="text-xs font-mono bg-[#0E1726] border border-[#233248] text-[#56D8C4] px-2.5 py-1 rounded-md"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="scroll-mt-28">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-[#FFB020] tracking-wider">06 — dispatch</span>
              <div className="h-[1px] bg-[#233248] flex-grow"></div>
            </div>

            <div className="flex items-baseline gap-2">
              <h2 className="font-mono text-xl md:text-2xl font-bold">contact</h2>
              <span className="font-mono text-sm text-[#54637C]">.sh</span>
            </div>

            <ContactForm />
          </motion.div>
        </section>

      </div>

      {/* FOOTER */}
      <footer className="border-t border-[#1B2739] bg-[#0E1726]/40 py-16">
        <div className="max-w-[1000px] mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="space-y-4">
              <h3 className="font-mono font-bold text-2xl text-[#E7ECF2]">Let's build something.</h3>
              <p className="text-sm text-[#8FA0B8] leading-relaxed max-w-sm">
                Open to Software Engineering roles, backend development integrations, Python scripting architectures, or full-stack internships. Drop a line through the terminal script or get in touch directly!
              </p>
            </div>

            <div className="flex flex-col space-y-3 justify-center md:items-end">
              <div className="flex flex-wrap gap-3">
                <a 
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="p-3 bg-[#121D30] border border-[#233248] rounded-lg hover:border-[#FFB020] hover:text-[#FFB020] transition-all cursor-pointer flex items-center justify-center"
                  title="Send Email"
                >
                  <Mail className="w-5 h-5" />
                </a>
                <a 
                  href={`tel:${PERSONAL_INFO.tel}`}
                  className="p-3 bg-[#121D30] border border-[#233248] rounded-lg hover:border-[#56D8C4] hover:text-[#56D8C4] transition-all cursor-pointer flex items-center justify-center"
                  title="Call Phone"
                >
                  <Phone className="w-5 h-5" />
                </a>
                <a 
                  href={PERSONAL_INFO.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-[#121D30] border border-[#233248] rounded-lg hover:border-[#FFB020] hover:text-[#FFB020] transition-all cursor-pointer flex items-center justify-center"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a 
                  href={PERSONAL_INFO.githubUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="p-3 bg-[#121D30] border border-[#233248] rounded-lg hover:border-[#56D8C4] hover:text-[#56D8C4] transition-all cursor-pointer flex items-center justify-center"
                  title="GitHub Profile"
                >
                  <Github className="w-5 h-5" />
                </a>
              </div>

              <span className="font-mono text-xs text-[#54637C] block pt-1.5">
                tel: {PERSONAL_INFO.tel} | mail: {PERSONAL_INFO.email}
              </span>
            </div>
          </div>

          <div className="border-t border-[#1B2739]/50 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="font-mono text-xs text-[#54637C]">
              © {new Date().getFullYear()} Samuel Lami · All rights reserved.
            </span>
            <span className="font-mono text-[11px] text-[#54637C] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#7CD68C]" />
              compiled with React &amp; Tailwind CSS
            </span>
          </div>
        </div>
      </footer>

    </div>
  );
}

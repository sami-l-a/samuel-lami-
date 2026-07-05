import React, { useState, useRef, useEffect } from 'react';
import { PERSONAL_INFO, PROJECTS, SKILL_CATEGORIES, EXPERIENCES, EDUCATION } from '../data';
import { Terminal, CornerDownLeft, Sparkles, Shield, User, FolderGit2, BookOpen, Briefcase, Mail } from 'lucide-react';

interface TerminalLine {
  text: string;
  type: 'input' | 'output' | 'error' | 'success' | 'system';
}

export default function TerminalSimulator() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { text: 'samuel@arsi-university:~$ neofetch', type: 'input' },
    { text: 'Loading portfolio metadata...', type: 'system' },
    { text: '----------------------------------------', type: 'output' },
    { text: '   .---.         samuel@arsi-university', type: 'success' },
    { text: '  /     \\        ----------------------', type: 'success' },
    { text: '  \\.@-@./        OS: Arsi DevOS x86_64', type: 'success' },
    { text: '  /`\\_/`\\        Host: Arsi University 2026', type: 'success' },
    { text: ' //  _  \\\\       Kernel: Computer-Science-B.Sc', type: 'success' },
    { text: ' | \\     / |      Uptime: Graduate expected 2026', type: 'success' },
    { text: ' / \\_`---`_/ \\     Shell: zsh-react-terminal', type: 'success' },
    { text: ' \\___________/     Languages: JS, Python, Java, C++', type: 'success' },
    { text: '                  Theme: Cosmic Midnight Slate', type: 'success' },
    { text: '----------------------------------------', type: 'output' },
    { text: 'Welcome to Samuel\'s Interactive Terminal! Type "help" or click buttons below.', type: 'system' }
  ]);
  const [inputValue, setInputValue] = useState('');
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    const newHistory = [...history, { text: `samuel@arsi-university:~$ ${cmd}`, type: 'input' as const }];

    switch (trimmed) {
      case 'help':
        newHistory.push(
          { text: 'Available commands:', type: 'system' },
          { text: '  neofetch    - Show profile overview and ASCII avatar', type: 'output' },
          { text: '  about       - Read Samuel\'s bio', type: 'output' },
          { text: '  skills      - List programming languages & stacks', type: 'output' },
          { text: '  projects    - Show top engineering projects', type: 'output' },
          { text: '  experience  - View work experience logs', type: 'output' },
          { text: '  education   - View academic history', type: 'output' },
          { text: '  contact     - Display contact info & links', type: 'output' },
          { text: '  clear       - Clear the terminal screen', type: 'output' },
          { text: '  matrix      - Hack the planet (easter egg!)', type: 'success' }
        );
        break;

      case 'neofetch':
        newHistory.push(
          { text: '   .---.         samuel@arsi-university', type: 'success' },
          { text: '  /     \\        ----------------------', type: 'success' },
          { text: '  \\.@-@./        OS: Arsi DevOS x86_64', type: 'success' },
          { text: '  /`\\_/`\\        Host: Arsi University 2026', type: 'success' },
          { text: ' //  _  \\\\       Kernel: Computer-Science-B.Sc', type: 'success' },
          { text: ' | \\     / |      Uptime: Graduate expected 2026', type: 'success' },
          { text: ' / \\_`---`_/ \\     Shell: zsh-react-terminal', type: 'success' },
          { text: ' \\___________/     Languages: JS, Python, Java, C++', type: 'success' },
          { text: '                  Theme: Cosmic Midnight Slate', type: 'success' }
        );
        break;

      case 'about':
        newHistory.push(
          { text: '--- PROFILE BIO ---', type: 'system' },
          { text: PERSONAL_INFO.detailedBio, type: 'output' }
        );
        break;

      case 'skills':
        newHistory.push({ text: '--- TECH STACKS ---', type: 'system' });
        SKILL_CATEGORIES.forEach(cat => {
          newHistory.push({ text: `  ${cat.category.toUpperCase()}: ${cat.items.join(', ')}`, type: 'output' });
        });
        break;

      case 'projects':
        newHistory.push({ text: '--- ENGINEERING REPOS ---', type: 'system' });
        PROJECTS.forEach(p => {
          newHistory.push(
            { text: `‣ [${p.role.toUpperCase()}] ${p.name}`, type: 'success' },
            { text: `  Desc: ${p.description}`, type: 'output' },
            { text: `  Stack: ${p.stack.join(', ')}`, type: 'output' },
            { text: '------------------', type: 'output' }
          );
        });
        break;

      case 'experience':
        newHistory.push({ text: '--- WORK LOG ---', type: 'system' });
        EXPERIENCES.forEach(exp => {
          newHistory.push(
            { text: `${exp.role} @ ${exp.company}`, type: 'success' },
            { text: `  Duration: ${exp.duration} | Location: ${exp.location}`, type: 'output' },
            ...exp.points.map(pt => ({ text: `  • ${pt}`, type: 'output' as const }))
          );
        });
        break;

      case 'education':
        newHistory.push({ text: '--- ACADEMICS ---', type: 'system' });
        EDUCATION.forEach(edu => {
          newHistory.push(
            { text: `${edu.degree} — ${edu.school}`, type: 'success' },
            { text: `  Graduation: ${edu.year} | Location: ${edu.location}`, type: 'output' },
            { text: `  Core coursework: ${edu.courses?.join(', ')}`, type: 'output' }
          );
        });
        break;

      case 'contact':
        newHistory.push(
          { text: '--- CONTACT DETAILS ---', type: 'system' },
          { text: `  Email:    ${PERSONAL_INFO.email}`, type: 'success' },
          { text: `  Tel:      ${PERSONAL_INFO.tel}`, type: 'success' },
          { text: `  GitHub:   ${PERSONAL_INFO.githubUrl}`, type: 'output' },
          { text: `  LinkedIn: ${PERSONAL_INFO.linkedinUrl}`, type: 'output' }
        );
        break;

      case 'clear':
        setHistory([]);
        setInputValue('');
        return;

      case 'matrix':
        newHistory.push(
          { text: 'HACKING SYSTEM STATE...', type: 'red' },
          { text: '01001001 01001110 01010100 01000101 01010010 01001110 01010011 01001000 01001001 01010000', type: 'success' },
          { text: 'SYSTEM: SAMUEL LAMI HAS SECURED AN EXCELLENT ACADEMIC PROFILE', type: 'success' },
          { text: 'DECRYPTING CORRELATION MATRICES... RECOMMENDER READY!', type: 'success' }
        );
        break;

      default:
        newHistory.push({
          text: `Command not found: "${trimmed}". Type "help" for a list of available commands.`,
          type: 'error'
        });
        break;
    }

    setHistory(newHistory);
    setInputValue('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleCommand(inputValue);
  };

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const quickCommands = [
    { name: 'neofetch', icon: <Sparkles className="w-3.5 h-3.5" /> },
    { name: 'about', icon: <User className="w-3.5 h-3.5" /> },
    { name: 'skills', icon: <Shield className="w-3.5 h-3.5" /> },
    { name: 'projects', icon: <FolderGit2 className="w-3.5 h-3.5" /> },
    { name: 'experience', icon: <Briefcase className="w-3.5 h-3.5" /> },
    { name: 'education', icon: <BookOpen className="w-3.5 h-3.5" /> },
    { name: 'contact', icon: <Mail className="w-3.5 h-3.5" /> }
  ];

  return (
    <div 
      className="terminal bg-[#121D30] border border-[#233248] rounded-xl overflow-hidden shadow-2xl transition-all duration-300"
      onClick={focusInput}
    >
      {/* Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0E1726] border-b border-[#233248] select-none">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#E8735A]"></span>
          <span className="w-3 h-3 rounded-full bg-[#FFB020]"></span>
          <span className="w-3 h-3 rounded-full bg-[#7CD68C]"></span>
          <span className="ml-2 font-mono text-xs text-[#54637C] flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5 text-[#56D8C4]" />
            zsh — samuel@arsi-university (~/portfolio)
          </span>
        </div>
        <div className="text-[10px] font-mono text-[#54637C] bg-[#1B2739] px-2 py-0.5 rounded border border-[#233248]">
          interactive.sh
        </div>
      </div>

      {/* Terminal content area */}
      <div className="p-5 md:p-6 font-mono text-sm max-h-[480px] min-h-[360px] overflow-y-auto leading-relaxed text-[#E7ECF2] scrollbar-thin">
        {history.map((line, index) => (
          <div 
            key={index} 
            className={`mb-1.5 whitespace-pre-wrap ${
              line.type === 'input' ? 'text-[#E7ECF2]' :
              line.type === 'error' ? 'text-[#E8735A] font-medium' :
              line.type === 'success' ? 'text-[#7CD68C]' :
              line.type === 'system' ? 'text-[#56D8C4] font-medium' :
              'text-[#8FA0B8]'
            }`}
          >
            {line.text}
          </div>
        ))}
        
        {/* Active Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center mt-3">
          <span className="text-[#7CD68C] mr-2 shrink-0">samuel@arsi-university:~$</span>
          <div className="relative flex-grow flex items-center">
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="bg-transparent text-[#E7ECF2] focus:outline-none w-full border-none p-0 outline-none select-all"
              autoFocus
              autoCapitalize="off"
              autoComplete="off"
              spellCheck="false"
              placeholder="type help..."
            />
            <button 
              type="submit" 
              className="absolute right-0 hover:text-[#FFB020] text-[#54637C] transition-colors p-1"
              title="Execute command"
            >
              <CornerDownLeft className="w-4 h-4" />
            </button>
          </div>
        </form>
        <div ref={terminalEndRef} />
      </div>

      {/* Quick Interactive Command Buttons */}
      <div className="px-4 py-3 bg-[#0E1726] border-t border-[#233248] flex flex-wrap items-center gap-2 select-none">
        <span className="text-xs font-mono text-[#54637C] mr-1">Quick Actions:</span>
        {quickCommands.map((cmd) => (
          <button
            key={cmd.name}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleCommand(cmd.name);
            }}
            className="flex items-center gap-1 px-2.5 py-1 text-xs font-mono bg-[#121D30] text-[#8FA0B8] border border-[#233248] rounded hover:border-[#FFB020] hover:text-[#FFB020] active:scale-95 transition-all cursor-pointer"
          >
            {cmd.icon}
            {cmd.name}
          </button>
        ))}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setHistory([]);
          }}
          className="ml-auto px-2 py-1 text-xs font-mono bg-[#1B2739] text-[#54637C] hover:text-[#E8735A] rounded transition-colors cursor-pointer"
        >
          clear
        </button>
      </div>
    </div>
  );
}

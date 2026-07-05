import React, { useState } from 'react';
import { SKILL_CATEGORIES } from '../data';
import { Code, Check, Braces, Terminal } from 'lucide-react';

export default function InteractiveSkills() {
  const [activeTab, setActiveTab] = useState<'visual' | 'json'>('visual');
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Generate syntax-highlighted JSON output
  const generateJsonMarkup = () => {
    return (
      <pre className="font-mono text-xs md:text-sm leading-relaxed overflow-x-auto text-[#E7ECF2]">
        <span className="text-[#54637C]">{'{'}</span>
        {'\n'}
        {SKILL_CATEGORIES.map((cat, idx) => (
          <div key={cat.category} className="pl-6 select-all">
            <span className="text-[#56D8C4]">"{cat.category}"</span>
            <span className="text-[#54637C]">:</span>{' '}
            <span className="text-[#54637C]">[</span>
            {cat.items.map((item, itemIdx) => (
              <span key={item}>
                <span className="text-[#FFB020]">"{item}"</span>
                {itemIdx < cat.items.length - 1 ? <span className="text-[#54637C]">, </span> : ''}
              </span>
            ))}
            <span className="text-[#54637C]">]</span>
            {idx < SKILL_CATEGORIES.length - 1 ? <span className="text-[#54637C]">,</span> : ''}
          </div>
        ))}
        <span className="text-[#54637C]">{'}'}</span>
      </pre>
    );
  };

  return (
    <div className="bg-[#121D30] border border-[#233248] rounded-xl overflow-hidden shadow-xl transition-all duration-300">
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0E1726] border-b border-[#233248]">
        <div className="flex items-center gap-1.5 font-mono text-xs text-[#8FA0B8]">
          <Code className="w-3.5 h-3.5 text-[#FFB020]" />
          <span>skills.json</span>
        </div>
        <div className="flex bg-[#0B1220] p-1 rounded-md border border-[#1B2739]">
          <button
            onClick={() => setActiveTab('visual')}
            className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer ${
              activeTab === 'visual'
                ? 'bg-[#FFB020] text-[#0B1220] font-semibold'
                : 'text-[#8FA0B8] hover:text-[#E7ECF2]'
            }`}
          >
            Visual UI
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`px-3 py-1 rounded text-xs font-mono transition-all cursor-pointer ${
              activeTab === 'json'
                ? 'bg-[#FFB020] text-[#0B1220] font-semibold'
                : 'text-[#8FA0B8] hover:text-[#E7ECF2]'
            }`}
          >
            Raw JSON
          </button>
        </div>
      </div>

      {/* Main body */}
      <div className="p-6 min-h-[300px] flex flex-col justify-center">
        {activeTab === 'visual' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {SKILL_CATEGORIES.map((cat) => (
              <div 
                key={cat.category}
                className="p-4 bg-[#0E1726] border border-[#1B2739] rounded-lg hover:border-[#233248] transition-all"
              >
                <div className="flex items-center justify-between mb-3 border-b border-[#1B2739] pb-1.5">
                  <span className="font-mono text-xs font-semibold text-[#56D8C4] tracking-wider uppercase">
                    {cat.category.replace('_', ' ')}
                  </span>
                  <span className="text-[10px] font-mono text-[#54637C]">array[{cat.items.length}]</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {cat.items.map((item) => (
                    <div
                      key={item}
                      onMouseEnter={() => setHoveredSkill(item)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className="px-3 py-1.5 bg-[#121D30] border border-[#233248] rounded-md font-mono text-xs text-[#E7ECF2] hover:border-[#FFB020] hover:text-[#FFB020] transition-all cursor-help flex items-center gap-1.5 group select-none"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#7CD68C] group-hover:bg-[#FFB020] transition-colors"></span>
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-4 md:p-5 bg-[#0B1220] rounded-lg border border-[#1B2739] overflow-auto scrollbar-thin">
            {generateJsonMarkup()}
          </div>
        )}
      </div>

      {/* Bottom info bar */}
      <div className="px-4 py-2 bg-[#0E1726] border-t border-[#233248] flex items-center justify-between">
        <span className="text-[10px] font-mono text-[#54637C] flex items-center gap-1">
          <Braces className="w-3 h-3 text-[#56D8C4]" />
          Config active &amp; validated
        </span>
        {hoveredSkill && (
          <span className="text-[10px] font-mono text-[#FFB020] animate-pulse">
            Active: {hoveredSkill}
          </span>
        )}
      </div>
    </div>
  );
}

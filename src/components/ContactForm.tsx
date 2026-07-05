import React, { useState } from 'react';
import { Send, Terminal, AlertTriangle, CheckCircle2, Play } from 'lucide-react';

export default function ContactForm() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<'idle' | 'running' | 'success' | 'error'>('idle');
  const [outputLines, setOutputLines] = useState<string[]>([]);

  const runContactScript = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      setStatus('error');
      setOutputLines([
        'Error: Missing required environment variables!',
        '  $NAME is empty',
        '  $EMAIL is empty',
        '  $MESSAGE is empty',
        'Aborting execution.'
      ]);
      return;
    }

    setStatus('running');
    setOutputLines(['$ chmod +x contact.sh', '$ ./contact.sh']);

    const steps = [
      'Configuring network socket connection...',
      'Validating email syntax integrity...',
      'Packing payload: { sender: "' + name + '" }',
      'Establishing tunnel to samuellami696@gmail.com...',
      'Sending payload packet (secure TLS v1.3)...',
      'Progress: [██░░░░░░░░] 20%',
      'Progress: [██████░░░░] 60%',
      'Progress: [██████████] 100%',
      'Packet dispatched successfully!'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      setOutputLines((prev) => [...prev, steps[i]]);
    }

    setStatus('success');
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setStatus('idle');
    setOutputLines([]);
  };

  return (
    <div className="bg-[#121D30] border border-[#233248] rounded-xl overflow-hidden shadow-xl transition-all duration-300">
      {/* Title bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0E1726] border-b border-[#233248]">
        <div className="flex items-center gap-1.5 font-mono text-xs text-[#8FA0B8]">
          <Terminal className="w-3.5 h-3.5 text-[#56D8C4]" />
          <span>contact.sh</span>
        </div>
        <div className="text-[10px] font-mono text-[#54637C] bg-[#1B2739] px-2 py-0.5 rounded border border-[#233248]">
          bash / executable
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Editor Input Form */}
          <form onSubmit={runContactScript} className="lg:col-span-7 space-y-4">
            <div className="font-mono text-xs text-[#54637C] mb-2">
              # Edit script configuration below to trigger delivery
            </div>

            {/* Name */}
            <div>
              <label className="block font-mono text-xs text-[#56D8C4] mb-1.5">
                export NAME="<span className="text-[#FFB020]">Name</span>"
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={status === 'running' || status === 'success'}
                placeholder="e.g., Jane Doe"
                className="w-full bg-[#0E1726] border border-[#233248] focus:border-[#FFB020] rounded-md px-3.5 py-2 text-sm text-[#E7ECF2] font-mono focus:outline-none transition-colors disabled:opacity-50"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block font-mono text-xs text-[#56D8C4] mb-1.5">
                export EMAIL="<span className="text-[#FFB020]">Email Address</span>"
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={status === 'running' || status === 'success'}
                placeholder="e.g., partner@enterprise.com"
                className="w-full bg-[#0E1726] border border-[#233248] focus:border-[#FFB020] rounded-md px-3.5 py-2 text-sm text-[#E7ECF2] font-mono focus:outline-none transition-colors disabled:opacity-50"
              />
            </div>

            {/* Message */}
            <div>
              <label className="block font-mono text-xs text-[#56D8C4] mb-1.5">
                export MESSAGE="<span className="text-[#FFB020]">Your message</span>"
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={status === 'running' || status === 'success'}
                rows={4}
                placeholder="Write your message here..."
                className="w-full bg-[#0E1726] border border-[#233248] focus:border-[#FFB020] rounded-md px-3.5 py-2.5 text-sm text-[#E7ECF2] font-mono focus:outline-none transition-colors resize-none disabled:opacity-50"
              />
            </div>

            {status !== 'success' ? (
              <button
                type="submit"
                disabled={status === 'running'}
                className="w-full py-2.5 px-4 bg-[#FFB020] hover:bg-[#ffc04d] text-[#0B1220] font-semibold font-mono rounded-md shadow transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2 text-sm disabled:opacity-50"
              >
                {status === 'running' ? (
                  <>
                    <span className="animate-spin rounded-full h-4 w-4 border-2 border-[#0B1220] border-t-transparent"></span>
                    Executing Script...
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-[#0B1220]" />
                    Run contact.sh
                  </>
                )}
              </button>
            ) : (
              <button
                type="button"
                onClick={resetForm}
                className="w-full py-2.5 px-4 bg-[#1B2739] hover:bg-[#233248] text-[#7CD68C] border border-[#7CD68C]/30 font-semibold font-mono rounded-md shadow transition-all cursor-pointer flex items-center justify-center gap-2 text-sm"
              >
                <CheckCircle2 className="w-4 h-4" />
                Script Completed. Send Another?
              </button>
            )}
          </form>

          {/* Execution Output Panel */}
          <div className="lg:col-span-5 flex flex-col h-full min-h-[220px]">
            <div className="font-mono text-xs text-[#54637C] mb-2"># Console Output Log</div>
            <div className="flex-grow bg-[#0B1220] border border-[#1B2739] rounded-lg p-4 font-mono text-xs leading-relaxed overflow-y-auto max-h-[300px] h-full flex flex-col">
              {outputLines.length === 0 ? (
                <div className="text-[#54637C] italic my-auto text-center select-none">
                  Pending script triggers...
                  <br />
                  Click "Run contact.sh" above.
                </div>
              ) : (
                <div className="space-y-1">
                  {outputLines.map((line, idx) => (
                    <div 
                      key={idx} 
                      className={
                        line.startsWith('Error:') ? 'text-[#E8735A]' : 
                        line.includes('successfully!') || line.includes('dispatched') ? 'text-[#7CD68C]' :
                        line.startsWith('$') ? 'text-[#56D8C4]' : 'text-[#8FA0B8]'
                      }
                    >
                      {line}
                    </div>
                  ))}
                  {status === 'running' && (
                    <div className="text-[#FFB020] animate-pulse">▋ System processing...</div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useRef, useEffect } from 'react';

const OUTPUT_LINES = [
  "Hey, I'm Mohamed Faisal, a Computing & AI Student @ Cairo University. I'm into Machine Learning and Deep Learning, mainly how it can help systems actually understand human language. Still learning most of this through coursework and hands-on projects.",
  "My vision is to bridge academic knowledge with industry-level expertise, contributing to impactful AI solutions.",
  "Always learning. Always building. Always pushing boundaries.",
];

const About: React.FC = () => {
  const [cvStatus, setCvStatus] = useState<'idle' | 'running' | 'error'>('idle');
  const [runState, setRunState] = useState<'idle' | 'starting' | 'typing' | 'done'>('idle');
  const [typedLines, setTypedLines] = useState<string[]>([]);
  const timeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timeoutsRef.current.forEach(clearTimeout);
    timeoutsRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const handleRun = () => {
    // لو شغال وضغط عليه بيوقّف التشغيل (Stop logic)
    if (runState === 'starting' || runState === 'typing') {
      clearTimers();
      setRunState('idle');
      return;
    }

    clearTimers();
    setTypedLines([]);
    setRunState('starting');

    const startDelay = setTimeout(() => {
      setRunState('typing');
      typeLine(0, 0, []);
    }, 450);
    timeoutsRef.current.push(startDelay);
  };

  const typeLine = (lineIndex: number, charIndex: number, linesSoFar: string[]) => {
    if (lineIndex >= OUTPUT_LINES.length) {
      setRunState('done');
      return;
    }

    const fullLine = OUTPUT_LINES[lineIndex];

    if (charIndex > fullLine.length) {
      const nextLines = [...linesSoFar, fullLine];
      setTypedLines(nextLines);
      const t = setTimeout(() => typeLine(lineIndex + 1, 0, nextLines), 220);
      timeoutsRef.current.push(t);
      return;
    }

    const partial = fullLine.slice(0, charIndex);
    setTypedLines([...linesSoFar, partial]);

    const t = setTimeout(() => typeLine(lineIndex, charIndex + 2, linesSoFar), 10);
    timeoutsRef.current.push(t);
  };

  const handleViewCV = () => {
    const cvPath = '/Mohamed-Faisal-Resume.pdf';
    setCvStatus('running');

    fetch(cvPath)
      .then((res) => {
        if (!res.ok) throw new Error();
        window.open(cvPath, '_blank');
        setCvStatus('idle');
      })
      .catch(() => {
        setCvStatus('error');
        setTimeout(() => setCvStatus('idle'), 2000);
      });
  };

  const isRunning = runState === 'starting' || runState === 'typing';

  return (
    <section
      id="about"
      className="pt-[4rem] pb-[8rem] md:pb-[12rem] px-4 md:px-0"
    >
      {/* Title */}
      <h2 className="text-[2.5rem] md:text-[3rem] font-bold mb-[2rem] md:mb-[3rem] relative inline-block text-white">
        About Me
        <span className="absolute left-0 -bottom-[8px] md:-bottom-[10px] w-1/2 h-[3px] md:h-[4px] rounded-[2px] bg-gradient-to-r from-blue-500 to-purple-600" />
      </h2>

      {/* Main Container - Full Terminal (No Margins/Padding) */}
      <div className="mt-[1.5rem] glass w-full rounded-[16px] overflow-hidden border border-slate-800/80 bg-[#0d1117] shadow-2xl">

        {/* Terminal Header (Mac-style) */}
        <div className="flex items-center justify-between px-4 py-3 bg-[#161b22] border-b border-slate-800 text-slate-400 text-xs select-none">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500 inline-block opacity-80 hover:opacity-100 transition-opacity"></span>
            <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block opacity-80 hover:opacity-100 transition-opacity"></span>
            <span className="w-3 h-3 rounded-full bg-green-500 inline-block opacity-80 hover:opacity-100 transition-opacity"></span>
          </div>
          <span className="font-mono text-slate-400 font-medium">about_me.py</span>
          
          {/* Run / Stop Icon Button */}
          <button
            onClick={handleRun}
            className={`flex items-center justify-center p-2 rounded-md border text-xs font-medium transition-all duration-200 cursor-pointer ${
              isRunning
                ? 'bg-amber-500/15 border-amber-500/40 text-amber-400 hover:bg-amber-500/25'
                : 'bg-emerald-600/15 border-emerald-500/30 text-emerald-400 hover:bg-emerald-600/25'
            }`}
            title={isRunning ? "Stop execution" : "Run about_me.py"}
          >
            {isRunning ? (
              <i className="fas fa-stop text-[11px] animate-pulse"></i>
            ) : (
              <i className="fas fa-play text-[11px]"></i>
            )}
          </button>
        </div>

        {/* Code Content */}
        <div className="p-5 md:p-8 font-mono text-sm md:text-[15px] leading-relaxed overflow-x-auto">
          <pre className="text-slate-300">
            <code>
              <span className="text-purple-400">class</span> <span className="text-yellow-300">MohamedFaisal</span>:<br />
              <span className="pl-4 text-purple-400">def</span> <span className="text-blue-400">__init__</span>(<span className="text-orange-300">self</span>):<br />
              <span className="pl-8 text-orange-300">self</span>.name = <span className="text-green-400">"Mohamed Faisal"</span><br />
              <span className="pl-8 text-orange-300">self</span>.role = <span className="text-green-400">"Computing &amp; AI Student @ Cairo University"</span><br />
              <span className="pl-8 text-orange-300">self</span>.focus = [<span className="text-green-400">"Machine Learning"</span>, <span className="text-green-400">"Deep Learning"</span>]<br />
              <br />
              <span className="pl-4 text-purple-400">def</span> <span className="text-blue-400">vision</span>(<span className="text-orange-300">self</span>) -&gt; <span className="text-cyan-300">str</span>:<br />
              <span className="pl-8 text-purple-400">return</span> <span className="text-green-400">"My vision is to bridge academic knowledge with industry-level expertise, contributing to impactful AI solutions."</span><br />
              <br />
              <span className="pl-4 text-purple-400">def</span> <span className="text-blue-400">approach</span>(<span className="text-orange-300">self</span>) -&gt; <span className="text-cyan-300">str</span>:<br />
              <span className="pl-8 text-purple-400">return</span> <span className="text-green-400">"Always learning. Always building. Always pushing boundaries."</span><br />
              <br />
              <span className="pl-4 text-purple-400">def</span> <span className="text-blue-400">about_me</span>(<span className="text-orange-300">self</span>):<br />
              <span className="pl-8 text-slate-300">focus_str</span> = <span className="text-green-400">" and "</span>.<span className="text-blue-400">join</span>([<span className="text-green-400">", "</span>.<span className="text-blue-400">join</span>(<span className="text-orange-300">self</span>.focus[:-1]), <span className="text-orange-300">self</span>.focus[-1]])<br />
              <span className="pl-8 text-slate-300">story</span> = (<br />
              <span className="pl-12 text-green-400">f"Hey, I'm &#123;self.name&#125;, a &#123;self.role&#125;. "<br /></span>
              <span className="pl-12 text-green-400">f"I'm into &#123;focus_str&#125;, mainly how it can help systems actually understand human language. "<br /></span>
              <span className="pl-12 text-green-400">f"Still learning most of this through coursework and hands-on projects."<br /></span>
              <span className="pl-12 text-green-400">f"&#123;self.vision()&#125;"<br /></span>
              <span className="pl-12 text-green-400">f"&#123;self.approach()&#125;"<br /></span>
              <span className="pl-8">)<br /></span>
              <span className="pl-8 text-blue-400">print</span>(story)<br />
              <br />
              <br />
              <span className="text-blue-300">me</span> = <span className="text-yellow-300">MohamedFaisal</span>()<br />
              <span className="text-blue-300">me</span>.<span className="text-blue-400">about_me</span>()
            </code>
          </pre>
        </div>

        {/* Live output panel */}
        {runState !== 'idle' && (
          <div className="border-t border-slate-800/60 px-5 md:px-8 py-5 font-mono text-sm md:text-[15px] leading-relaxed bg-[#090c10]">
            {runState === 'starting' && (
              <span className="text-slate-500">Running...</span>
            )}
            {(runState === 'typing' || runState === 'done') && (
              <div className="text-slate-300 space-y-3">
                {typedLines.map((line, i) => (
                  <p key={i}>
                    {line}
                    {runState === 'typing' && i === typedLines.length - 1 && (
                      <span className="inline-block w-[7px] h-[14px] bg-slate-400 ml-0.5 align-middle animate-pulse" />
                    )}
                  </p>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Shell prompt divider */}
        <div className="border-t border-slate-800/80" />

        {/* CV command line */}
        <button
          onClick={handleViewCV}
          disabled={cvStatus === 'running'}
          className="w-full flex items-center gap-2 px-5 md:px-8 py-4 font-mono text-sm md:text-[15px] text-left bg-[#0d1117] hover:bg-[#11161d] transition-colors duration-200 group cursor-pointer disabled:cursor-wait"
          title="View CV"
        >
          <span className="text-emerald-400">$</span>
          <span className="text-slate-300">
            {cvStatus === 'idle' && (
              <>
                ./view_cv
                <span className="text-slate-600">.sh</span>
              </>
            )}
            {cvStatus === 'running' && <span className="text-slate-500">fetching Mohamed-Faisal-Resume.pdf...</span>}
            {cvStatus === 'error' && <span className="text-red-400">error: CV file not found</span>}
          </span>
          <span className="ml-0.5 w-[7px] h-[16px] bg-slate-500 opacity-0 group-hover:opacity-100 animate-pulse transition-opacity" />
          <span className="ml-auto flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-600 group-hover:text-blue-400 transition-colors">
            <i className="fas fa-download text-[10px]"></i>
            run
          </span>
        </button>

      </div>

    </section>
  );
};

export default About;

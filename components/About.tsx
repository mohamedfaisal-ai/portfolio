import React from 'react';

const About: React.FC = () => {
  const handleDownloadCV = () => {
    const cvPath = '/Mohamed Faiaal Resume.pdf';

    fetch(cvPath)
      .then((res) => {
        if (!res.ok) throw new Error();
        window.open(cvPath, '_blank');
      })
      .catch(() => {
        alert('CV file is not available yet.');
      });
  };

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
          <div className="w-12 text-right text-[10px] text-slate-500">Python 3.11</div>
        </div>

        {/* Code Content */}
        <div className="p-5 md:p-8 font-mono text-sm md:text-[15px] leading-relaxed overflow-x-auto">
          <pre className="text-slate-300">
            <code>
              <span className="text-purple-400">class</span> <span className="text-yellow-300">AIEngineer</span>:<br />
              <span className="pl-4 text-purple-400">def</span> <span className="text-blue-400">__init__</span>(<span className="text-orange-300">self</span>):<br />
              <span className="pl-8 text-orange-300">self</span>.name = <span className="text-green-400">"Mohamed Faisal"</span><br />
              <span className="pl-8 text-orange-300">self</span>.role = <span className="text-green-400">"3rd Year CS Student @ FCAI-CU"</span><br />
              <span className="pl-8 text-orange-300">self</span>.focus = [<span className="text-green-400">"Machine Learning"</span>, <span className="text-green-400">"Deep Learning"</span>, <span className="text-green-400">"NLP"</span>]<br />
              <br />
              <span className="pl-4 text-purple-400">def</span> <span className="text-blue-400">get_mission</span>(<span className="text-orange-300">self</span>) -&gt; <span className="text-cyan-300">str</span>:<br />
              <span className="pl-8 text-purple-400">return</span> (<br />
              <span className="pl-12 text-green-400">"Bridging academic knowledge with industry-level expertise "<br /></span>
              <span className="pl-12 text-green-400">"to build intelligent systems that understand human language."</span><br />
              <span className="pl-8">)</span><br />
              <br />
              <span className="text-slate-500"># Continuous Learning Loop</span><br />
              <span className="text-purple-400">while</span> <span className="text-orange-300">True</span>:<br />
              <span className="pl-4 text-blue-300">learn</span>()<br />
              <span className="pl-4 text-blue-300">build</span>()<br />
              <span className="pl-4 text-blue-300">push_boundaries</span>()
            </code>
          </pre>
        </div>

      </div>

      {/* CV Download Button (Outside & Below the Container) */}
      <div className="mt-6 flex justify-start">
        <button
          onClick={handleDownloadCV}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 hover:border-blue-500/60 text-blue-400 hover:text-blue-300 cursor-pointer transition-all duration-300 w-full sm:w-auto justify-center hover:scale-[1.02] shadow-lg font-medium"
          title="View CV"
        >
          <i className="fas fa-download"></i>
          View CV
        </button>
      </div>

    </section>
  );
};

export default About;

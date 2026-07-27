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

      {/* Content */}
      <div className="mt-[1.5rem] glass grid grid-cols-1 md:grid-cols-2 gap-[2rem] md:gap-[4rem] items-stretch w-full p-6 md:p-8 rounded-[16px] overflow-hidden border border-slate-800/80 bg-slate-900/40 backdrop-blur-md">
        
        {/* Python Code Block Text */}
        <div className="about-text order-2 md:order-1 flex flex-col justify-between">
          <div className="font-mono text-sm md:text-[14px] leading-relaxed bg-[#0d1117] p-5 rounded-xl border border-slate-800 shadow-inner overflow-x-auto">
            {/* Header / Mac-like Window controls */}
            <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-800 text-slate-500 text-xs">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block"></span>
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block"></span>
              <span className="ml-2 text-slate-400">about_me.py</span>
            </div>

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

          <div className="cv-btn-wrapper mt-6">
            <button
              onClick={handleDownloadCV}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-500/30 hover:border-blue-500/60 text-blue-400 hover:text-blue-300 cursor-pointer transition-all duration-300 w-full md:w-auto justify-center hover:scale-[1.02]"
              title="View CV"
            >
              <i className="fas fa-download"></i>
              View CV
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="relative h-[320px] md:h-full w-full max-w-[320px] md:max-w-none mx-auto md:mx-0 rounded-[12px] overflow-hidden shadow-2xl order-1 md:order-2 border border-slate-800">
          <img
            src="/my_photo.png"
            alt="Mohamed Faisal"
            className="w-full h-full object-cover rounded-[10px]"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://picsum.photos/600/600';
            }}
          />
        </div>

      </div>
    </section>
  );
};

export default About;

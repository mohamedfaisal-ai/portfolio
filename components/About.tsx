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
              <span className="text-slate-500"># Execution</span><br />
              <span className="text-blue-300">me</span> = <span className="text-yellow-300">MohamedFaisal</span>()<br />
              <span className="text-blue-300">me</span>.<span className="text-blue-400">about_me</span>()
            </code>
          </pre>
        </div>

      </div>

      {/* CV Download Button (Outside & Below the Container) */}
      <div className="mt-6 flex justify-start md:justify-end w-full">
        <button
          onClick={handleDownloadCV}
          className="
            group
            inline-flex items-center gap-3
            px-6 py-3
            rounded-lg
            bg-[#0d1117] hover:bg-[#161b22]
            border border-slate-800 hover:border-green-500/50
            text-slate-400 hover:text-green-400
            transition-all duration-300
            font-mono text-sm
            shadow-lg hover:shadow-[0_0_15px_rgba(74,222,128,0.2)]
          "
          title="Execute CV Download"
        >
          <span className="text-pink-500 font-bold">~</span>
          <span className="text-blue-400 group-hover:text-blue-300">$</span>
          <span className="tracking-wider">./download_cv.sh</span>
          <i className="fas fa-terminal ml-1 opacity-50 group-hover:opacity-100 group-hover:animate-pulse"></i>
        </button>
      </div>

    </section>
  );
};

export default About;

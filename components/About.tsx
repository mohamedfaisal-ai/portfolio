import React from 'react';

const About: React.FC = () => {
  const handleDownloadCV = () => {
    const cvPath = '/Mohamed Faiaal Resume.pdf';

    fetch(cvPath)
      .then(res => {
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
      <h2
        className="text-[2.5rem] md:text-[3rem] font-bold mb-[2rem] md:mb-[3rem] relative inline-block text-white"
      >
        About Me
        <span
          className="absolute left-0 -bottom-[8px] md:-bottom-[10px] w-1/2 h-[3px] md:h-[4px] rounded-[2px]
                     bg-gradient-to-r from-blue-500 to-purple-600"
        />
      </h2>

      {/* Content */}
      <div
        className="
          mt-[1.5rem]
          glass
          grid
          grid-cols-1
          md:grid-cols-2
          gap-[2rem]
          md:gap-[4rem]
          items-center
          w-full
          p-4
          md:p-0
          rounded-[16px]
          overflow-hidden
        "
      >
        {/* Text */}
        <div className="about-text px-2 md:pl-[22px] order-2 md:order-1">
          <p
            className="text-[16px] md:text-[17px] opacity-90 leading-relaxed text-slate-300 space-y-4 mb-[1.5rem]"
          >
            <span className="">
              I am Mohamed Faisal, a second-year student at the Faculty of Computers and Artificial Intelligence, Cairo University.
            </span>
            <span className="">
              I am passionate about exploring how machine learning and deep learning can transform real-world applications, with a particular interest in building intelligent systems that understand and process human language. Currently, I am developing my skills through academic studies and practical challenges.
            </span>
            <span className="">
              My vision is to bridge academic knowledge with industry-level expertise, contributing to impactful AI solutions.
            </span>
            <span className="block">
              Always learning. Always building. Always pushing boundaries.
            </span>
          </p>

          <div className="cv-btn-wrapper mt-6 md:mt-0">
            <button
              onClick={handleDownloadCV}
              className="
              
                inline-flex
                items-center
                gap-2
                px-5
                py-3
                rounded-lg
                bg-gradient-to-r from-blue-600/20 to-purple-600/20
                border
                border-blue-500/30
                hover:border-blue-500/60
                text-blue-400
                hover:text-blue-300
                cursor-pointer
                transition-all
                duration-300
                w-full
                md:w-auto
                justify-center
                hover:scale-[1.02]
              "
              title="CV coming soon"
            >
              <i className="fas fa-download "></i>
              View CV
            </button>
          </div>
        </div>

        {/* Image */}
        <div
          className="
            relative
            h-[280px]
            md:h-[400px]
            w-full
            max-w-[300px]
            md:max-w-none
            mx-auto
            md:mx-0
            rounded-[10px]
            overflow-hidden
            shadow-[0_10px_15px_-3px_rgba(0,0,0,0.2),0_4px_6px_-2px_rgba(0,0,0,0.1)]
            md:shadow-[0_20px_25px_-5px_rgba(0,0,0,0.1),0_10px_10px_-5px_rgba(0,0,0,0.04)]
            order-1
            md:order-2
          "
        >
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
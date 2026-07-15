import React, { useEffect, useRef } from 'react';
import { Achievement } from '../types';

const AchievementCard: React.FC<Achievement> = (achievement) => (
  <div className={`glass p-8 rounded-2xl border-l-4 hover:shadow-2xl hover:shadow-blue-500/10 transition-all flex flex-col h-full`} style={{ borderLeftColor: achievement.gradient.split(' ')[1] }}>
    <div className="flex justify-between items-start mb-6">
      <div className="px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider bg-gradient-to-r from-yellow-500 to-orange-600">
        {achievement.rank}
      </div>
      <div className="text-blue-400 text-sm flex items-center gap-1">
        <i className="fab fa-kaggle"></i> Kaggle
      </div>
    </div>
    <div className="w-12 h-12 rounded-lg bg-blue-600/20 flex items-center justify-center text-blue-500 text-2xl mb-4">
      <i className={achievement.icon}></i>
    </div>
    <h3 className="text-xl font-bold mb-2">{achievement.title}</h3>
    <p className="text-slate-400 text-sm mb-6 flex-grow">{achievement.description}</p>
    <div className="flex flex-wrap gap-2 mb-6">
      {achievement.skills.map(skill => (
        <span key={skill} className="px-2 py-1 rounded-md bg-white/5 text-[10px] font-medium text-slate-300 border border-white/5">
          {skill}
        </span>
      ))}
    </div>
    <a href={achievement.link} target="_blank" className="text-blue-400 hover:text-blue-300 text-sm font-semibold flex items-center gap-2">
      View Competition <i className="fas fa-arrow-right"></i>
    </a>
  </div>
);

const Achievements: React.FC = () => {
  const statsSectionRef = useRef<HTMLDivElement>(null);
  
  const achievements: Achievement[] = [
    {
      id: '1',
      title: 'House Prices Competition',
      badge: 'Expert',
      rank: 'Top 4% Globally',
      platform: 'Kaggle',
      description: 'Applied advanced regression and feature engineering to predict residential home prices with exceptional accuracy.',
      skills: ['Regression', 'XGBoost', 'Feature Engineering'],
      link: 'https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques',
      icon: 'fas fa-home',
      gradient: 'linear-gradient(to right, #f59e0b, #d97706)'
    },
    {
      id: '2',
      title: 'Titanic ML Competition',
      badge: 'Contributor',
      rank: 'Top 25% Globally',
      platform: 'Kaggle',
      description: 'Implemented classification algorithms to predict passenger survival, developing strong preprocessing skills.',
      skills: ['Classification', 'Random Forest', 'Data Preprocessing'],
      link: 'https://www.kaggle.com/competitions/titanic',
      icon: 'fas fa-ship',
      gradient: 'linear-gradient(to right, #8b5cf6, #7c3aed)'
    }
  ];

  // Animation for counter stats
  useEffect(() => {
    const animateCounters = () => {
      const counters = document.querySelectorAll('.stat-number');
      
      counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-target') || '0');
        const duration = 1800;
        const increment = target / (duration / 16);
        let current = 0;
        
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            counter.textContent = target.toString();
            clearInterval(timer);

            // حفظ الـ fontSize و fontWeight
            const currentColor = window.getComputedStyle(counter).color;
            const fontSize = window.getComputedStyle(counter).fontSize;
            const fontWeight = window.getComputedStyle(counter).fontWeight;

            counter.setAttribute(
              'style',
              `color: ${currentColor}; font-size: ${fontSize}; font-weight: ${fontWeight}; text-shadow: 0 0 20px ${currentColor};`
            );

            setTimeout(() => {
              counter.setAttribute(
                'style',
                `color: ${currentColor}; font-size: ${fontSize}; font-weight: ${fontWeight}; text-shadow: none;`
              );
            }, 200);
          }
          else {
            counter.textContent = Math.floor(current).toString();
          }
        }, 16);
      });
    };

    // Intersection Observer for animation
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3, rootMargin: '0px 0px -50px 0px' });

    if (statsSectionRef.current) {
      observer.observe(statsSectionRef.current);
    }

    // Cleanup
    return () => observer.disconnect();
  }, []);

  // Hover effects
  useEffect(() => {
    const statCards = document.querySelectorAll('.stat-card');
    const profileLinks = document.querySelectorAll('.profile-link');
    
    const handleCardMouseEnter = (e: Event) => {
      const card = e.currentTarget as HTMLElement;
      card.style.transform = 'translateY(-5px)';
      card.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.2)';
    };
    
    const handleCardMouseLeave = (e: Event) => {
      const card = e.currentTarget as HTMLElement;
      card.style.transform = 'translateY(0)';
      card.style.boxShadow = 'none';
    };
    
    const handleLinkMouseEnter = (e: Event) => {
      const link = e.currentTarget as HTMLElement;
      const color = window.getComputedStyle(link).color;
      link.style.background = color.replace(')', ', 0.2)').replace('rgb', 'rgba');
      link.style.transform = 'translateY(-2px)';
    };
    
    const handleLinkMouseLeave = (e: Event) => {
      const link = e.currentTarget as HTMLElement;
      link.style.background = '';
      link.style.transform = 'translateY(0)';
    };
    
    statCards.forEach(card => {
      card.addEventListener('mouseenter', handleCardMouseEnter);
      card.addEventListener('mouseleave', handleCardMouseLeave);
    });
    
    profileLinks.forEach(link => {
      link.addEventListener('mouseenter', handleLinkMouseEnter);
      link.addEventListener('mouseleave', handleLinkMouseLeave);
    });
    
    return () => {
      statCards.forEach(card => {
        card.removeEventListener('mouseenter', handleCardMouseEnter);
        card.removeEventListener('mouseleave', handleCardMouseLeave);
      });
      
      profileLinks.forEach(link => {
        link.removeEventListener('mouseenter', handleLinkMouseEnter);
        link.removeEventListener('mouseleave', handleLinkMouseLeave);
      });
    };
  }, []);

  return (
    <section id="achievements" className="scroll-mt-24 pt-[0rem] pb-[8rem] md:pb-[12rem] px-4 md:px-0 relative">
      <style jsx>{`
        #achievements {
          position: relative;
        }
        
        .achievements-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
          margin-top: 2rem;
        }
        
        @media (min-width: 768px) {
          .achievements-grid {
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
          }
        }
        
        .achievement-card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          padding: 1.5rem;
          border-radius: 16px;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          height: 100%;
        }
        
        @media (min-width: 768px) {
          .achievement-card {
            padding: 2rem;
          }
        }
        
        .achievement-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, var(--primary, #3b82f6), var(--secondary, #8b5cf6));
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .achievement-card:hover::before {
          opacity: 1;
        }
        
        .achievement-card:hover {
          transform: translateY(-5px);
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        
        .achievement-featured {
          border: 2px solid transparent;
          background: linear-gradient(var(--glass, rgba(4, 11, 27, 0.7)), var(--glass, rgba(2, 8, 23, 0.7))), 
                      linear-gradient(135deg, var(--primary, #144ca797), var(--secondary, #451f9bca));
          background-origin: border-box;
          background-clip: padding-box, border-box;
        }
        
        .achievement-badge {
          position: relative;
          overflow: hidden;
        }
        
        .achievement-badge::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: linear-gradient(45deg, transparent, rgba(255,255,255,0.3), transparent);
          transform: rotate(45deg);
          animation: shine 3s infinite;
        }
        
        @keyframes shine {
          0% { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
          100% { transform: translateX(100%) translateY(100%) rotate(45deg); }
        }
        
        .stat-card {
          display: flex;
          flex-direction: column;
          height: 100%;
        }
        
        .profile-link {
          margin-top: auto;
        }
        
        .stat-card:hover {
          transform: translateY(-3px);
          background: rgba(59, 130, 246, 0.05);
        }
        
        .stat-icon {
          transition: transform 0.3s ease;
        }
        
        .stat-card:hover .stat-icon {
          transform: scale(1.1);
        }
        
        .ranking-progress {
          margin: 1.5rem 0;
        }
        
        .progress-container {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
          margin-bottom: 0.5rem;
        }
        
        .progress-bar {
          height: 100%;
          border-radius: 3px;
          transition: width 1s ease-in-out;
        }
        
        .progress-bar.house-prices {
          background: linear-gradient(90deg, #f59e0b, #d97706);
        }
        
        .progress-bar.titanic {
          background: linear-gradient(90deg, #8b5cf6, #7c3aed);
        }
        
        .progress-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
        }
      `}</style>

      <div className="achievements-container">
        <h2 className="text-3xl md:text-4xl font-bold mb-8 md:mb-16 relative inline-block">
          Achievements
          <span className="absolute -bottom-2 left-0 w-1/2 h-1 bg-blue-500 rounded-full"></span>
        </h2>
        
        {/* Achievement Stats Section */}
        <div 
          ref={statsSectionRef}
          className="achievement-stats glass mb-8 md:mb-12 p-4 md:p-8"
          style={{
            borderRadius: '18px',
            background: 'linear-gradient(145deg, rgba(15, 23, 42, 0.9), rgba(30, 41, 59, 0.9))',
            border: '1px solid rgba(59, 130, 246, 0.15)'
          }}
        >
          <div className="stats-header text-center mb-6 md:mb-10">
            <h3 className="text-xl md:text-2xl font-bold mb-2 bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
              Technical Skills Overview
            </h3>
          </div>
          
          <div className="stats-grid grid grid-cols-1 gap-4 md:gap-8 md:grid-cols-3">
            {/* Codeforces Card */}
            <div className="stat-card" style={{
              background: 'rgba(15, 23, 42, 0.6)',
              padding: '1.5rem',
              borderRadius: '14px',
              border: '1px solid rgba(31, 138, 203, 0.2)',
              transition: 'all 0.3s ease'
            }}>
              <div className="card-header flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div style={{
                  width: '45px',
                  height: '45px',
                  background: 'linear-gradient(135deg, #055688ff, #032a69ff)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <i className="fas fa-chart-line text-white text-lg md:text-xl"></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg md:text-xl font-semibold mb-1 truncate">Codeforces</h4>
                  <p className="text-xs md:text-sm opacity-70 text-blue-600 truncate">Competitive Programming</p>
                </div>
              </div>
              
              <div className="main-stat text-center mb-4 md:mb-6">
                <div className="stat-number" data-target="1255" style={{
                  fontSize: '2.2rem',
                  fontWeight: '800',
                  color: '#1F8ACB',
                  marginBottom: '0.5rem',
                  minWidth: '3ch'
                }}>0</div>
                <div className="stat-label text-base md:text-lg opacity-90">Contest Rating</div>
              </div>
              
              <div className="stat-details mb-4 md:mb-6 text-sm">
                <div className="flex justify-between mb-2 md:mb-3">
                  <span className="opacity-70 text-xs md:text-sm">Progress Level:</span>
                  <span style={{ color: '#008000' }} className="font-semibold text-xs md:text-sm">pupil</span>
                </div>
                <div className="flex justify-between mb-2 md:mb-3">
                  <span className="opacity-70 text-xs md:text-sm">Contests Participated:</span>
                  <span className="text-yellow-400 font-semibold text-xs md:text-sm">4</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70 text-xs md:text-sm">Problems Solved:</span>
                  <span className="text-blue-400 font-semibold text-xs md:text-sm">79</span>
                </div>
              </div>
              
              <a 
                href="https://codeforces.com/profile/mohamedfaisal1" 
                target="_blank" 
                rel="noopener noreferrer"
                className="profile-link flex items-center justify-center gap-2 py-2 md:py-3 px-3 md:px-4 rounded-lg transition-all text-sm md:text-base"
                style={{
                  background: 'rgba(31, 138, 203, 0.1)',
                  border: '1px solid rgba(31, 138, 203, 0.3)',
                  color: '#1F8ACB',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                <i className="fas fa-external-link-alt text-xs md:text-sm"></i>
                Verify Profile
              </a>
            </div>
            
            {/* LeetCode Card */}
            <div className="stat-card" style={{
              background: 'rgba(15, 23, 42, 0.6)',
              padding: '1.5rem',
              borderRadius: '14px',
              border: '1px solid rgba(255, 161, 22, 0.2)',
              transition: 'all 0.3s ease'
            }}>
              <div className="card-header flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div style={{
                  width: '45px',
                  height: '45px',
                  background: 'linear-gradient(135deg, #80510aff, #6c4605ff)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <i className="fas fa-code text-white text-lg md:text-xl"></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg md:text-xl font-semibold mb-1 truncate">LeetCode</h4>
                  <p className="text-xs md:text-sm opacity-70 text-yellow-600 truncate">Active Problem Solver</p>
                </div>
              </div>
              
              <div className="main-stat text-center mb-4 md:mb-6">
                <div className="stat-number" data-target="27" style={{
                  fontSize: '2.2rem',
                  fontWeight: '800',
                  color: '#ffa216b5',
                  marginBottom: '0.5rem',
                  minWidth: '3ch',
                  textAlign: 'center'
                }}>0</div>
                <div className="stat-label text-base md:text-lg opacity-90">Problems Solved</div>
              </div>
              
              <div className="difficulty-breakdown mb-4 md:mb-6 text-sm">
                <div className="flex justify-between items-center mb-2 md:mb-3">
                  <span className="text-teal-400 text-xs md:text-sm">Easy</span>
                  <span className="text-teal-400 font-semibold text-xs md:text-sm">13</span>
                </div>
                <div className="flex justify-between items-center mb-2 md:mb-3">
                  <span className="text-yellow-400 text-xs md:text-sm">Medium</span>
                  <span className="text-yellow-400 font-semibold text-xs md:text-sm">12</span>
                </div>
                <div className="flex justify-between items-center mb-2 md:mb-3">
                  <span className="text-red-400 text-xs md:text-sm">Hard</span>
                  <span className="text-red-400 font-semibold text-xs md:text-sm">2</span>
                </div>
              </div>
              
              <a 
                href="https://leetcode.com/u/mohamedfaisal06/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="profile-link flex items-center justify-center gap-2 py-2 md:py-3 px-3 md:px-4 rounded-lg transition-all text-sm md:text-base"
                style={{
                  background: 'rgba(255, 161, 22, 0.1)',
                  border: '1px solid rgba(255, 161, 22, 0.3)',
                  color: '#ffa216b8',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                <i className="fas fa-external-link-alt text-xs md:text-sm"></i>
                Verify Profile
              </a>
            </div>
            
            {/* GitHub Card */}
            <div className="stat-card" style={{
              background: 'rgba(15, 23, 42, 0.6)',
              padding: '1.5rem',
              borderRadius: '14px',
              border: '1px solid rgba(236, 72, 153, 0.2)',
              transition: 'all 0.3s ease'
            }}>
              <div className="card-header flex items-center gap-3 md:gap-4 mb-4 md:mb-6">
                <div style={{
                  width: '45px',
                  height: '45px',
                  background: 'linear-gradient(135deg, #71073cff, #62042eff)',
                  borderRadius: '12px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <i className="fab fa-github text-white text-lg md:text-xl"></i>
                </div>
                <div className="flex-1 min-w-0">
                  <h4 className="text-lg md:text-xl font-semibold mb-1 truncate">GitHub</h4>
                  <p className="text-xs md:text-sm opacity-70 text-pink-400 truncate">Active Contributor</p>
                </div>
              </div>
              
              <div className="stats-grid-mini grid grid-cols-2 gap-3 md:gap-4 mb-4 md:mb-6">
                <div className="text-center p-2 md:p-4 rounded-lg" style={{ background: 'rgba(139, 92, 246, 0.1)' }}>
                  <div className="text-xl md:text-2xl font-bold text-purple-400 mb-1">105</div>
                  <div className="text-xs md:text-sm opacity-80">Total Commits</div>
                </div>
                <div className="text-center p-2 md:p-4 rounded-lg" style={{ background: 'rgba(16, 185, 129, 0.1)' }}>
                  <div className="text-xl md:text-2xl font-bold text-green-400 mb-1">7</div>
                  <div className="text-xs md:text-sm opacity-80">Repositories</div>
                </div>
              </div>
              
              <div className="project-details mb-4 md:mb-6 text-sm">
                <div className="flex justify-between mb-2 md:mb-3">
                  <span className="opacity-70 text-xs md:text-sm">Primary Language:</span>
                  <span className="text-blue-400 font-semibold text-xs md:text-sm">C++, Python, Java</span>
                </div>
                <div className="flex justify-between">
                  <span className="opacity-70 text-xs md:text-sm">Project Types:</span>
                  <span className="text-green-400 font-semibold text-xs md:text-sm">AI & Android Apps</span>
                </div>
              </div>
              
              <a 
                href="https://github.com/mohamed-faisal-salem" 
                target="_blank" 
                rel="noopener noreferrer"
                className="profile-link flex items-center justify-center gap-2 py-2 md:py-3 px-3 md:px-4 rounded-lg transition-all text-sm md:text-base"
                style={{
                  background: 'rgba(236, 72, 153, 0.1)',
                  border: '1px solid rgba(236, 72, 153, 0.3)',
                  color: '#ec489ab8',
                  textDecoration: 'none',
                  fontWeight: '600'
                }}
              >
                <i className="fas fa-external-link-alt text-xs md:text-sm"></i>
                View Portfolio
              </a>
            </div>
          </div>
        </div>
        
        {/* Detailed Achievement Cards */}
        <div className="achievements-grid">
          {/* House Prices Achievement */}
          <div className="achievement-card glass achievement-featured">
            <div className="achievement-header flex justify-between items-start mb-4 md:mb-6">
              <div className="achievement-badge px-3 py-1.5 md:px-4 md:py-2 rounded-full text-white font-semibold text-xs md:text-sm"
                style={{ background: 'linear-gradient(135deg, #b57506ff, #b36104ff)' }}>
                <i className="fas fa-crown mr-1 md:mr-2"></i>Top 4%
              </div>
              <div className="achievement-platform flex items-center gap-1 md:gap-2 text-blue-300 text-xs md:text-sm">
                <i className="fab fa-kaggle text-xs md:text-sm"></i>
                <span>Kaggle</span>
              </div>
            </div>
            
            <div className="achievement-icon w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-4 md:mb-6"
              style={{ background: 'linear-gradient(135deg, #ce8405ff, #b86506ff)' }}>
              <i className="fas fa-home text-white text-xl md:text-2xl"></i>
            </div>
            
            <h3 className="achievement-title text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-white">
              House Prices Competition
            </h3>
            
            <p className="achievement-description opacity-90 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
              Ranked in the <strong>top 4% globally</strong> in Kaggle's House Prices competition. 
              Applied advanced regression techniques and feature engineering to predict 
              residential home prices with high accuracy.
            </p>
            
            <div className="achievement-skills mb-4 md:mb-6">
              <div className="skill-tags flex flex-wrap gap-1.5 md:gap-2">
                <span className="skill-tag px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm"
                  style={{ background: 'rgba(245, 159, 11, 0.1)', color: '#f59f0bc3' }}>
                  Regression
                </span>
                <span className="skill-tag px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm"
                  style={{ background: 'rgba(59, 131, 246, 0.1)', color: '#3b83f6c7' }}>
                  Feature Engineering
                </span>
                <span className="skill-tag px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm"
                  style={{ background: 'rgba(16, 185, 129, 0.11)', color: '#10b981c8' }}>
                  Data Analysis
                </span>
              </div>
            </div>
            
            <div className="achievement-footer flex justify-between items-center text-sm md:text-base">
              <div className="achievement-date text-gray-400 text-xs md:text-sm">
                <i className="far fa-calendar mr-1 md:mr-2 text-xs md:text-sm"></i>2025
              </div>
              <a 
                href="https://www.kaggle.com/competitions/house-prices-advanced-regression-techniques" 
                target="_blank" 
                rel="noopener noreferrer"
                className="achievement-link text-blue-300 hover:text-blue-200 no-underline flex items-center gap-1 md:gap-2 font-medium transition-colors"
              >
                View Competition <i className="fas fa-arrow-right text-xs md:text-sm"></i>
              </a>
            </div>
          </div>

          {/* Titanic Achievement */}
          <div className="achievement-card glass">
            <div className="achievement-header flex justify-between items-start mb-4 md:mb-6">
              <div className="achievement-badge px-3 py-1.5 md:px-4 md:py-2 rounded-full text-white font-semibold text-xs md:text-sm"
                style={{ background: 'linear-gradient(135deg, #8a5cf6bf, #7c3aedd1)' }}>
                <i className="fas fa-star mr-1 md:mr-2"></i>Top 25%
              </div>
              <div className="achievement-platform flex items-center gap-1 md:gap-2 text-blue-300 text-xs md:text-sm">
                <i className="fab fa-kaggle text-xs md:text-sm"></i>
                <span>Kaggle</span>
              </div>
            </div>
            
            <div className="achievement-icon w-12 h-12 md:w-16 md:h-16 rounded-xl flex items-center justify-center mb-4 md:mb-6"
              style={{ background: 'linear-gradient(135deg, #8a5cf6b6, #7c3aedc4)' }}>
              <i className="fas fa-ship text-white text-xl md:text-2xl"></i>
            </div>
            
            <h3 className="achievement-title text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-white">
              Titanic Competition
            </h3>
            
            <p className="achievement-description opacity-90 mb-4 md:mb-6 leading-relaxed text-sm md:text-base">
              Achieved <strong>top 25% global ranking</strong> in the Titanic ML competition. 
              Implemented classification algorithms to predict passenger survival with 
              precision and developed strong data preprocessing skills.
            </p>
            
            <div className="achievement-skills mb-4 md:mb-6">
              <div className="skill-tags flex flex-wrap gap-1.5 md:gap-2">
                <span className="skill-tag px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm"
                  style={{ background: 'rgba(139, 92, 246, 0.2)', color: '#8b5cf6' }}>
                  Classification
                </span>
                <span className="skill-tag px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm"
                  style={{ background: 'rgba(59, 130, 246, 0.2)', color: '#3b82f6' }}>
                  Data Preprocessing
                </span>
                <span className="skill-tag px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm"
                  style={{ background: 'rgba(236, 72, 153, 0.2)', color: '#ec4899' }}>
                  Machine Learning
                </span>
              </div>
            </div>
            
            <div className="achievement-footer flex justify-between items-center text-sm md:text-base">
              <div className="achievement-date text-gray-400 text-xs md:text-sm">
                <i className="far fa-calendar mr-1 md:mr-2 text-xs md:text-sm"></i>2025
              </div>
              <a 
                href="https://www.kaggle.com/competitions/titanic" 
                target="_blank" 
                rel="noopener noreferrer"
                className="achievement-link text-blue-300 hover:text-blue-200 no-underline flex items-center gap-1 md:gap-2 font-medium transition-colors"
              >
                View Competition <i className="fas fa-arrow-right text-xs md:text-sm"></i>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;
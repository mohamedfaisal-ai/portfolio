import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

const MarkdownResponse = ({ text }) => {
    const containsArabic = (text) => {
    const arabicRegex = /[\u0600-\u06FF]/;
    return arabicRegex.test(text);
  };
  
  const isArabic = containsArabic(text);
  return (
    <div className={`markdown-response ${isArabic ? 'rtl' : 'ltr'}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          // --- تنسيق الجداول (جديد) ---
          table: ({ node, ...props }) => (
            <div className="my-4 overflow-x-auto rounded-xl border border-slate-700/50 shadow-sm">
              <table className="min-w-full divide-y divide-slate-700/50 bg-slate-900/20" {...props} />
            </div>
          ),
          thead: ({ node, ...props }) => <thead className="bg-slate-800/50" {...props} />,
          th: ({ node, ...props }) => (
            <th className="px-4 py-2 text-left text-xs font-bold text-indigo-300 uppercase tracking-wider" {...props} />
          ),
          td: ({ node, ...props }) => (
            <td className="px-4 py-2 text-sm text-slate-300 border-t border-slate-800/50" {...props} />
          ),
          tr: ({ node, ...props }) => <tr className="hover:bg-slate-800/30 transition-colors" {...props} />,

          // --- تنسيق الكود (تم تقليل الارتفاع والبادنج) ---
          code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            
            if (inline) {
              return (
                <code className="bg-slate-800/80 text-amber-300 px-1.5 py-0.5 rounded font-mono text-xs border border-slate-700/50" {...props}>
                  {children}
                </code>
              );
            }
            
            return (
              <div className="relative my-3 rounded-lg overflow-hidden border border-slate-700/50 group shadow-md">
                <div className="flex justify-between items-center bg-slate-900/90 px-3 py-1.5 border-b border-slate-700/50">
                  <div className="flex items-center gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-red-500/70"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70"></div>
                    <div className="w-2.5 h-2.5 rounded-full bg-green-500/70"></div>
                  </div>
                  {match && (
                    <span className="text-[10px] text-slate-500 font-mono font-bold tracking-widest">{match[1].toUpperCase()}</span>
                  )}
                  <button 
                    className="text-slate-400 hover:text-indigo-400 transition-colors"
                    onClick={() => navigator.clipboard.writeText(String(children).replace(/\n$/, ''))}
                    title="Copy code"
                  >
                    <i className="fas fa-copy text-xs"></i>
                  </button>
                </div>
                {/* تم تقليل الارتفاع الأقصى والبادنج هنا */}
                <pre className="bg-slate-950 p-3 overflow-x-auto text-slate-300 font-mono text-sm leading-relaxed m-0 max-h-[350px] scrollbar-thin scrollbar-thumb-slate-700">
                  <code className="block" {...props}>
                    {String(children).replace(/\n$/, '')}
                  </code>
                </pre>
              </div>
            );
          },
          // العناوين
          h1: ({ node, ...props }) => (
            <h1 className="text-2xl font-bold mt-6 mb-3 text-slate-100 border-b border-slate-700/50 pb-2" {...props} />
          ),
          h2: ({ node, ...props }) => (
            <h2 className="text-xl font-bold mt-5 mb-3 text-slate-100" {...props} />
          ),
          h3: ({ node, ...props }) => (
            <h3 className="text-lg font-semibold mt-4 mb-2 text-slate-100" {...props} />
          ),
          h4: ({ node, ...props }) => (
            <h4 className="text-base font-semibold mt-4 mb-2 text-slate-200" {...props} />
          ),
          
          // الفقرات
          p: ({ node, ...props }) => (
            <p className="mb-4 text-slate-300 leading-relaxed" {...props} />
          ),
          
          // الروابط
          // الروابط
// الروابط
a: ({ node, children, href, ...props }) => {
  // استخراج اسم التطبيق من النص أو الرابط
  const getAppName = (text, url) => {
    const textStr = String(text || '');
    const urlStr = String(url || '');
    // إذا كان النص يحتوي على أسماء معروفة
    if (textStr.includes('GitHub') || urlStr.includes('github.com')) return 'GitHub';
    if (textStr.includes('LinkedIn') || urlStr.includes('linkedin.com')) return 'LinkedIn';
    if (textStr.includes('Twitter') || urlStr.includes('twitter.com') || urlStr.includes('x.com')) return 'Twitter';
    if (textStr.includes('Portfolio') || urlStr.includes('My-Portfilio1')) return 'Portfolio';
    if (textStr.includes('YouTube') || urlStr.includes('youtube.com')) return 'YouTube';
    if (textStr.includes('Instagram') || urlStr.includes('instagram.com')) return 'Instagram';
    if (textStr.includes('Facebook') || urlStr.includes('facebook.com')) return 'Facebook';
    if (textStr.includes('Medium') || urlStr.includes('medium.com')) return 'Medium';
    if (textStr.includes('Stack Overflow') || urlStr.includes('stackoverflow.com')) return 'Stack Overflow';
    if (textStr.includes('Discord') || urlStr.includes('discord.com')) return 'Discord';
    if (textStr.includes('WhatsApp') || urlStr.includes('201063941971')) return 'WhatsApp';
    if (textStr.includes('ML(IBM)') || urlStr.includes('machine-learning-python-certificate.pdf')) return 'ML(IBM)';
    if (textStr.includes('Neural Network(DeepLearning.ai)') || urlStr.includes('neural-networks-certificate.pdf')) return 'Neural Network(DeepLearning.ai)';
    if (textStr.includes('AI for everyone(ITI)') || urlStr.includes('ai-for-everyone-certificate.pdf')) return 'AI for everyone(ITI)';
    if (textStr.includes('CV') || urlStr.includes('Mohamed%20Faiaal%20Resume.pdf')) return 'CV';
    
    // محاولة استخراج اسم النطاق
    try {
      const urlObj = new URL(urlStr);
      const domain = urlObj.hostname.replace('www.', '');
      const domainParts = domain.split('.');
      if (domainParts.length > 1) {
        return domainParts[0].charAt(0).toUpperCase() + domainParts[0].slice(1);
      }
    } catch (e) {
      // إذا لم يكن رابط صالح
    }
    
    // إذا كان النص قصيراً، استخدمه
    if (textStr.length < 30 && !textStr.includes('http')) {
      return textStr;
    }
    
    // افتراضي
    return 'Link';
  };
  
  const appName = getAppName(children, href);
  
  return (
    <a 
      href={href}
      className="inline-flex items-center gap-1.5 px-2 py-1 rounded-md bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 hover:text-blue-300 border border-blue-500/20 hover:border-blue-500/30 transition-all duration-200 group no-underline"
      target="_blank"
      rel="noopener noreferrer"
      {...props}
    >
      {/* أيقونة الرابط */}
      <i className="fas fa-external-link-alt text-xs opacity-70 group-hover:opacity-100"></i>
      
      {/* اسم التطبيق */}
      <span className="font-medium">{appName}</span>
      
      
    </a>
  );
},
          
          // القوائم غير المرقمة
          ul: ({ node, ...props }) => (
            <ul className="list-disc pl-6 mb-4 text-slate-300 space-y-1.5" {...props} />
          ),
          li: ({ node, ...props }) => (
            <li className="mb-1.5 leading-relaxed" {...props} />
          ),
          
          // القوائم المرقمة
          ol: ({ node, ...props }) => (
            <ol className="list-decimal pl-6 mb-4 text-slate-300 space-y-1.5" {...props} />
          ),
          
          // الكود المضمن (inline)
          code: ({ node, inline, className, children, ...props }) => {
            const match = /language-(\w+)/.exec(className || '');
            
            if (inline) {
              return (
                <code className="bg-slate-800/80 text-amber-300 px-2 py-1 rounded font-mono text-sm border border-slate-700/50" {...props}>
                  {children}
                </code>
              );
            }
            
            // كود بلوك بدون تظليل syntax
            return (
              <div className="relative my-5 rounded-lg overflow-hidden border border-slate-700/50 group">
                <div className="flex justify-between items-center bg-slate-900/90 px-4 py-2 border-b border-slate-700/50">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                  </div>
                  {match && (
                    <span className="text-xs text-slate-400 font-mono">{match[1]}</span>
                  )}
                  <button 
                    className="text-slate-400 hover:text-slate-300 transition-colors opacity-0 group-hover:opacity-100"
                    onClick={() => {
                      navigator.clipboard.writeText(String(children).replace(/\n$/, ''));
                    }}
                    title="Copy code"
                  >
                    <i className="fas fa-copy text-sm"></i>
                  </button>
                </div>
                <pre className="bg-slate-950 p-5 overflow-x-auto text-slate-300 font-mono text-sm leading-6 m-0">
                  <code className="block" {...props}>
                    {String(children).replace(/\n$/, '')}
                  </code>
                </pre>
              </div>
            );
          },
          
          // الاقتباسات
          blockquote: ({ node, ...props }) => (
            <blockquote className="border-l-4 border-indigo-500 pl-4 my-5 italic text-slate-400 bg-slate-800/30 py-3 rounded-r-lg" {...props} />
          ),
          
          // الخط الأفقي
          hr: ({ node, ...props }) => (
            <hr className="my-6 border-slate-700/50" {...props} />
          ),
          
          // النص السميك
          strong: ({ node, ...props }) => (
            <strong className="font-bold text-slate-200" {...props} />
          ),
          
          // النص المائل
          em: ({ node, ...props }) => (
            <em className="italic text-slate-300" {...props} />
          ),
          
          // النص المشطوب
          del: ({ node, ...props }) => (
            <del className="line-through text-slate-500" {...props} />
          ),
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
};

export default MarkdownResponse;
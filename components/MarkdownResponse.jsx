// MarkdownResponse.jsx
import ReactMarkdown from 'react-markdown';

const MarkdownResponse = ({ text }) => {
  return (
    <div className="prose prose-invert max-w-none">
      <ReactMarkdown
        components={{
          h1: ({node, ...props}) => <h1 className="text-xl font-bold mt-4 mb-2 text-slate-200" {...props} />,
          h2: ({node, ...props}) => <h2 className="text-lg font-semibold mt-3 mb-2 text-slate-200" {...props} />,
          p: ({node, ...props}) => <p className="mb-2 text-slate-300" {...props} />,
          ul: ({node, ...props}) => <ul className="list-disc pl-5 mb-3 text-slate-300" {...props} />,
          li: ({node, ...props}) => <li className="mb-1" {...props} />,
          code: ({node, inline, ...props}) => 
            inline ? 
              <code className="bg-slate-800 px-1.5 py-0.5 rounded text-amber-300" {...props} /> : 
              <code className="block bg-slate-900 p-3 rounded-lg my-2 text-sm text-slate-300" {...props} />,
          table: ({node, ...props}) => <table className="w-full border-collapse border border-slate-700 my-3" {...props} />,
          th: ({node, ...props}) => <th className="border border-slate-600 p-2 bg-slate-800 text-left" {...props} />,
          td: ({node, ...props}) => <td className="border border-slate-600 p-2" {...props} />,
        }}
      >
        {text}
      </ReactMarkdown>
    </div>
  );
};

// أضف هذا السطر الهام للتصدير
export default MarkdownResponse;
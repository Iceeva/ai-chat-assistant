import { useState, memo } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check } from 'lucide-react';
import { copyToClipboard } from '@/utils/helpers';

const CodeBlock = memo(function CodeBlock({ code, language }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await copyToClipboard(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayLanguage = language || 'code';

  return (
    <div className="code-block-wrapper">
      {/* Header */}
      <div className="code-block-header">
        <span>{displayLanguage}</span>
        <button onClick={handleCopy}>
          {copied ? (
            <><Check size={12} className="text-gpt-green" /> Copié !</>
          ) : (
            <><Copy size={12} /> Copier</>
          )}
        </button>
      </div>

      {/* Code */}
      <SyntaxHighlighter
        language={language || 'text'}
        style={oneDark}
        customStyle={{
          margin: 0,
          padding: '1rem',
          borderRadius: 0,
          fontSize: '13px',
          lineHeight: '1.6',
          background: '#1e1e1e',
        }}
        showLineNumbers={code.split('\n').length > 5}
        wrapLongLines
      >
        {code}
      </SyntaxHighlighter>
    </div>
  );
});

export default CodeBlock;

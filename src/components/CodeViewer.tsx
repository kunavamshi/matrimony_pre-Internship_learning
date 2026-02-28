import React, { useState } from 'react';

interface CodeViewerProps {
  title: string;
  description: string;
  code: string;
  language: 'typescript' | 'javascript' | 'html' | 'css';
}

const CodeViewer: React.FC<CodeViewerProps> = ({ title, description, code, language }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [showLineNumbers, setShowLineNumbers] = useState(true);
  const [fontSize, setFontSize] = useState(14);

  const getLanguageColor = (lang: string): string => {
    const colors: { [key: string]: string } = {
      typescript: '#3178c6',
      javascript: '#f7df1e',
      html: '#e34c26',
      css: '#1572b6'
    };
    return colors[lang] || '#666';
  };

  const formatCode = (Code: string): Array<{ number: number; content: string }> => {
    return Code.split('\n').map((line, index) => ({
      number: index + 1,
      content: line
    }));
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      // Visual feedback
      const button = document.getElementById('copy-button');
      if (button) {
        const originalText = button.textContent;
        button.textContent = '✓ Copied!';
        button.style.backgroundColor = '#28a745';
        setTimeout(() => {
          button.textContent = originalText;
          button.style.backgroundColor = '#007bff';
        }, 2000);
      }
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const toggleLineNumbers = () => {
    setShowLineNumbers(!showLineNumbers);
  };

  const changeFontSize = (delta: number) => {
    const newSize = Math.max(10, Math.min(24, fontSize + delta));
    setFontSize(newSize);
  };

  const codeLines = formatCode(code);

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      margin: '20px 0',
      overflow: 'hidden',
      backgroundColor: '#f9f9f9',
      fontFamily: 'Consolas, Monaco, monospace'
    }}>
      {/* Header with controls */}
      <div style={{
        backgroundColor: '#e9ecef',
        padding: '12px 16px',
        borderBottom: '1px solid #ddd',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <div style={{ flex: '1', minWidth: '200px' }}>
          <h4 style={{ margin: '0 0 8px 0', color: '#333' }}>{title}</h4>
          <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{description}</p>
        </div>
        
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          {/* Expand/Collapse */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            style={{
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            {isExpanded ? '▼ Collapse' : '▶ Expand'}
          </button>

          {/* Line Numbers Toggle */}
          <button
            onClick={toggleLineNumbers}
            style={{
              backgroundColor: showLineNumbers ? '#28a745' : '#6c757d',
              color: 'white',
              border: 'none',
              padding: '6px 12px',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '12px'
            }}
          >
            {showLineNumbers ? '📝 Hide Lines' : '📄 Show Lines'}
          </button>

          {/* Font Size Controls */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <button
              onClick={() => changeFontSize(-1)}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                width: '30px',
                height: '30px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              -
            </button>
            <span style={{ 
              fontSize: '12px', 
              color: '#666',
              minWidth: '40px',
              textAlign: 'center'
            }}>
              {fontSize}px
            </span>
            <button
              onClick={() => changeFontSize(1)}
              style={{
                backgroundColor: '#007bff',
                color: 'white',
                border: 'none',
                width: '30px',
                height: '30px',
                borderRadius: '4px',
                cursor: 'pointer',
                fontSize: '16px'
              }}
            >
              +
            </button>
          </div>
        </div>

        {/* Copy Button */}
        <button
          id="copy-button"
          onClick={handleCopy}
          style={{
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <span>📋</span>
          Copy Code
        </button>
      </div>

      {/* Code Display Area */}
      <div style={{
        position: 'relative',
        maxHeight: isExpanded ? '600px' : '300px',
        overflow: 'auto',
        transition: 'max-height 0.3s ease'
      }}>
        <div style={{
          display: 'flex',
          backgroundColor: '#282c34'
        }}>
          {/* Line Numbers */}
          {showLineNumbers && (
            <div style={{
              backgroundColor: '#1e1e1e',
              color: '#999',
              padding: '16px 8px',
              textAlign: 'right',
              userSelect: 'none',
              fontSize: `${fontSize}px`,
              lineHeight: '1.5',
              minWidth: '50px',
              borderRight: '1px solid #444'
            }}>
              {codeLines.map((line, index) => (
                <div key={index} style={{ height: `${fontSize * 1.5}px` }}>
                  {line.number}
                </div>
              ))}
            </div>
          )}

          {/* Code Content */}
          <pre style={{
            margin: '0',
            padding: '16px',
            overflow: 'auto',
            color: '#abb2bf',
            fontSize: `${fontSize}px`,
            lineHeight: '1.5',
            flexGrow: 1
          }}>
            <code style={{ 
              color: getLanguageColor(language),
              ...getLanguageStyle(language)
            }}>
              {code}
            </code>
          </pre>
        </div>
      </div>

      {/* Footer with info */}
      <div style={{
        backgroundColor: '#f1f3f4',
        padding: '8px 16px',
        borderTop: '1px solid #ddd',
        fontSize: '12px',
        color: '#666',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <span style={{ 
            backgroundColor: getLanguageColor(language),
            color: 'white',
            padding: '2px 8px',
            borderRadius: '12px',
            fontSize: '10px',
            fontWeight: 'bold',
            textTransform: 'uppercase'
          }}>
            {language}
          </span>
          <span style={{ marginLeft: '8px' }}>
            {codeLines.length} lines • {code.length} characters
          </span>
        </div>
        <div style={{ fontSize: '11px' }}>
          Press <strong>Ctrl+C</strong> to copy selected text
        </div>
      </div>
    </div>
  );
};

// Helper function to get language-specific styling
function getLanguageStyle(language: string) {
  const styles: { [key: string]: React.CSSProperties } = {
    typescript: {
      fontFamily: 'Consolas, Monaco, "Courier New", monospace',
      fontWeight: 'normal'
    },
    javascript: {
      fontFamily: 'Consolas, Monaco, "Courier New", monospace',
      fontWeight: 'normal'
    },
    html: {
      fontFamily: 'Consolas, Monaco, "Courier New", monospace',
      fontWeight: 'normal'
    },
    css: {
      fontFamily: 'Consolas, Monaco, "Courier New", monospace',
      fontWeight: 'normal'
    }
  };
  return styles[language] || {};
}

// Enhanced component for showing multiple code examples
const CodeViewerShowcase: React.FC = () => {
  const [selectedExample, setSelectedExample] = useState<number | null>(null);

  // All the examples from your Day 1 Event Handling
  const eventHandlingExamples = [
    {
      id: 1,
      title: 'Input Change Event',
      description: 'Handling text input changes with React.ChangeEvent',
      language: 'typescript' as const,
      code: `const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  setInputValue(e.target.value);
};`
    },
    {
      id: 2,
      title: 'Button Click with Parameters',
      description: 'Passing custom parameters to click handlers',
      language: 'typescript' as const,
      code: `const handleClick = (message: string) => {
  alert(\`Button clicked: \${message}\`);
  setClickCount(clickCount + 1);
};`
    },
    {
      id: 3,
      title: 'Form Submission',
      description: 'Preventing default form behavior with React.FormEvent',
      language: 'typescript' as const,
      code: `const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault(); // Prevent page reload
  console.log('Form submitted with:', inputValue);
};`
    },
    {
      id: 4,
      title: 'Select Change Event',
      description: 'Handling dropdown selection changes',
      language: 'typescript' as const,
      code: `const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
  setSelectedOption(e.target.value);
};`
    }
  ];

  const selectedExampleData = eventHandlingExamples.find(ex => ex.id === selectedExample);

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
        🖱️ Event Handling Examples - Day 1
      </h2>
      
      {/* Example Selector */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'center', 
        marginBottom: '30px',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        {eventHandlingExamples.map(example => (
          <button
            key={example.id}
            onClick={() => setSelectedExample(example.id === selectedExample ? null : example.id)}
            style={{
              padding: '12px 20px',
              backgroundColor: selectedExample === example.id ? '#007bff' : '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
              fontSize: '14px',
              transition: 'all 0.3s ease'
            }}
          >
            {example.title}
          </button>
        ))}
      </div>

      {/* Selected Example Display */}
      {selectedExampleData && (
        <div style={{
          border: '2px solid #007bff',
          borderRadius: '8px',
          padding: '20px',
          backgroundColor: '#f8f9fa'
        }}>
          <div style={{ marginBottom: '20px', textAlign: 'center' }}>
            <h3 style={{ color: '#007bff', margin: '0 0 10px 0' }}>
              👁️ {selectedExampleData.title}
            </h3>
            <p style={{ color: '#666', lineHeight: '1.5' }}>
              {selectedExampleData.description}
            </p>
          </div>
          
          <CodeViewer
            title={selectedExampleData.title}
            description={selectedExampleData.description}
            code={selectedExampleData.code}
            language={selectedExampleData.language}
          />
        </div>
      )}

      {/* Instructions */}
      {!selectedExampleData && (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px',
          backgroundColor: '#e9ecef',
          borderRadius: '8px',
          border: '2px dashed #ddd'
        }}>
          <h3 style={{ color: '#6c757d', marginBottom: '15px' }}>
            📋 Select an Example Above
          </h3>
          <p style={{ color: '#666', fontSize: '16px' }}>
            Click on any example to see the complete working code with:
          </p>
          <ul style={{ textAlign: 'left', maxWidth: '400px', margin: '0 auto' }}>
            <li style={{ marginBottom: '10px' }}>✅ <strong>Interactive code viewer</strong> with syntax highlighting</li>
            <li style={{ marginBottom: '10px' }}>✅ <strong>Copy to clipboard</strong> functionality</li>
            <li style={{ marginBottom: '10px' }}>✅ <strong>Line numbers</strong> toggle</li>
            <li style={{ marginBottom: '10px' }}>✅ <strong>Font size</strong> adjustment</li>
            <li style={{ marginBottom: '10px' }}>✅ <strong>Expand/collapse</strong> code view</li>
            <li style={{ marginBottom: '10px' }}>✅ <strong>Language-specific</strong> syntax highlighting</li>
          </ul>
        </div>
      )}
    </div>
  );
};

export default CodeViewerShowcase;

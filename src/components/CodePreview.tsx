import React, { useState } from 'react';

interface CodeExample {
  title: string;
  description: string;
  code: string;
  language: 'typescript' | 'javascript' | 'html' | 'css';
}

const CodePreview: React.FC<{ example: CodeExample }> = ({ example }) => {
  const [isCopied, setIsCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(example.code);
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      margin: '20px 0',
      overflow: 'hidden',
      backgroundColor: '#f9f9f9'
    }}>
      {/* Header */}
      <div style={{
        backgroundColor: '#e9ecef',
        padding: '12px 16px',
        borderBottom: '1px solid #ddd',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div>
          <h4 style={{ margin: '0 0 4px 0', color: '#333' }}>{example.title}</h4>
          <p style={{ margin: '0', color: '#666', fontSize: '14px' }}>{example.description}</p>
        </div>
        <button
          onClick={handleCopy}
          style={{
            backgroundColor: isCopied ? '#28a745' : '#007bff',
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px',
            transition: 'background-color 0.3s ease'
          }}
        >
          {isCopied ? '✓ Copied!' : '📋 Copy Code'}
        </button>
      </div>

      {/* Code Display */}
      <div style={{
        backgroundColor: '#282c34',
        position: 'relative'
      }}>
        <pre style={{
          margin: '0',
          padding: '16px',
          overflow: 'auto',
          color: '#abb2bf',
          fontSize: '14px',
          lineHeight: '1.5'
        }}>
          <code>{example.code}</code>
        </pre>
      </div>

      {/* Language Badge */}
      <div style={{
        position: 'absolute',
        top: '12px',
        right: '12px',
        backgroundColor: getLanguageColor(example.language),
        color: 'white',
        padding: '2px 8px',
        borderRadius: '12px',
        fontSize: '11px',
        fontWeight: 'bold',
        textTransform: 'uppercase'
      }}>
        {example.language}
      </div>
    </div>
  );
};

function getLanguageColor(language: string): string {
  const colors: { [key: string]: string } = {
    typescript: '#3178c6',
    javascript: '#f7df1e',
    html: '#e34c26',
    css: '#1572b6'
  };
  return colors[language] || '#666';
}

// Examples for preview
const codeExamples: CodeExample[] = [
  {
    title: 'React Functional Component',
    description: 'Basic functional component with TypeScript interface',
    language: 'typescript',
    code: `import React from 'react';

interface GreetingProps {
  name: string;
  age?: number;
}

const Greeting: React.FC<GreetingProps> = ({ name, age = 0 }) => {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      <p>You are {age} years old.</p>
    </div>
  );
};

export default Greeting;`
  },
  {
    title: 'useState Hook',
    description: 'State management with useState hook',
    language: 'typescript',
    code: `import React, { useState } from 'react';

const Counter: React.FC = () => {
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
};`
  },
  {
    title: 'useEffect Hook',
    description: 'Side effects with useEffect hook',
    language: 'typescript',
    code: `import React, { useState, useEffect } from 'react';

const DataFetcher: React.FC = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.example.com/data')
      .then(response => response.json())
      .then(data => {
        setData(data);
        setLoading(false);
      });
  }, []); // Empty array = run once

  if (loading) return <p>Loading...</p>;
  return <div>Data: {JSON.stringify(data)}</div>;
};`
  },
  {
    title: 'Custom Hook',
    description: 'Reusable custom hook for API calls',
    language: 'typescript',
    code: `import { useState, useEffect } from 'react';

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

const useApi = <T,>(url: string): UseApiResult<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [url]);

  return { data, loading, error };
};`
  },
  {
    title: 'Context API',
    description: 'Global state management with Context',
    language: 'typescript',
    code: `import React, { createContext, useContext, useState } from 'react';

interface AppContextType {
  user: { name: string } | null;
  theme: 'light' | 'dark';
  setUser: (user: { name: string }) => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ name: string } | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <AppContext.Provider value={{ user, theme, setUser, toggleTheme }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};`
  },
  {
    title: 'API Integration',
    description: 'Fetching and displaying data from external API',
    language: 'typescript',
    code: `import React, { useState, useEffect } from 'react';

const UserList: React.FC = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div>
      <button onClick={fetchUsers} disabled={loading}>
        {loading ? 'Loading...' : 'Refresh Users'}
      </button>
      {users.map(user => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  );
};`
  },
  {
    title: 'Form Handling',
    description: 'Controlled form with validation',
    language: 'typescript',
    code: `import React, { useState } from 'react';

interface FormData {
  name: string;
  email: string;
  age: string;
}

const UserForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    age: ''
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation
    const newErrors: Partial<FormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.includes('@')) newErrors.email = 'Invalid email';
    
    if (Object.keys(newErrors).length === 0) {
      console.log('Form submitted:', formData);
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="name" value={formData.name} onChange={handleChange} />
      {errors.name && <span style={{color: 'red'}}>{errors.name}</span>}
      
      <input name="email" value={formData.email} onChange={handleChange} />
      {errors.email && <span style={{color: 'red'}}>{errors.email}</span>}
      
      <input name="age" value={formData.age} onChange={handleChange} />
      
      <button type="submit">Submit</button>
    </form>
  );
};`
  },
  {
    title: 'Routing Setup',
    description: 'React Router configuration with dynamic routes',
    language: 'typescript',
    code: `import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/users">Users</Link>
        <Link to="/posts">Posts</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users" element={<UserList />} />
        <Route path="/users/:id" element={<UserProfile />} />
        <Route path="/posts" element={<PostList />} />
        <Route path="/posts/:id" element={<PostDetail />} />
      </Routes>
    </BrowserRouter>
  );
};`
  },
  {
    title: 'Database Model (Sequelize)',
    description: 'Sequelize model definition with validations',
    language: 'javascript',
    code: `const { Sequelize, DataTypes } = require('sequelize');

const User = sequelize.define('User', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  name: {
    type: DataTypes.STRING(100),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [2, 100]
    }
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: false,
    unique: true,
    validate: {
      isEmail: true
    }
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: {
      min: 1,
      max: 120
    }
  }
}, {
  tableName: 'users',
  timestamps: true
});`
  }
];

const CodePreviewShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredExamples = selectedCategory === 'all' 
    ? codeExamples 
    : codeExamples.filter(example => {
        if (selectedCategory === 'react') return ['typescript'].includes(example.language);
        if (selectedCategory === 'hooks') return ['typescript'].includes(example.language);
        if (selectedCategory === 'api') return ['typescript'].includes(example.language);
        if (selectedCategory === 'database') return ['javascript'].includes(example.language);
        return true;
      });

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>
        🚀 React TypeScript Code Examples
      </h2>
      
      {/* Category Filter */}
      <div style={{ textAlign: 'center', marginBottom: '30px' }}>
        <button
          onClick={() => setSelectedCategory('all')}
          style={{
            margin: '0 5px',
            padding: '8px 16px',
            backgroundColor: selectedCategory === 'all' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          All Examples
        </button>
        <button
          onClick={() => setSelectedCategory('react')}
          style={{
            margin: '0 5px',
            padding: '8px 16px',
            backgroundColor: selectedCategory === 'react' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          React Components
        </button>
        <button
          onClick={() => setSelectedCategory('hooks')}
          style={{
            margin: '0 5px',
            padding: '8px 16px',
            backgroundColor: selectedCategory === 'hooks' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Hooks
        </button>
        <button
          onClick={() => setSelectedCategory('api')}
          style={{
            margin: '0 5px',
            padding: '8px 16px',
            backgroundColor: selectedCategory === 'api' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          API Integration
        </button>
        <button
          onClick={() => setSelectedCategory('database')}
          style={{
            margin: '0 5px',
            padding: '8px 16px',
            backgroundColor: selectedCategory === 'database' ? '#007bff' : '#6c757d',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Database
        </button>
      </div>

      {/* Code Examples */}
      <div>
        {filteredExamples.map((example, index) => (
          <CodePreview key={index} example={example} />
        ))}
      </div>
    </div>
  );
};

export default CodePreviewShowcase;

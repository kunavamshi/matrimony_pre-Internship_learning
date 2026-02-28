import React, { useState, useContext, createContext, useCallback, useMemo, ReactNode, Component, ErrorInfo } from 'react';

// Example 1: State Management Patterns - Context API
interface AppContextType {
  user: { name: string; email: string } | null;
  theme: 'light' | 'dark';
  login: (name: string, email: string) => void;
  logout: () => void;
  toggleTheme: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const login = useCallback((name: string, email: string) => {
    setUser({ name, email });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  }, []);

  const value = useMemo(() => ({
    user,
    theme,
    login,
    logout,
    toggleTheme
  }), [user, theme, login, logout, toggleTheme]);

  return (
    <AppContext.Provider value={value}>
      <div style={{ 
        background: theme === 'light' ? '#fff' : '#333', 
        color: theme === 'light' ? '#333' : '#fff',
        padding: '20px',
        minHeight: '200px'
      }}>
        {children}
      </div>
    </AppContext.Provider>
  );
};

const ContextExample: React.FC = () => {
  const { user, theme, login, logout, toggleTheme } = useAppContext();

  return (
    <div className="example-box" style={{ 
      background: theme === 'light' ? '#fff' : '#333', 
      color: theme === 'light' ? '#333' : '#fff',
      border: `1px solid ${theme === 'light' ? '#ddd' : '#555'}`
    }}>
      <h3 className="example-title">Context API State Management</h3>
      <p>Current Theme: <strong>{theme}</strong></p>
      <button 
        onClick={toggleTheme}
        style={{
          background: theme === 'light' ? '#007bff' : '#0056b3',
          color: '#fff',
          border: 'none',
          padding: '8px 16px',
          borderRadius: '4px',
          cursor: 'pointer'
        }}
      >
        Toggle Theme
      </button>
      
      {user ? (
        <div>
          <p>Welcome, {user.name}!</p>
          <p>Email: {user.email}</p>
          <button 
            onClick={logout}
            style={{
              background: '#dc3545',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer',
              marginLeft: '10px'
            }}
          >
            Logout
          </button>
        </div>
      ) : (
        <div>
          <p>Please login</p>
          <button 
            onClick={() => login('John Doe', 'john@example.com')}
            style={{
              background: '#28a745',
              color: '#fff',
              border: 'none',
              padding: '8px 16px',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            Login as John
          </button>
        </div>
      )}
      
      <div style={{ marginTop: '20px' }}>
        <p><strong>Benefits of Context API:</strong></p>
        <ul style={{ textAlign: 'left' }}>
          <li>Avoids prop drilling</li>
          <li>Global state management</li>
          <li>Easy to share state across components</li>
          <li>Performance optimized with useMemo/useCallback</li>
        </ul>
      </div>
    </div>
  );
};

// Example 2: Performance Optimization
interface ExpensiveComponentProps {
  count: number;
  onIncrement: () => void;
}

// React.memo prevents re-render if props haven't changed
const ExpensiveComponent = React.memo<ExpensiveComponentProps>(({ count, onIncrement }) => {
  console.log('ExpensiveComponent rendered');
  
  // Simulate expensive calculation
  const expensiveValue = useMemo(() => {
    console.log('Running expensive calculation...');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    return result;
  }, []); // Empty dependency = runs once

  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0' }}>
      <p>Expensive Component</p>
      <p>Count: {count}</p>
      <p>Expensive Value: {expensiveValue}</p>
      <button onClick={onIncrement}>Increment from Expensive</button>
    </div>
  );
});

const PerformanceExample: React.FC = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // useCallback memoizes the function
  const handleIncrement = useCallback(() => {
    setCount(prev => prev + 1);
  }, []);

  // useMemo memoizes the calculated value
  const doubledCount = useMemo(() => {
    console.log('Calculating doubled count...');
    return count * 2;
  }, [count]);

  return (
    <div className="example-box">
      <h3 className="example-title">Performance Optimization</h3>
      
      <div>
        <p>Count: {count}</p>
        <p>Doubled Count: {doubledCount}</p>
        <p>Name: {name}</p>
        
        <button onClick={() => setCount(count + 1)}>Increment Count</button>
        <input 
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type name (triggers re-render)"
        />
      </div>

      <ExpensiveComponent count={count} onIncrement={handleIncrement} />
      
      <div style={{ marginTop: '20px' }}>
        <p><strong>Performance Techniques:</strong></p>
        <ul style={{ textAlign: 'left' }}>
          <li><strong>React.memo:</strong> Prevents unnecessary re-renders</li>
          <li><strong>useMemo:</strong> Caches expensive calculations</li>
          <li><strong>useCallback:</strong> Caches function references</li>
          <li><strong>Check console:</strong> Notice when components re-render</li>
        </ul>
      </div>
    </div>
  );
};

// Example 3: Error Handling
interface ErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<
  { children: ReactNode; fallback?: ReactNode },
  ErrorBoundaryState
> {
  constructor(props: { children: ReactNode; fallback?: ReactNode }) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary">
          <h2>Something went wrong!</h2>
          <details style={{ whiteSpace: 'pre-wrap' }}>
            {this.state.error && this.state.error.toString()}
          </details>
          <button onClick={() => this.setState({ hasError: false, error: null })}>
            Try again
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}

const BuggyComponent: React.FC<{ shouldError?: boolean }> = ({ shouldError = false }) => {
  if (shouldError) {
    throw new Error('This is a test error!');
  }

  return (
    <div>
      <p>This component works fine!</p>
      <p>Toggle the error to see the boundary in action.</p>
    </div>
  );
};

const ErrorHandlingExample: React.FC = () => {
  const [shouldError, setShouldError] = useState(false);

  return (
    <div className="example-box">
      <h3 className="example-title">Error Handling with Error Boundaries</h3>
      
      <button onClick={() => setShouldError(!shouldError)}>
        {shouldError ? 'Fix Error' : 'Trigger Error'}
      </button>

      <ErrorBoundary>
        <BuggyComponent shouldError={shouldError} />
      </ErrorBoundary>

      <div style={{ marginTop: '20px' }}>
        <p><strong>Error Boundary Benefits:</strong></p>
        <ul style={{ textAlign: 'left' }}>
          <li>Catches JavaScript errors in component tree</li>
          <li>Provides graceful fallback UI</li>
          <li>Prevents app crashes</li>
          <li>Logs errors for debugging</li>
        </ul>
      </div>
    </div>
  );
};

// Example 4: Scalable Folder Structure (Demonstrated in code organization)
// This example shows how to structure a feature-based component

// API Layer (Service Pattern)
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const todoService = {
  getTodos: async (): Promise<Todo[]> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    return [
      { id: 1, title: 'Learn React', completed: true },
      { id: 2, title: 'Learn TypeScript', completed: false },
      { id: 3, title: 'Build awesome projects', completed: false }
    ];
  },
  
  addTodo: async (title: string): Promise<Todo> => {
    await new Promise(resolve => setTimeout(resolve, 500));
    return { id: Date.now(), title, completed: false };
  }
};

// Custom hook for todo logic
const useTodos = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  const loadTodos = useCallback(async () => {
    setLoading(true);
    try {
      const data = await todoService.getTodos();
      setTodos(data);
    } catch (error) {
      console.error('Failed to load todos:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const addTodo = useCallback(async (title: string) => {
    try {
      const newTodo = await todoService.addTodo(title);
      setTodos(prev => [...prev, newTodo]);
    } catch (error) {
      console.error('Failed to add todo:', error);
    }
  }, []);

  return { todos, loading, loadTodos, addTodo };
};

// Todo Components
const TodoList: React.FC<{ todos: Todo[] }> = ({ todos }) => (
  <ul>
    {todos.map(todo => (
      <li key={todo.id} style={{ 
        textDecoration: todo.completed ? 'line-through' : 'none',
        margin: '5px 0'
      }}>
        {todo.title}
      </li>
    ))}
  </ul>
);

const TodoForm: React.FC<{ onAdd: (title: string) => void }> = ({ onAdd }) => {
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title);
      setTitle('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Add new todo..."
        style={{ marginRight: '10px' }}
      />
      <button type="submit">Add</button>
    </form>
  );
};

const TodoFeature: React.FC = () => {
  const { todos, loading, loadTodos, addTodo } = useTodos();

  React.useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  return (
    <div className="example-box">
      <h3 className="example-title">Scalable Feature Structure</h3>
      
      <TodoForm onAdd={addTodo} />
      
      {loading ? (
        <p>Loading todos...</p>
      ) : (
        <TodoList todos={todos} />
      )}

      <div style={{ marginTop: '20px' }}>
        <p><strong>Feature-Based Structure:</strong></p>
        <ul style={{ textAlign: 'left' }}>
          <li><strong>Service Layer:</strong> API calls separated from UI</li>
          <li><strong>Custom Hooks:</strong> Business logic encapsulated</li>
          <li><strong>Component Composition:</strong> Small, reusable components</li>
          <li><strong>TypeScript:</strong> Type safety throughout</li>
        </ul>
      </div>
    </div>
  );
};

// Example 5: Environment Configuration
const EnvironmentExample: React.FC = () => {
  const [envInfo, setEnvInfo] = useState<Record<string, string>>({});

  React.useEffect(() => {
    // Simulate environment variables (in real app, these come from .env files)
    const envVars = {
      'NODE_ENV': process.env.NODE_ENV || 'development',
      'API_BASE_URL': process.env.REACT_APP_API_URL || 'http://localhost:3001',
      'APP_VERSION': process.env.REACT_APP_VERSION || '1.0.0',
      'DEBUG_MODE': process.env.REACT_APP_DEBUG || 'true'
    };
    setEnvInfo(envVars);
  }, []);

  return (
    <div className="example-box">
      <h3 className="example-title">Environment Configuration</h3>
      
      <div>
        <h4>Current Environment Variables:</h4>
        {Object.entries(envInfo).map(([key, value]) => (
          <p key={key}>
            <strong>{key}:</strong> {value}
          </p>
        ))}
      </div>

      <div style={{ marginTop: '20px' }}>
        <p><strong>Environment Setup:</strong></p>
        <ul style={{ textAlign: 'left' }}>
          <li>Create <code>.env</code> files for different environments</li>
          <li>Use <code>REACT_APP_</code> prefix for Create React App</li>
          <li>Access via <code>process.env.VARIABLE_NAME</code></li>
          <li>Separate development, staging, production configs</li>
        </ul>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Example .env files:</h4>
        <pre style={{ 
          background: '#f5f5f5', 
          padding: '10px', 
          borderRadius: '4px',
          fontSize: '12px'
        }}>
{`# .env.development
REACT_APP_API_URL=http://localhost:3001
REACT_APP_DEBUG=true

# .env.production  
REACT_APP_API_URL=https://api.example.com
REACT_APP_DEBUG=false`}
        </pre>
      </div>
    </div>
  );
};

// Main Day4 Component
const Day4: React.FC = () => {
  return (
    <div className="day-container">
      <h2 className="day-title">Day 4 - Production-Level Skills</h2>
      
      <AppProvider>
        <ContextExample />
      </AppProvider>
      
      <PerformanceExample />
      <ErrorHandlingExample />
      <TodoFeature />
      <EnvironmentExample />
    </div>
  );
};

export default Day4;

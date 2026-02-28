import React, { useState, useEffect, useRef, useCallback, useMemo } from 'react';

// Example 1: useEffect (Very Important)
const UseEffectExample: React.FC = () => {
  const [count, setCount] = useState(0);
  const [data, setData] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Equivalent to Angular ngOnInit/ngOnChanges
  useEffect(() => {
    console.log('Component mounted (like ngOnInit)');
    return () => {
      console.log('Component will unmount (like ngOnDestroy)');
    };
  }, []); // Empty dependency array = runs once

  // Runs when count changes (like ngOnChanges)
  useEffect(() => {
    console.log('Count changed:', count);
    if (count > 5) {
      console.log('Count is greater than 5!');
    }
  }, [count]); // Dependency array with count

  // Simulating API call
  useEffect(() => {
    if (count > 0) {
      setLoading(true);
      const timer = setTimeout(() => {
        setData([`Item ${count}`, `Item ${count + 1}`, `Item ${count + 2}`]);
        setLoading(false);
      }, 1000);

      // Cleanup function to avoid memory leaks
      return () => clearTimeout(timer);
    }
  }, [count]);

  return (
    <div className="example-box">
      <h3 className="example-title">useEffect Examples</h3>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      
      {loading && <p>Loading data...</p>}
      {data.length > 0 && (
        <ul>
          {data.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      )}
      
      <p><strong>Console:</strong> Check browser console for lifecycle logs</p>
    </div>
  );
};

// Example 2: useRef
const UseRefExample: React.FC = () => {
  const [count, setCount] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const countRef = useRef(0); // Stores mutable value that doesn't trigger re-render
  const renderCountRef = useRef(0);

  // Increment render count on every render
  renderCountRef.current += 1;

  const focusInput = () => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  const incrementMutableCount = () => {
    countRef.current += 1;
    console.log('Mutable count:', countRef.current);
    // Force re-render to show the mutable count
    setCount(count + 1);
  };

  return (
    <div className="example-box">
      <h3 className="example-title">useRef Examples</h3>
      
      <div>
        <p>State Count: {count}</p>
        <p>Mutable Count (ref): {countRef.current}</p>
        <p>Render Count: {renderCountRef.current}</p>
      </div>

      <div>
        <input 
          ref={inputRef} 
          type="text" 
          placeholder="Focus me with button"
        />
        <button onClick={focusInput}>Focus Input</button>
      </div>

      <div>
        <button onClick={incrementMutableCount}>
          Increment Both Counts
        </button>
      </div>

      <p><strong>Key Points:</strong></p>
      <ul style={{ textAlign: 'left' }}>
        <li>useRef for DOM access</li>
        <li>Storing mutable values without re-renders</li>
        <li>Preventing unnecessary re-renders</li>
      </ul>
    </div>
  );
};

// Example 3: Custom Hooks
interface UseCounterReturn {
  count: number;
  increment: () => void;
  decrement: () => void;
  reset: () => void;
}

const useCounter = (initialValue: number = 0): UseCounterReturn => {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => setCount(prev => prev + 1), []);
  const decrement = useCallback(() => setCount(prev => prev - 1), []);
  const reset = useCallback(() => setCount(initialValue), [initialValue]);

  return { count, increment, decrement, reset };
};

interface UseApiDataReturn<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

const useApiData = <T,>(url: string): UseApiDataReturn<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      const mockData = { id: 1, name: 'Sample Data', url } as T;
      setData(mockData);
    } catch (err) {
      setError('Failed to fetch data');
    } finally {
      setLoading(false);
    }
  }, [url]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};

const CustomHooksExample: React.FC = () => {
  const counter = useCounter(10);
  const { data, loading, error, refetch } = useApiData<{ id: number; name: string; url: string }>('/api/sample');

  return (
    <div className="example-box">
      <h3 className="example-title">Custom Hooks Examples</h3>
      
      <div>
        <h4>useCounter Hook:</h4>
        <p>Count: {counter.count}</p>
        <button onClick={counter.increment}>+</button>
        <button onClick={counter.decrement}>-</button>
        <button onClick={counter.reset}>Reset</button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>useApiData Hook:</h4>
        {loading && <p>Loading...</p>}
        {error && <p style={{ color: 'red' }}>Error: {error}</p>}
        {data && (
          <div>
            <p>ID: {data.id}</p>
            <p>Name: {data.name}</p>
            <p>URL: {data.url}</p>
          </div>
        )}
        <button onClick={refetch}>Refetch Data</button>
      </div>

      <p><strong>Benefits:</strong></p>
      <ul style={{ textAlign: 'left' }}>
        <li>Reusable logic across components</li>
        <li>Separation of business logic from UI</li>
        <li>Easier testing and maintenance</li>
      </ul>
    </div>
  );
};

// Example 4: Conditional Rendering Patterns
const ConditionalRenderingExample: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userRole, setUserRole] = useState<'guest' | 'user' | 'admin'>('guest');
  const [showContent, setShowContent] = useState(true);

  // Early return pattern
  if (!showContent) {
    return (
      <div className="example-box">
        <h3 className="example-title">Conditional Rendering</h3>
        <p>Content is hidden. <button onClick={() => setShowContent(true)}>Show Content</button></p>
      </div>
    );
  }

  return (
    <div className="example-box">
      <h3 className="example-title">Conditional Rendering Patterns</h3>
      
      <div>
        <h4>Ternary Operator:</h4>
        {isLoggedIn ? (
          <p>Welcome back, User!</p>
        ) : (
          <p>Please log in to continue.</p>
        )}
        
        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>
          {isLoggedIn ? 'Logout' : 'Login'}
        </button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Logical AND Rendering:</h4>
        {isLoggedIn && <p>You have access to premium content.</p>}
        {!isLoggedIn && <p>Please login to access premium content.</p>}
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Complex Conditions:</h4>
        {userRole === 'admin' && <p>Admin Dashboard Access</p>}
        {userRole === 'user' && <p>User Dashboard Access</p>}
        {userRole === 'guest' && <p>Limited Access</p>}
        
        <select 
          value={userRole} 
          onChange={(e) => setUserRole(e.target.value as any)}
        >
          <option value="guest">Guest</option>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      <div style={{ marginTop: '20px' }}>
        <button onClick={() => setShowContent(false)}>
          Hide Content (Early Return Example)
        </button>
      </div>
    </div>
  );
};

// Example 5: Performance Optimization Preview
const PerformanceExample: React.FC = () => {
  const [count, setCount] = useState(0);
  const [name, setName] = useState('');

  // Expensive calculation that should be memoized
  const expensiveCalculation = useMemo(() => {
    console.log('Running expensive calculation...');
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    return result;
  }, []); // Empty dependency = runs once

  // Function that should be memoized
  const handleClick = useCallback(() => {
    console.log('Button clicked');
  }, []); // Empty dependency = stable function reference

  return (
    <div className="example-box">
      <h3 className="example-title">Performance Optimization Preview</h3>
      
      <p>Count: {count}</p>
      <p>Name: {name}</p>
      <p>Expensive Calculation Result: {expensiveCalculation}</p>
      
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <input 
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Type name"
      />
      <button onClick={handleClick}>Log Click</button>
      
      <p><strong>Check console:</strong> Notice expensive calculation runs only once</p>
    </div>
  );
};

// Main Day2 Component
const Day2: React.FC = () => {
  return (
    <div className="day-container">
      <h2 className="day-title">Day 2 - Hooks & Lifecycle Thinking</h2>
      
      <UseEffectExample />
      <UseRefExample />
      <CustomHooksExample />
      <ConditionalRenderingExample />
      <PerformanceExample />
    </div>
  );
};

export default Day2;

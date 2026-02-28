import React, { useState, useEffect } from 'react';
import { Link, Routes, Route, useParams } from 'react-router-dom';

// Example 1: API Integration
interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
}

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const ApiIntegrationExample: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Using fetch API
  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/users');
      if (!response.ok) throw new Error('Failed to fetch users');
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  // Using async/await with error handling
  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/posts');
      if (!response.ok) throw new Error('Failed to fetch posts');
      const data = await response.json();
      setPosts(data.slice(0, 5)); // Limit to first 5 posts
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
    fetchPosts();
  }, []);

  return (
    <div className="example-box">
      <h3 className="example-title">API Integration Examples</h3>
      
      <div style={{ marginBottom: '20px' }}>
        <button onClick={fetchUsers}>Refresh Users</button>
        <button onClick={fetchPosts}>Refresh Posts</button>
      </div>

      {loading && <p>Loading data...</p>}
      {error && <p style={{ color: 'red' }}>Error: {error}</p>}

      <div>
        <h4>Users (from API):</h4>
        {users.map(user => (
          <div key={user.id} style={{ border: '1px solid #ccc', margin: '5px', padding: '10px' }}>
            <strong>{user.name}</strong> - {user.email}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Posts (from API):</h4>
        {posts.map(post => (
          <div key={post.id} style={{ border: '1px solid #ccc', margin: '5px', padding: '10px' }}>
            <strong>{post.title}</strong>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

// Example 2: Routing Setup
const HomePage: React.FC = () => {
  return (
    <div className="example-box">
      <h3 className="example-title">Home Page</h3>
      <p>Welcome to the routing example!</p>
      <nav>
        <Link to="/users/1">User 1</Link> | 
        <Link to="/users/2">User 2</Link> | 
        <Link to="/posts/1">Post 1</Link>
      </nav>
    </div>
  );
};

const UserPage: React.FC = () => {
  const { userId } = useParams<{ userId: string }>();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (userId) {
      fetch(`https://jsonplaceholder.typicode.com/users/${userId}`)
        .then(response => response.json())
        .then(data => {
          setUser(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching user:', error);
          setLoading(false);
        });
    }
  }, [userId]);

  if (loading) return <div className="example-box"><p>Loading user...</p></div>;
  if (!user) return <div className="example-box"><p>User not found</p></div>;

  return (
    <div className="example-box">
      <h3 className="example-title">User Profile</h3>
      <p><strong>ID:</strong> {user.id}</p>
      <p><strong>Name:</strong> {user.name}</p>
      <p><strong>Email:</strong> {user.email}</p>
      <p><strong>Phone:</strong> {user.phone}</p>
      <Link to="/routing">Back to Home</Link>
    </div>
  );
};

const PostPage: React.FC = () => {
  const { postId } = useParams<{ postId: string }>();
  const [post, setPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (postId) {
      fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`)
        .then(response => response.json())
        .then(data => {
          setPost(data);
          setLoading(false);
        })
        .catch(error => {
          console.error('Error fetching post:', error);
          setLoading(false);
        });
    }
  }, [postId]);

  if (loading) return <div className="example-box"><p>Loading post...</p></div>;
  if (!post) return <div className="example-box"><p>Post not found</p></div>;

  return (
    <div className="example-box">
      <h3 className="example-title">Post Details</h3>
      <p><strong>ID:</strong> {post.id}</p>
      <p><strong>Title:</strong> {post.title}</p>
      <p><strong>Content:</strong> {post.body}</p>
      <Link to="/routing">Back to Home</Link>
    </div>
  );
};

const RoutingExample: React.FC = () => {
  return (
    <div className="example-box">
      <h3 className="example-title">Routing Examples</h3>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/users/:userId" element={<UserPage />} />
        <Route path="/posts/:postId" element={<PostPage />} />
      </Routes>
    </div>
  );
};

// Example 3: Forms Handling
interface FormData {
  name: string;
  email: string;
  age: string;
  newsletter: boolean;
}

const FormsExample: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    age: '',
    newsletter: false
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};
    
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }
    
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid';
    }
    
    if (!formData.age.trim()) {
      newErrors.age = 'Age is required';
    } else if (isNaN(Number(formData.age)) || Number(formData.age) < 1) {
      newErrors.age = 'Age must be a positive number';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSubmitted(true);
      console.log('Form submitted:', formData);
      // Reset form after successful submission
      setTimeout(() => {
        setFormData({ name: '', email: '', age: '', newsletter: false });
        setSubmitted(false);
      }, 3000);
    }
  };

  if (submitted) {
    return (
      <div className="example-box">
        <h3 className="example-title">Form Submitted Successfully!</h3>
        <p>Thank you, {formData.name}!</p>
        <button onClick={() => setSubmitted(false)}>Submit Another</button>
      </div>
    );
  }

  return (
    <div className="example-box">
      <h3 className="example-title">Forms Handling Example</h3>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label>Name: </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
          />
          {errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Email: </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
          />
          {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>Age: </label>
          <input
            type="text"
            name="age"
            value={formData.age}
            onChange={handleInputChange}
          />
          {errors.age && <p style={{ color: 'red' }}>{errors.age}</p>}
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label>
            <input
              type="checkbox"
              name="newsletter"
              checked={formData.newsletter}
              onChange={handleInputChange}
            />
            Subscribe to newsletter
          </label>
        </div>

        <button type="submit">Submit Form</button>
      </form>

      <div style={{ marginTop: '20px' }}>
        <h4>Current Form Data:</h4>
        <pre>{JSON.stringify(formData, null, 2)}</pre>
      </div>
    </div>
  );
};

// Example 4: Reusable UI Components
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'small' | 'medium' | 'large';
  onClick?: () => void;
  children: React.ReactNode;
  disabled?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  size = 'medium', 
  onClick, 
  children, 
  disabled = false 
}) => {
  const getStyles = () => {
    const baseStyles = {
      border: 'none',
      borderRadius: '4px',
      cursor: disabled ? 'not-allowed' : 'pointer',
      margin: '5px',
      transition: 'all 0.3s ease'
    };

    const sizeStyles = {
      small: { padding: '4px 8px', fontSize: '12px' },
      medium: { padding: '8px 16px', fontSize: '14px' },
      large: { padding: '12px 24px', fontSize: '16px' }
    };

    const variantStyles = {
      primary: { 
        backgroundColor: disabled ? '#ccc' : '#007bff', 
        color: 'white' 
      },
      secondary: { 
        backgroundColor: disabled ? '#ccc' : '#6c757d', 
        color: 'white' 
      },
      danger: { 
        backgroundColor: disabled ? '#ccc' : '#dc3545', 
        color: 'white' 
      }
    };

    return { ...baseStyles, ...sizeStyles[size], ...variantStyles[variant] };
  };

  return (
    <button style={getStyles()} onClick={onClick} disabled={disabled}>
      {children}
    </button>
  );
};

interface CardProps {
  title?: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Card: React.FC<CardProps> = ({ title, children, footer }) => {
  return (
    <div style={{
      border: '1px solid #ddd',
      borderRadius: '8px',
      padding: '16px',
      margin: '10px 0',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    }}>
      {title && (
        <h4 style={{ marginTop: 0, marginBottom: '16px' }}>{title}</h4>
      )}
      <div>{children}</div>
      {footer && (
        <div style={{ 
          marginTop: '16px', 
          paddingTop: '16px', 
          borderTop: '1px solid #eee' 
        }}>
          {footer}
        </div>
      )}
    </div>
  );
};

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.5)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000
    }}>
      <div style={{
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        maxWidth: '500px',
        width: '90%',
        maxHeight: '80vh',
        overflow: 'auto'
      }}>
        {title && (
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            marginBottom: '16px'
          }}>
            <h3 style={{ margin: 0 }}>{title}</h3>
            <Button variant="secondary" onClick={onClose}>×</Button>
          </div>
        )}
        <div>{children}</div>
      </div>
    </div>
  );
};

const ReusableComponentsExample: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [count, setCount] = useState(0);

  return (
    <div className="example-box">
      <h3 className="example-title">Reusable UI Components</h3>
      
      <div>
        <h4>Button Components:</h4>
        <Button variant="primary" size="small">Small Primary</Button>
        <Button variant="primary" size="medium">Medium Primary</Button>
        <Button variant="primary" size="large">Large Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="danger">Danger</Button>
        <Button disabled>Disabled</Button>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Card Components:</h4>
        <Card title="User Card" footer={<Button variant="primary">View Profile</Button>}>
          <p>This is a reusable card component with title and footer.</p>
          <p>It can contain any content you want to display.</p>
        </Card>

        <Card title="Counter Card">
          <p>Count: {count}</p>
          <Button onClick={() => setCount(count + 1)}>Increment</Button>
          <Button onClick={() => setCount(count - 1)}>Decrement</Button>
        </Card>
      </div>

      <div style={{ marginTop: '20px' }}>
        <h4>Modal Component:</h4>
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        
        <Modal 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)} 
          title="Example Modal"
        >
          <p>This is a reusable modal component.</p>
          <p>It can contain any content and has a close button.</p>
          <Button onClick={() => setModalOpen(false)}>Close</Button>
        </Modal>
      </div>
    </div>
  );
};

// Main Day3 Component
const Day3: React.FC = () => {
  return (
    <div className="day-container">
      <h2 className="day-title">Day 3 - Real Project Essentials</h2>
      
      <ApiIntegrationExample />
      <RoutingExample />
      <FormsExample />
      <ReusableComponentsExample />
    </div>
  );
};

export default Day3;

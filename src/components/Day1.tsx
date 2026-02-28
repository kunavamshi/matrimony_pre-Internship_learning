import React, { useState } from 'react';

// Example 1: Functional Component vs Class Component (Angular Comparison)
const FunctionalComponent: React.FC<{ name: string }> = ({ name }) => {
  return <div>Hello from Functional Component, {name}!</div>;
};

// Example 2: JSX Deep Understanding
const JSXExamples: React.FC = () => {
  const isLoggedIn = true;
  const items = ['Apple', 'Banana', 'Orange'];
  const user = { name: 'John', age: 25 };

  return (
    <div className="example-box">
      <h3 className="example-title">JSX Examples</h3>
      
      {/* JSX vs HTML - className instead of class */}
      <div className="jsx-example">
        <p>JSX uses className instead of class</p>
      </div>

      {/* Expressions inside JSX */}
      <p>User: {user.name}, Age: {user.age}</p>
      <p>2 + 2 = {2 + 2}</p>

      {/* Conditional Rendering */}
      {isLoggedIn ? <p>Welcome back!</p> : <p>Please login</p>}
      {isLoggedIn && <p>You are logged in</p>}

      {/* Fragments */}
      <>
        <p>Fragment example 1</p>
        <p>Fragment example 2</p>
      </>

      {/* Rendering Lists */}
      <ul>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

// Example 3: Props & Component Reusability
interface UserCardProps {
  name: string;
  age?: number; // Optional prop
  email?: string;
  onEdit?: () => void; // Function prop
}

const UserCard: React.FC<UserCardProps> = ({ 
  name, 
  age = 0, // Default prop
  email, 
  onEdit 
}) => {
  return (
    <div className="example-box">
      <h3 className="example-title">User Card - Props Example</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
      {email && <p><strong>Email:</strong> {email}</p>}
      {onEdit && <button onClick={onEdit}>Edit User</button>}
    </div>
  );
};

// Example 4: State Basics
const CounterExample: React.FC = () => {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState('Initial message');

  // Derived state
  const isEven = count % 2 === 0;

  return (
    <div className="example-box">
      <h3 className="example-title">State Management Example</h3>
      <p>Count: {count}</p>
      <p>Is Even: {isEven ? 'Yes' : 'No'}</p>
      <p>Message: {message}</p>
      
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)}>Decrement</button>
      <button onClick={() => setMessage('Updated message!')}>Update Message</button>
    </div>
  );
};

// Example 5: Parent-Child Communication (Lifting State Up)
interface ParentChildExampleProps {}

const ChildComponent: React.FC<{
  value: number;
  onIncrement: () => void;
  onDecrement: () => void;
}> = ({ value, onIncrement, onDecrement }) => {
  return (
    <div className="example-box">
      <h3 className="example-title">Child Component</h3>
      <p>Value from parent: {value}</p>
      <button onClick={onIncrement}>Increment in Parent</button>
      <button onClick={onDecrement}>Decrement in Parent</button>
    </div>
  );
};

const ParentChildExample: React.FC<ParentChildExampleProps> = () => {
  const [sharedValue, setSharedValue] = useState(0);

  const increment = () => setSharedValue(sharedValue + 1);
  const decrement = () => setSharedValue(sharedValue - 1);

  return (
    <div className="example-box">
      <h3 className="example-title">Parent-Child Communication</h3>
      <p>Parent value: {sharedValue}</p>
      <ChildComponent 
        value={sharedValue} 
        onIncrement={increment} 
        onDecrement={decrement} 
      />
    </div>
  );
};

// Example 6: Event Handling
const EventHandlingExample: React.FC = () => {
  const [inputValue, setInputValue] = useState('');
  const [clickCount, setClickCount] = useState(0);
  const [selectedOption, setSelectedOption] = useState('option1');

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleClick = (message: string) => {
    alert(`Button clicked: ${message}`);
    setClickCount(clickCount + 1);
  };

  const handleSelectChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedOption(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); // Prevent default form submission
    console.log('Form submitted with:', inputValue);
    alert(`Form submitted successfully with: ${inputValue}`);
    setInputValue(''); // Clear input after submission
  };

  return (
    <div className="example-box">
      <h3 className="example-title">Event Handling Examples</h3>
      
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Type something..."
        />
        <p>You typed: {inputValue}</p>
        
        <button type="button" onClick={() => handleClick('Hello')}>
          Click Me (with parameter)
        </button>
        
        <p>Button clicked {clickCount} times</p>
        
        <select value={selectedOption} onChange={handleSelectChange}>
          <option value="option1">Option 1</option>
          <option value="option2">Option 2</option>
          <option value="option3">Option 3</option>
        </select>
        
        <p>Selected: {selectedOption}</p>
        
        <button type="submit">Submit Form</button>
      </form>
    </div>
  );
};

// Main Day1 Component
const Day1: React.FC = () => {
  return (
    <div className="day-container">
      <h2 className="day-title">Day 1 - React Fundamentals</h2>
      
      {/* React Architecture & Mindset */}
      <div className="example-box">
        <h3 className="example-title">React Architecture & Mindset</h3>
        <FunctionalComponent name="React Learner" />
        <p><strong>Key Concepts:</strong></p>
        <ul style={{ textAlign: 'left' }}>
          <li>React is a Library, not a Framework (vs Angular)</li>
          <li>Virtual DOM for efficient updates</li>
          <li>Functional components are the modern approach</li>
          <li>Component-based architecture</li>
        </ul>
      </div>

      <JSXExamples />
      <UserCard name="John Doe" age={30} email="john@example.com" />
      <UserCard name="Jane Smith" />
      <CounterExample />
      <ParentChildExample />
      <EventHandlingExample />
    </div>
  );
};

export default Day1;

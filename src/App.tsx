import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Day1 from './components/Day1';
import Day2 from './components/Day2';
import Day3 from './components/Day3';
import Day4 from './components/Day4';
import CodePreviewShowcase from './components/CodePreview';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navigation">
          <h1>React TypeScript Learning Path</h1>
          <div className="nav-links">
            <Link to="/day1">Day 1 - Fundamentals</Link>
            <Link to="/day2">Day 2 - Hooks</Link>
            <Link to="/day3">Day 3 - Real Project</Link>
            <Link to="/day4">Day 4 - Production</Link>
            <Link to="/code-preview">📋 Code Examples</Link>
          </div>
        </nav>
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/day1" element={<Day1 />} />
            <Route path="/day2" element={<Day2 />} />
            <Route path="/day3" element={<Day3 />} />
            <Route path="/day4" element={<Day4 />} />
            <Route path="/code-preview" element={<CodePreviewShowcase />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

function Home() {
  return (
    <div className="day-container">
      <h2>Welcome to React TypeScript Learning</h2>
      <p>This project covers all the essential concepts from your 4-day learning plan:</p>
      <ul>
        <li><strong>Day 1:</strong> React Fundamentals, JSX, Props, State, Events</li>
        <li><strong>Day 2:</strong> Hooks (useEffect, useRef), Custom Hooks, Conditional Rendering</li>
        <li><strong>Day 3:</strong> API Integration, Routing, Forms, Reusable UI</li>
        <li><strong>Day 4:</strong> State Management, Performance, Error Handling, Structure</li>
      </ul>
      <p>Navigate through the days using the menu above to see practical examples of each concept.</p>
    </div>
  );
}

export default App;

# React TypeScript Interfaces Explained

This document explains all interfaces used in your React TypeScript Learning Project to help you understand the code structure.

---

## 📚 Day 1 Interfaces

### UserCardProps
**File**: `src/components/Day1.tsx`
**Purpose**: Defines props for reusable UserCard component
```typescript
interface UserCardProps {
  name: string;           // Required: User's name
  age?: number;           // Optional: User's age (default 0)
  email?: string;          // Optional: User's email
  onEdit?: () => void;   // Optional: Function to call when edit button clicked
}
```

**Usage Example**:
```tsx
<UserCard 
  name="John Doe" 
  age={30} 
  email="john@example.com" 
  onEdit={() => console.log('Edit user')} 
/>
```

---

## 📚 Day 2 Interfaces

### CounterState
**File**: `src/components/Day2.tsx`
**Purpose**: State structure for counter component
```typescript
interface CounterState {
  count: number;
  message: string;
}
```

### UserData
**File**: `src/components/Day2.tsx`
**Purpose**: User data structure
```typescript
interface UserData {
  id: number;
  name: string;
  email: string;
}
```

---

## 📚 Day 3 Interfaces

### User
**File**: `src/components/Day3.tsx`
**Purpose**: User data from API
```typescript
interface User {
  id: number;      // Unique identifier
  name: string;    // User's full name
  email: string;   // User's email address
  phone: string;   // User's phone number
}
```

### Post
**File**: `src/components/Day3.tsx`
**Purpose**: Post data from API
```typescript
interface Post {
  userId: number;   // ID of user who created post
  id: number;       // Unique post identifier
  title: string;    // Post title
  body: string;     // Post content
}
```

### FormData
**File**: `src/components/Day3.tsx`
**Purpose**: Form data structure with validation
```typescript
interface FormData {
  name: string;        // User's name (required)
  email: string;       // User's email (required)
  age: string;         // User's age as string (required)
  newsletter: boolean;  // Newsletter subscription (optional)
}
```

### ButtonProps
**File**: `src/components/Day3.tsx`
**Purpose**: Reusable button component props
```typescript
interface ButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';  // Button style (default: 'primary')
  size?: 'small' | 'medium' | 'large';        // Button size (default: 'medium')
  onClick?: () => void;                           // Click handler (optional)
  children: React.ReactNode;                        // Button content (required)
  disabled?: boolean;                              // Disable button (default: false)
}
```

### CardProps
**File**: `src/components/Day3.tsx`
**Purpose**: Reusable card component props
```typescript
interface CardProps {
  title?: string;           // Card title (optional)
  children: React.ReactNode;   // Card content (required)
  footer?: React.ReactNode;    // Card footer content (optional)
}
```

### ModalProps
**File**: `src/components/Day3.tsx`
**Purpose**: Modal overlay component props
```typescript
interface ModalProps {
  isOpen: boolean;          // Whether modal is visible (required)
  onClose: () => void;      // Function to close modal (required)
  title?: string;           // Modal title (optional)
  children: React.ReactNode;  // Modal content (required)
}
```

---

## 📚 Day 4 Interfaces

### AppContextType
**File**: `src/components/Day4.tsx`
**Purpose**: Global application state management
```typescript
interface AppContextType {
  user: { name: string; email: string } | null;  // Current user or null
  theme: 'light' | 'dark';                      // Current theme
  login: (name: string, email: string) => void;   // Login function
  logout: () => void;                            // Logout function
  toggleTheme: () => void;                        // Theme toggle function
}
```

**Usage Example**:
```tsx
const { user, theme, login, logout, toggleTheme } = useAppContext();

// Login user
login('John Doe', 'john@example.com');

// Toggle theme
toggleTheme();

// Logout user
logout();
```

### ErrorBoundaryState
**File**: `src/components/Day4.tsx`
**Purpose**: Error boundary component state
```typescript
interface ErrorBoundaryState {
  hasError: boolean;    // Whether error occurred
  error: Error | null;  // Error object or null
}
```

### Todo
**File**: `src/components/Day4.tsx`
**Purpose**: Todo item structure for scalable example
```typescript
interface Todo {
  id: number;         // Unique identifier
  title: string;       // Todo description
  completed: boolean;  // Completion status
}
```

---

## 🗄️ ORM Example Interfaces

### User (Sequelize Model)
**File**: `orm-example/index.js`
**Purpose**: Database user model with validations
```typescript
// Sequelize equivalent of TypeScript interface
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
      len: [2, 100]  // Min 2, Max 100 characters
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
});
```

### Post (Sequelize Model)
**File**: `orm-example/index.js`
**Purpose**: Database post model with foreign key
```typescript
const Post = sequelize.define('Post', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  title: {
    type: DataTypes.STRING(200),
    allowNull: false,
    validate: {
      notEmpty: true,
      len: [1, 200]
    }
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  userId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    references: {
      model: User,
      key: 'id'
    }
  }
});
```

---

## 🎯 Key Interface Concepts

### 1. **Required vs Optional Properties**
```typescript
interface Example {
  required: string;    // Must be provided
  optional?: number;   // Can be omitted
}
```

### 2. **Union Types**
```typescript
interface State {
  status: 'loading' | 'success' | 'error';  // Only these values allowed
  user: User | null;                         // User object or null
}
```

### 3. **Function Types**
```typescript
interface Callbacks {
  onClick: () => void;                    // No parameters, no return
  onSubmit: (data: FormData) => boolean;  // Parameter, returns boolean
}
```

### 4. **React Node Type**
```typescript
interface ComponentProps {
  children: React.ReactNode;  // Accepts any renderable content
  header?: React.ReactNode;  // Optional content slot
}
```

### 5. **Generic Interfaces**
```typescript
interface ApiResponse<T> {
  data: T[];           // Generic data array
  loading: boolean;      // Loading state
  error: string | null;  // Error message
}

// Usage
const userResponse: ApiResponse<User> = { data: [], loading: false, error: null };
const postResponse: ApiResponse<Post> = { data: [], loading: false, error: null };
```

---

## 🔍 Interface Benefits

### **Type Safety**
- Prevents runtime errors
- Autocomplete in IDE
- Clear contracts between components

### **Documentation**
- Self-documenting code
- Clear prop requirements
- Easy refactoring

### **IntelliSense**
- Parameter suggestions
- Type checking
- Error prevention

---

## 💡 Best Practices

1. **Descriptive Names**: Use clear, meaningful property names
2. **Optional Properties**: Use `?` for non-required props
3. **Union Types**: Limit values to specific options
4. **Generic Types**: Use `<T>` for reusable interfaces
5. **Comments**: Add JSDoc comments for complex interfaces

This documentation helps you understand the complete structure of your React TypeScript project! 🎉

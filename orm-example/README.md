# Node.js ORM Learning Example

This example demonstrates the essential ORM concepts you need to learn for your 2-hour goal.

## 🎯 Learning Objectives (2 Hours)
By the end of this example, you should be able to:
- ✅ Connect ORM to MySQL
- ✅ Define models
- ✅ Perform CRUD operations
- ✅ Handle one-to-many relationships

## 📋 Prerequisites

1. **Install MySQL** (if not already installed):
   ```bash
   # On Windows: Download from https://dev.mysql.com/downloads/mysql/
   # On Mac: brew install mysql
   # On Ubuntu: sudo apt-get install mysql-server
   ```

2. **Create Database**:
   ```sql
   CREATE DATABASE learning_orm;
   ```

3. **Install Node.js Dependencies**:
   ```bash
   cd orm-example
   npm install
   ```

## ⚙️ Setup

1. **Copy Environment File**:
   ```bash
   cp .env.example .env
   ```

2. **Edit .env file** with your MySQL credentials:
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=your_mysql_username
   DB_PASSWORD=your_mysql_password
   DB_NAME=learning_orm
   ```

## 🚀 Running the Example

```bash
npm start
```

## 📚 What You'll Learn

### 1. Database Connection
```javascript
const sequelize = new Sequelize(database, username, password, {
  host: 'localhost',
  dialect: 'mysql'
});
```

### 2. Model Definition
```javascript
const User = sequelize.define('User', {
  name: {
    type: DataTypes.STRING,
    allowNull: false
  },
  email: {
    type: DataTypes.STRING,
    unique: true,
    validate: { isEmail: true }
  }
});
```

### 3. CRUD Operations

**Create**:
```javascript
const user = await User.create({
  name: 'John Doe',
  email: 'john@example.com'
});
```

**Read**:
```javascript
const users = await User.findAll();
const user = await User.findByPk(1);
```

**Update**:
```javascript
await User.update(
  { name: 'Jane Doe' },
  { where: { id: 1 } }
);
```

**Delete**:
```javascript
await User.destroy({ where: { id: 1 } });
```

### 4. Relationships
```javascript
// One User has Many Posts
User.hasMany(Post, { foreignKey: 'userId' });
Post.belongsTo(User, { foreignKey: 'userId' });

// Query with relationships
const userWithPosts = await User.findByPk(1, {
  include: [{ model: Post, as: 'posts' }]
});
```

## 🗂️ File Structure

```
orm-example/
├── package.json          # Dependencies and scripts
├── .env.example         # Environment variables template
├── .env                # Your actual environment variables (create this)
├── index.js             # Main ORM example file
└── README.md            # This file
```

## 🎯 Key Concepts Covered

1. **Sequelize Setup**: Database connection and configuration
2. **Models**: Defining database tables with validations
3. **Migrations**: Automatic table creation
4. **CRUD**: Create, Read, Update, Delete operations
5. **Relationships**: One-to-many associations
6. **Queries**: Advanced filtering and ordering
7. **Validations**: Data integrity rules

## 🔍 Expected Output

When you run `npm start`, you'll see:
- Database connection status
- Model creation and table sync
- CRUD operations with results
- Relationship queries
- Summary of learned concepts

## 🛠️ Troubleshooting

**Connection Error**:
- Check MySQL is running
- Verify .env credentials
- Ensure database exists

**Module Not Found**:
- Run `npm install`
- Check you're in the orm-example directory

**Permission Denied**:
- Check MySQL user permissions
- Verify database name spelling

## 📖 Next Steps

After mastering these basics, explore:
- Advanced relationships (many-to-many)
- Transactions
- Raw queries
- Performance optimization
- Migrations and seeders

## 💡 Tips for Success

1. **Start Simple**: Focus on basic CRUD first
2. **Understand Relationships**: One-to-many is most common
3. **Practice Validations**: They prevent bad data
4. **Use Console Logs**: See what SQL is generated
5. **Experiment**: Try different queries and conditions

This example gives you exactly what you need for the 2-hour ORM learning goal!

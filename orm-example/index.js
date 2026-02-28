const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

// Initialize Sequelize with database configuration
const sequelize = new Sequelize(
  process.env.DB_NAME || 'learning_orm',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    port: process.env.DB_PORT || 3306,
    logging: console.log // Show SQL queries in console
  }
);

// Define User Model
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
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'users',
  timestamps: true
});

// Define Post Model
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
  },
  createdAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  updatedAt: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  }
}, {
  tableName: 'posts',
  timestamps: true
});

// Define Relationships (One User has Many Posts)
User.hasMany(Post, { foreignKey: 'userId', as: 'posts' });
Post.belongsTo(User, { foreignKey: 'userId', as: 'author' });

// Main function to demonstrate ORM operations
async function main() {
  try {
    console.log('🚀 Starting ORM Example...\n');

    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connection established successfully.');

    // Sync models (create tables if they don't exist)
    await sequelize.sync({ force: true });
    console.log('✅ Database synchronized successfully.\n');

    // ========== CRUD OPERATIONS ==========

    // 1. CREATE - Insert new users
    console.log('📝 CREATE Operations:');
    const user1 = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      age: 30
    });
    console.log('✅ Created user:', user1.toJSON());

    const user2 = await User.create({
      name: 'Jane Smith',
      email: 'jane@example.com',
      age: 25
    });
    console.log('✅ Created user:', user2.toJSON());

    // 2. CREATE - Insert posts for users
    const post1 = await Post.create({
      title: 'My First Post',
      content: 'This is my first post using Sequelize ORM!',
      userId: user1.id
    });
    console.log('✅ Created post:', post1.toJSON());

    const post2 = await Post.create({
      title: 'Learning ORM',
      content: 'ORM makes database operations so much easier!',
      userId: user2.id
    });
    console.log('✅ Created post:', post2.toJSON());

    // 3. READ - Find all users
    console.log('\n📖 READ Operations:');
    const allUsers = await User.findAll({
      attributes: ['id', 'name', 'email', 'age'], // Select specific columns
      order: [['name', 'ASC']] // Order by name
    });
    console.log('✅ All users:', allUsers.map(u => u.toJSON()));

    // 4. READ - Find user by ID with their posts
    const userWithPosts = await User.findByPk(user1.id, {
      include: [{
        model: Post,
        as: 'posts',
        attributes: ['id', 'title', 'createdAt']
      }]
    });
    console.log('✅ User with posts:', userWithPosts.toJSON());

    // 5. READ - Find posts with author information
    const postsWithAuthors = await Post.findAll({
      include: [{
        model: User,
        as: 'author',
        attributes: ['id', 'name', 'email']
      }],
      order: [['createdAt', 'DESC']]
    });
    console.log('✅ Posts with authors:', postsWithAuthors.map(p => p.toJSON()));

    // 6. UPDATE - Update user information
    console.log('\n✏️ UPDATE Operations:');
    const updatedUser = await User.update(
      { age: 31 },
      {
        where: { id: user1.id },
        returning: true
      }
    );
    console.log('✅ Updated user age to 31');

    // 7. UPDATE - Update post title
    await Post.update(
      { title: 'Updated: My First Post' },
      { where: { id: post1.id } }
    );
    console.log('✅ Updated post title');

    // 8. DELETE - Delete a post
    console.log('\n🗑️ DELETE Operations:');
    await Post.destroy({
      where: { id: post2.id }
    });
    console.log('✅ Deleted post with ID:', post2.id);

    // 9. Advanced queries - Find users older than 25
    const adultUsers = await User.findAll({
      where: {
        age: {
          [Sequelize.Op.gte]: 25
        }
      },
      attributes: ['name', 'age'],
      order: [['age', 'DESC']]
    });
    console.log('✅ Users aged 25+:', adultUsers.map(u => u.toJSON()));

    // 10. Count operations
    const userCount = await User.count();
    const postCount = await Post.count();
    console.log(`✅ Total users: ${userCount}, Total posts: ${postCount}`);

    console.log('\n🎉 ORM Example completed successfully!');
    console.log('\n📋 Summary of what you learned:');
    console.log('   • Database connection with Sequelize');
    console.log('   • Model definition with validations');
    console.log('   • Relationships (One-to-Many)');
    console.log('   • CRUD operations (Create, Read, Update, Delete)');
    console.log('   • Advanced queries with conditions');
    console.log('   • Include/join operations');
    console.log('   • Data validation and constraints');

  } catch (error) {
    console.error('❌ Error:', error.message);
  } finally {
    // Close database connection
    await sequelize.close();
    console.log('\n🔌 Database connection closed.');
  }
}

// Run the main function
if (require.main === module) {
  main();
}

module.exports = {
  sequelize,
  User,
  Post
};

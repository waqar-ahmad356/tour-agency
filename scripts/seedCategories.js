const mongoose = require('mongoose');
require('dotenv').config({ path: '../.env.local' });

// Category Schema
const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

const Category = mongoose.model('Category', categorySchema);

// Sample categories
const categories = [
  {
    name: 'Adventure',
    description: 'Thrilling outdoor activities and extreme sports'
  },
  {
    name: 'Beach',
    description: 'Relaxing coastal destinations and water activities'
  },
  {
    name: 'City',
    description: 'Urban exploration and cultural experiences'
  },
  {
    name: 'Luxury',
    description: 'Premium experiences with high-end accommodations'
  },
  {
    name: 'Cultural',
    description: 'Historical sites and cultural immersion'
  },
  {
    name: 'Nature',
    description: 'Wildlife and natural landscapes'
  },
  {
    name: 'Mountain',
    description: 'Highland adventures and scenic mountain views'
  },
  {
    name: 'Safari',
    description: 'Wildlife viewing and African adventures'
  }
];

async function seedCategories() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    // Clear existing categories
    await Category.deleteMany({});
    console.log('Cleared existing categories');

    // Insert new categories
    const insertedCategories = await Category.insertMany(categories);
    console.log(`Inserted ${insertedCategories.length} categories:`);
    insertedCategories.forEach(cat => {
      console.log(`- ${cat.name} (ID: ${cat._id})`);
    });

    console.log('Categories seeded successfully!');
  } catch (error) {
    console.error('Error seeding categories:', error);
  } finally {
    await mongoose.connection.close();
    console.log('Database connection closed');
  }
}

seedCategories();
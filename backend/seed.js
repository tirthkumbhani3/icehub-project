import mongoose from 'mongoose';
import Product from './models/Product.js';
import connectDB from './config/db.js';

connectDB();

const products = [
  {
    name: 'Vanilla Dream',
    description: 'Smooth and creamy classic vanilla ice cream made with real vanilla beans',
    price: 150,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=400&fit=crop'
  },
  {
    name: 'Chocolate Bliss',
    description: 'Rich, decadent dark chocolate ice cream for chocolate lovers',
    price: 180,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=400&fit=crop'
  },
  {
    name: 'Strawberry Sunset',
    description: 'Fresh and fruity strawberry ice cream with real strawberry pieces',
    price: 160,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=400&fit=crop&q=60'
  },
  {
    name: 'Mint Chocolate Chip',
    description: 'Refreshing mint ice cream with chocolate chips',
    price: 170,
    image: 'https://images.unsplash.com/photo-1520763185298-1b434c919eba?w=500&h=400&fit=crop'
  },
  {
    name: 'Butterscotch Crunch',
    description: 'Creamy butterscotch with crunchy toffee bits',
    price: 190,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=400&fit=crop&q=70'
  },
  {
    name: 'Cookies & Cream',
    description: 'Vanilla ice cream loaded with cookie crumbles',
    price: 175,
    image: 'https://images.unsplash.com/photo-1624353365556-3da886ab2738?w=500&h=400&fit=crop'
  },
  {
    name: 'Pistachio Paradise',
    description: 'Luxurious pistachio ice cream with natural green color',
    price: 200,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=400&fit=crop&q=80'
  },
  {
    name: 'Mango Madness',
    description: 'Tropical mango ice cream with real mango pulp',
    price: 165,
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500&h=400&fit=crop&q=70'
  },
  {
    name: 'Coffee Caramel',
    description: 'Smooth coffee ice cream swirled with caramel',
    price: 185,
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500&h=400&fit=crop&q=75'
  },
  {
    name: 'Tutti Frutti',
    description: 'Colorful mix of fruit flavors in every scoop',
    price: 155,
    image: 'https://images.unsplash.com/photo-1577134200900-1f341e2087b5?w=500&h=400&fit=crop&q=85'
  }
];

async function seedDB() {
  try {
    // Clear existing products
    await Product.deleteMany({});
    console.log('✅ Cleared existing products');

    // Insert new products
    const createdProducts = await Product.insertMany(products);
    console.log(`✅ Seeded ${createdProducts.length} products with new images`);

    // Display seeded products
    console.log('\n📸 Seeded Products:');
    createdProducts.forEach((p, i) => {
      console.log(`${i + 1}. ${p.name} - ₹${p.price}`);
    });

    mongoose.connection.close();
    console.log('\n✅ Database seeding complete!');
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDB();

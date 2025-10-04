import 'dotenv/config';
import { connectDB } from '../config/db.js';
import Product from '../models/Product.js';

const demo = [
  { title: 'Aurora Headphones', description: 'Wireless over‑ear with crystal sound.', price: 129.99, image: 'https://images.unsplash.com/photo-1518443952249-147b0e7f3fd8?q=80&w=1200&auto=format&fit=crop', category: 'Audio', rating: 4.5, stock: 20 },
  { title: 'Nebula Smartwatch', description: 'Track health and notifications.', price: 179, image: 'https://images.unsplash.com/photo-1518441902117-f26c0f0b3e3a?q=80&w=1200&auto=format&fit=crop', category: 'Wearables', rating: 4.2, stock: 30 },
  { title: 'Stellar Camera', description: 'Mirrorless 24MP with fast autofocus.', price: 899, image: 'https://images.unsplash.com/photo-1519181245277-cffeb31da2b8?q=80&w=1200&auto=format&fit=crop', category: 'Photography', rating: 4.7, stock: 10 },
  { title: 'Comet Backpack', description: 'Durable everyday carry backpack.', price: 69.5, image: 'https://images.unsplash.com/photo-1514477917009-389c76a86b68?q=80&w=1200&auto=format&fit=crop', category: 'Accessories', rating: 4.1, stock: 50 },
  { title: 'Lumen Desk Lamp', description: 'Dimmable LED with USB charging.', price: 39.99, image: 'https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?q=80&w=1200&auto=format&fit=crop', category: 'Home', rating: 4.3, stock: 40 },
  { title: 'Orbit Mouse', description: 'Ergonomic wireless precision mouse.', price: 49, image: 'https://images.unsplash.com/photo-1585079542156-2755d9c8aff7?q=80&w=1200&auto=format&fit=crop', category: 'Peripherals', rating: 4.0, stock: 60 },
  { title: 'Pulse Keyboard', description: 'Mechanical keyboard with RGB.', price: 89, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?q=80&w=1200&auto=format&fit=crop', category: 'Peripherals', rating: 4.6, stock: 25 },
  { title: 'Nimbus Speaker', description: 'Portable Bluetooth speaker.', price: 59.99, image: 'https://images.unsplash.com/photo-1519677100203-a0e668c92439?q=80&w=1200&auto=format&fit=crop', category: 'Audio', rating: 4.4, stock: 45 },
];

async function main() {
  const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_ecommerce';
  await connectDB(uri);
  await Product.deleteMany({});
  const created = await Product.insertMany(demo);
  console.log(`Seeded ${created.length} products.`);
  process.exit(0);
}

main().catch((err) => { console.error(err); process.exit(1); });

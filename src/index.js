
import dotenv from "dotenv";
dotenv.config();
console.log("JWT Secret Loaded:", process.env.JWT_SECRET);

import { createApp } from './app.js';
import { connectDB } from './config/db.js';

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mern_ecommerce';

async function start() {
  await connectDB(MONGODB_URI);
  const app = createApp();
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
}

start();
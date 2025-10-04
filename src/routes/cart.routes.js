import { Router } from 'express';
import { addToCart, getCart } from '../controllers/cart.controller.js';
import { requireAuth } from '../utils/auth.js';

const router = Router();

router.get('/', requireAuth, getCart);
router.post('/add', requireAuth, addToCart);

export default router;
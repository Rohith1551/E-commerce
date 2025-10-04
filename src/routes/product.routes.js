import { Router } from 'express';
import { listProducts, getProduct, createProduct } from '../controllers/product.controller.js';
import { requireAdmin } from '../utils/auth.js';

const router = Router();

router.get('/', listProducts);
router.get('/:id', getProduct);
router.post('/', requireAdmin, createProduct);

export default router;
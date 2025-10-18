import { Router } from 'express';
import { ProductsController } from '../controllers/ProductsController';

const router = Router();

// GET /api/v1/products - Get all products
router.get('/', ProductsController.getAllProducts);

// GET /api/v1/products/:id - Get product by ID
router.get('/:id', ProductsController.getProductById);

// POST /api/v1/products - Create new product
router.post('/', ProductsController.createProduct);

// PUT /api/v1/products/:id - Update product
router.put('/:id', ProductsController.updateProduct);

// DELETE /api/v1/products/:id - Delete product
router.delete('/:id', ProductsController.deleteProduct);

export default router;

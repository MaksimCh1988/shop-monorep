import { Request, Response } from 'express';
import { Product } from '../models/Product';
import type { CreateProductRequest, UpdateProductRequest } from 'shared';
import { logger } from '../utils/logger';

export class ProductsController {
  static async getAllProducts(req: Request, res: Response): Promise<void> {
    try {
      logger.apiOperation('getAllProducts', { ip: req.ip });
      const products = await Product.getAll();
      logger.apiOperation('getAllProducts success', { count: products.length });
      res.json(products);
    } catch (error) {
      logger.apiError('getAllProducts', error as Error, { ip: req.ip });
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  static async getProductById(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);
      logger.apiOperation('getProductById', { id, ip: req.ip });

      if (isNaN(id)) {
        logger.warn('Invalid product ID provided', {
          id: req.params.id,
          ip: req.ip,
        });
        res.status(400).json({ error: 'Invalid product ID' });
        return;
      }

      const product = await Product.getById(id);

      if (!product) {
        logger.warn('Product not found', { id, ip: req.ip });
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      logger.apiOperation('getProductById success', { id });
      res.json(product);
    } catch (error) {
      logger.apiError('getProductById', error as Error, {
        id: parseInt(req.params.id),
        ip: req.ip,
      });
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  static async createProduct(req: Request, res: Response): Promise<void> {
    try {
      const productData: CreateProductRequest = req.body;

      const requiredFields = ['title', 'price', 'description', 'category'];
      const missingFields = requiredFields.filter(field => !req.body[field]);

      if (missingFields.length > 0) {
        res.status(400).json({
          error: `Missing required fields: ${missingFields.join(', ')}`,
        });
        return;
      }

      const newProduct = await Product.create(productData);
      res.status(201).json(newProduct);
    } catch (error) {
      logger.apiError('createProduct', error as Error, { ip: req.ip });

      if (
        error instanceof Error &&
        error.message.includes('Title is required')
      ) {
        res.status(400).json({ error: error.message });
        return;
      }

      if (error instanceof Error && error.message.includes('Price must be')) {
        res.status(400).json({ error: error.message });
        return;
      }

      if (
        error instanceof Error &&
        error.message.includes('Description is required')
      ) {
        res.status(400).json({ error: error.message });
        return;
      }

      if (
        error instanceof Error &&
        error.message.includes('Category is required')
      ) {
        res.status(400).json({ error: error.message });
        return;
      }

      if (
        error instanceof Error &&
        error.message.includes('Image must be a valid URL')
      ) {
        res.status(400).json({ error: error.message });
        return;
      }

      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  static async updateProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid product ID' });
        return;
      }

      const updateData: UpdateProductRequest = req.body;

      const productExists = await Product.exists(id);
      if (!productExists) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      const updatedProduct = await Product.update(id, updateData);

      if (!updatedProduct) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.json(updatedProduct);
    } catch (error) {
      logger.apiError('updateProduct', error as Error, {
        id: parseInt(req.params.id),
        ip: req.ip,
      });

      if (
        error instanceof Error &&
        (error.message.includes('Title must be') ||
          error.message.includes('Price must be') ||
          error.message.includes('Description must be') ||
          error.message.includes('Category must be') ||
          error.message.includes('Image must be'))
      ) {
        res.status(400).json({ error: error.message });
        return;
      }

      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }

  static async deleteProduct(req: Request, res: Response): Promise<void> {
    try {
      const id = parseInt(req.params.id);

      if (isNaN(id)) {
        res.status(400).json({ error: 'Invalid product ID' });
        return;
      }

      const productExists = await Product.exists(id);
      if (!productExists) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      const deleted = await Product.delete(id);

      if (!deleted) {
        res.status(404).json({ error: 'Product not found' });
        return;
      }

      res.status(204).send();
    } catch (error) {
      logger.apiError('deleteProduct', error as Error, {
        id: parseInt(req.params.id),
        ip: req.ip,
      });
      res.status(500).json({
        error: 'Internal server error',
        message: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
}

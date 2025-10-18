import type {
  Product as ProductInterface,
  CreateProductRequest,
  UpdateProductRequest,
  ProductValidationData,
  ValidationResult,
} from 'shared';
import { validateProduct } from 'shared';
import { Database } from '../utils/database';
import { logger } from '../utils/logger';

export class Product {
  private static db = Database.getInstance();

  static async getAll(): Promise<ProductInterface[]> {
    try {
      logger.dbOperation('getAllProducts');
      const products = this.db.getAllProducts();
      logger.dbOperation('getAllProducts success', { count: products.length });
      return products;
    } catch (error) {
      logger.dbError('getAllProducts', error as Error);
      throw new Error('Failed to fetch products');
    }
  }

  static async getById(id: number): Promise<ProductInterface | null> {
    try {
      logger.dbOperation('getProductById', { id });
      const product = this.db.getProductById(id);
      logger.dbOperation('getProductById success', { id, found: !!product });
      return product || null;
    } catch (error) {
      logger.dbError('getProductById', error as Error, { id });
      throw new Error('Failed to fetch product');
    }
  }

  static async create(
    productData: CreateProductRequest
  ): Promise<ProductInterface> {
    try {
      this.validateCreateData(productData);

      const newProduct = await this.db.createProduct({
        title: productData.title.trim(),
        price: productData.price,
        description: productData.description.trim(),
        category: productData.category.trim(),
        image: productData.image?.trim() || this.getDefaultImage(),
      });

      return newProduct;
    } catch (error) {
      throw new Error(
        `Failed to create product: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  static async update(
    id: number,
    updateData: UpdateProductRequest
  ): Promise<ProductInterface | null> {
    try {
      this.validateUpdateData(updateData);

      const trimmedUpdateData: UpdateProductRequest = {};
      if (updateData.title !== undefined)
        trimmedUpdateData.title = updateData.title.trim();
      if (updateData.description !== undefined)
        trimmedUpdateData.description = updateData.description.trim();
      if (updateData.category !== undefined)
        trimmedUpdateData.category = updateData.category.trim();
      if (updateData.image !== undefined)
        trimmedUpdateData.image = updateData.image.trim();
      if (updateData.price !== undefined)
        trimmedUpdateData.price = updateData.price;

      const updatedProduct = await this.db.updateProduct(id, trimmedUpdateData);

      if (!updatedProduct) {
        return null;
      }

      return updatedProduct;
    } catch (error) {
      throw new Error(
        `Failed to update product: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  static async delete(id: number): Promise<boolean> {
    try {
      return await this.db.deleteProduct(id);
    } catch (error) {
      throw new Error('Failed to delete product');
    }
  }

  static async exists(id: number): Promise<boolean> {
    try {
      const product = this.db.getProductById(id);
      return !!product;
    } catch (error) {
      return false;
    }
  }

  private static getDefaultImage(): string {
    return 'https://placehold.co/400x300/cccccc/969696.png?font=lato';
  }

  private static validateCreateData(data: CreateProductRequest): void {
    const validation = this.validateProductData(data);

    if (!validation.isValid) {
      const firstError = validation.errors[0];
      throw new Error(firstError.message);
    }
  }

  private static validateUpdateData(data: UpdateProductRequest): void {
    const validation = this.validateProductData(data);

    if (!validation.isValid) {
      const firstError = validation.errors[0];
      throw new Error(firstError.message);
    }
  }

  private static validateProductData(
    data: ProductValidationData
  ): ValidationResult {
    return validateProduct(data);
  }
}

import fs from 'fs/promises';
import path from 'path';
import type { Product } from 'shared';
import { logger } from './logger';

const DB_PATH = path.join(__dirname, '../../db.json');

interface DatabaseData {
  products: Product[];
  categories: string[];
}

export class Database {
  private static instance: Database;
  private data: DatabaseData;

  private constructor() {
    this.data = { products: [], categories: [] };
    this.initializeData();
  }

  private async initializeData(): Promise<void> {
    try {
      this.data = await this.loadData();
    } catch (error) {
      logger.error('Failed to initialize database', error as Error);
      this.data = { products: [], categories: [] };
    }
  }

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  private async loadData(): Promise<DatabaseData> {
    try {
      logger.dbOperation('loadData');

      try {
        await fs.access(DB_PATH);
      } catch {
        logger.warn('Database file not found, creating new one', {
          path: DB_PATH,
        });
        const initialData = { products: [], categories: [] };
        await this.saveDataToFile(initialData);
        return initialData;
      }

      const fileContent = await fs.readFile(DB_PATH, 'utf-8');

      if (!fileContent.trim()) {
        logger.warn('Database file is empty, initializing with default data');
        const initialData = { products: [], categories: [] };
        await this.saveDataToFile(initialData);
        return initialData;
      }

      const data = JSON.parse(fileContent);

      if (!data || typeof data !== 'object') {
        throw new Error('Invalid database structure: root must be an object');
      }

      if (!Array.isArray(data.products)) {
        logger.warn('Invalid products array, initializing empty array');
        data.products = [];
      }

      if (!Array.isArray(data.categories)) {
        logger.warn('Invalid categories array, initializing empty array');
        data.categories = [];
      }

      logger.dbOperation('loadData success', {
        productsCount: data.products.length,
        categoriesCount: data.categories.length,
      });
      return data;
    } catch (error) {
      logger.dbError('loadData', error as Error);

      this.createBackupAndInitialize();

      throw new Error(
        `Failed to load database: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  private async saveData(): Promise<void> {
    try {
      logger.dbOperation('saveData');
      await this.saveDataToFile(this.data);
      logger.dbOperation('saveData success');
    } catch (error) {
      logger.dbError('saveData', error as Error);
      throw new Error(
        `Failed to save database: ${
          error instanceof Error ? error.message : 'Unknown error'
        }`
      );
    }
  }

  private async saveDataToFile(data: DatabaseData): Promise<void> {
    try {
      const dir = path.dirname(DB_PATH);
      try {
        await fs.access(dir);
      } catch {
        await fs.mkdir(dir, { recursive: true });
      }

      await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2));
    } catch (error) {
      logger.dbError('saveDataToFile', error as Error);
      throw error;
    }
  }

  private async createBackupAndInitialize(): Promise<void> {
    try {
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const backupPath = `${DB_PATH}.backup.${timestamp}`;

      try {
        await fs.access(DB_PATH);
        await fs.copyFile(DB_PATH, backupPath);
        logger.warn('Database backup created', { backupPath });
      } catch {}

      const initialData = { products: [], categories: [] };
      await this.saveDataToFile(initialData);
      this.data = initialData;

      logger.info('Database initialized with empty data', { backupPath });
    } catch (error) {
      logger.error(
        'Failed to create backup and initialize database',
        error as Error
      );
      this.data = { products: [], categories: [] };
    }
  }

  public getAllProducts(): Product[] {
    return this.data.products;
  }

  public getProductById(id: number): Product | undefined {
    return this.data.products.find(product => product.id === id);
  }

  public async createProduct(
    productData: Omit<Product, 'id' | 'rating'>
  ): Promise<Product> {
    const newId = this.generateUniqueId();

    const newProduct: Product = {
      id: newId,
      ...productData,
      rating: {
        rate: 0,
        count: 0,
      },
    };

    this.data.products.push(newProduct);
    await this.saveData();
    return newProduct;
  }

  private generateUniqueId(): number {
    const maxId =
      this.data.products.length > 0
        ? Math.max(...this.data.products.map(p => p.id))
        : 0;

    let newId = maxId + 1;

    while (this.data.products.some(p => p.id === newId)) {
      newId++;
    }

    return newId;
  }

  public async updateProduct(
    id: number,
    updateData: Partial<Omit<Product, 'id' | 'rating'>>
  ): Promise<Product | null> {
    const productIndex = this.data.products.findIndex(
      product => product.id === id
    );

    if (productIndex === -1) {
      return null;
    }

    this.data.products[productIndex] = {
      ...this.data.products[productIndex],
      ...updateData,
    };

    await this.saveData();
    return this.data.products[productIndex];
  }

  public async deleteProduct(id: number): Promise<boolean> {
    const productIndex = this.data.products.findIndex(
      product => product.id === id
    );

    if (productIndex === -1) {
      return false;
    }

    this.data.products.splice(productIndex, 1);
    await this.saveData();
    return true;
  }

  public getCategories(): string[] {
    return this.data.categories;
  }
}

import React from 'react';
import type { SortOption } from 'shared';
import styles from './ProductsListHeader.module.css';

interface ProductsListHeaderProps {
  sortBy: SortOption;
  onSortChange: (sortBy: SortOption) => void;
  onAddProduct: () => void;
}

const ProductsListHeader: React.FC<ProductsListHeaderProps> = React.memo(
  ({ sortBy, onSortChange, onAddProduct }) => {
    return (
      <div className={styles.header}>
        <h1 className={styles.title}>Менеджер товаров</h1>
        <div className={styles.controls}>
          <select
            value={sortBy}
            onChange={e => onSortChange(e.target.value as SortOption)}
            className={styles.sortSelect}
          >
            <option value="none">Без сортировки</option>
            <option value="price-asc">Цена по возрастанию</option>
            <option value="price-desc">Цена по убыванию</option>
            <option value="rating-asc">Рейтинг по возрастанию</option>
            <option value="rating-desc">Рейтинг по убыванию</option>
          </select>
          <button onClick={onAddProduct} className={styles.addButton}>
            Добавить товар
          </button>
        </div>
      </div>
    );
  }
);

ProductsListHeader.displayName = 'ProductsListHeader';

export default ProductsListHeader;

import React from 'react';
import { useGetProductsQuery } from '../../store/api';
import type { Product } from 'shared';
import ProductCard from '../ProductCard/ProductCard';
import ProductsListHeader from '../ProductsListHeader/ProductsListHeader';
import { useProductSorting } from '../../hooks/useProductSorting';
import styles from './ProductsList.module.css';

interface ProductsListProps {
  onProductClick: (product: Product) => void;
  onAddProduct: () => void;
}

const ProductsList: React.FC<ProductsListProps> = React.memo(
  ({ onProductClick, onAddProduct }) => {
    const { data: products, isLoading, error } = useGetProductsQuery();
    const { sortBy, setSortBy, sortedProducts } = useProductSorting(products);

    if (isLoading) {
      return <div className={styles.loading}>Загрузка товаров...</div>;
    }

    if (error) {
      return <div className={styles.error}>Ошибка загрузки товаров</div>;
    }

    return (
      <div className={styles.container}>
        <ProductsListHeader
          sortBy={sortBy}
          onSortChange={setSortBy}
          onAddProduct={onAddProduct}
        />

        <div className={styles.grid}>
          {sortedProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              onClick={onProductClick}
            />
          ))}
        </div>
      </div>
    );
  }
);

ProductsList.displayName = 'ProductsList';

export default ProductsList;

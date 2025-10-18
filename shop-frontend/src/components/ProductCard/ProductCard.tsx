import React from 'react';
import type { Product } from 'shared';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = React.memo(
  ({ product, onClick }) => {
    const handleClick = React.useCallback(() => {
      onClick(product);
    }, [onClick, product]);

    return (
      <div className={styles.card} onClick={handleClick}>
        <div className={styles.image}>
          <img src={product.image} alt={product.title} />
        </div>
        <div className={styles.info}>
          <h3 className={styles.title}>{product.title}</h3>
          <p className={styles.category}>{product.category}</p>
          <div className={styles.rating}>
            <span className={styles.stars}>★</span>
            <span className={styles.value}>{product.rating.rate}</span>
          </div>
          <div className={styles.price}>${product.price}</div>
        </div>
      </div>
    );
  },
);

ProductCard.displayName = 'ProductCard';

export default ProductCard;

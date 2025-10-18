import React from 'react';
import { useGetCategoriesQuery } from '../../store/api';
import type { Product, CreateProductRequest } from 'shared';
import { useProductForm } from '../../hooks/useProductForm';
import styles from './ProductForm.module.css';

interface ProductFormProps {
  product: Product | null;
  formData: CreateProductRequest;
  isEditMode: boolean;
  onFormDataChange: (formData: CreateProductRequest) => void;
  onSubmit: (e: React.FormEvent, validate: () => boolean) => void;
  onDelete?: () => void;
  onCancel: () => void;
}

const ProductForm: React.FC<ProductFormProps> = ({
  formData,
  isEditMode,
  onFormDataChange,
  onSubmit,
  onDelete,
  onCancel,
}) => {
  const { data: categories } = useGetCategoriesQuery();
  const { handleChange, validate, getError } = useProductForm(
    formData,
    onFormDataChange
  );

  const handleFormSubmit = (e: React.FormEvent) => {
    onSubmit(e, validate);
  };

  return (
    <form onSubmit={handleFormSubmit} className={styles.form}>
      <div className={styles.formGroup}>
        <label htmlFor="title" className={styles.label}>
          Название:
        </label>
        <input
          type="text"
          id="title"
          name="title"
          value={formData.title}
          onChange={handleChange}
          className={styles.input}
          required
        />
        {getError('title') && (
          <span className={styles.error}>{getError('title')}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="price" className={styles.label}>
          Цена:
        </label>
        <input
          type="number"
          id="price"
          name="price"
          value={formData.price}
          onChange={handleChange}
          min="0"
          step="0.01"
          className={styles.input}
          required
        />
        {getError('price') && (
          <span className={styles.error}>{getError('price')}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="description" className={styles.label}>
          Описание:
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          rows={4}
          className={styles.textarea}
          required
        />
        {getError('description') && (
          <span className={styles.error}>{getError('description')}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="category" className={styles.label}>
          Категория:
        </label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={handleChange}
          className={styles.select}
          required
        >
          <option value="">Выберите категорию</option>
          {categories?.map(category => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
        {getError('category') && (
          <span className={styles.error}>{getError('category')}</span>
        )}
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="image" className={styles.label}>
          URL изображения (необязательно):
        </label>
        <input
          type="url"
          id="image"
          name="image"
          value={formData.image || ''}
          onChange={handleChange}
          className={styles.input}
          placeholder="URL изображения (необязательно)"
        />
        {getError('image') && (
          <span className={styles.error}>{getError('image')}</span>
        )}
      </div>

      {formData.image && (
        <div className={styles.formGroup}>
          <label className={styles.label}>Предварительный просмотр:</label>
          <img
            src={formData.image}
            alt="Preview"
            className={styles.imagePreview}
            onError={e => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>
      )}

      <div className={styles.actions}>
        {isEditMode && onDelete && (
          <button
            type="button"
            onClick={onDelete}
            className={styles.deleteButton}
          >
            Удалить
          </button>
        )}
        <button
          type="button"
          onClick={onCancel}
          className={styles.cancelButton}
        >
          Отмена
        </button>
        <button type="submit" className={styles.saveButton}>
          {isEditMode ? 'Сохранить' : 'Добавить'}
        </button>
      </div>
    </form>
  );
};

export default ProductForm;

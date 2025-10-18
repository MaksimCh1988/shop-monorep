import { useState, useEffect, useCallback } from 'react';
import type { Product, CreateProductRequest } from 'shared';
import { useDefaultImage } from './useApiOperations';

export const useProductModal = (
  product: Product | null,
  isEditMode: boolean,
  onClose: () => void,
  onSave: (product: CreateProductRequest) => void,
  onUpdate?: (product: { id: number } & CreateProductRequest) => void,
  onDelete?: (productId: number) => void
) => {
  const defaultImage = useDefaultImage();
  const [formData, setFormData] = useState<CreateProductRequest>({
    title: '',
    price: 0,
    description: '',
    category: '',
    image: defaultImage,
  });

  const resetForm = useCallback(() => {
    setFormData({
      title: '',
      price: 0,
      description: '',
      category: '',
      image: defaultImage,
    });
  }, [defaultImage]);

  useEffect(() => {
    if (product && isEditMode) {
      setFormData({
        title: product.title,
        price: product.price,
        description: product.description,
        category: product.category,
        image: product.image,
      });
    } else if (!isEditMode) {
      resetForm();
    }
  }, [product, isEditMode, resetForm]);

  const handleSubmit = async (e: React.FormEvent, validate: () => boolean) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      if (isEditMode && product && onUpdate) {
        await onUpdate({ id: product.id, ...formData });
      } else {
        await onSave(formData);
        resetForm();
      }
      onClose();
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('Ошибка при сохранении товара:', error);
      }
    }
  };

  const handleDelete = () => {
    if (
      product &&
      onDelete &&
      window.confirm('Вы уверены, что хотите удалить этот товар?')
    ) {
      onDelete(product.id);
      onClose();
    }
  };

  return {
    formData,
    setFormData,
    handleSubmit,
    handleDelete,
  };
};

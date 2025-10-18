import React from 'react';
import type { Product, CreateProductRequest } from 'shared';
import Modal from './Modal/Modal';
import ProductForm from './ProductForm/ProductForm';
import { useProductModal } from '../hooks/useProductModal';

interface ProductModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (product: CreateProductRequest) => void;
  onUpdate?: (product: { id: number } & CreateProductRequest) => void;
  onDelete?: (productId: number) => void;
  isEditMode?: boolean;
}

const ProductModal: React.FC<ProductModalProps> = ({
  product,
  isOpen,
  onClose,
  onSave,
  onUpdate,
  onDelete,
  isEditMode = false,
}) => {
  const { formData, setFormData, handleSubmit, handleDelete } = useProductModal(
    product,
    isEditMode,
    onClose,
    onSave,
    onUpdate,
    onDelete
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={isEditMode ? 'Редактировать товар' : 'Добавить товар'}
    >
      <ProductForm
        product={product}
        formData={formData}
        isEditMode={isEditMode}
        onFormDataChange={setFormData}
        onSubmit={handleSubmit}
        onDelete={isEditMode ? handleDelete : undefined}
        onCancel={onClose}
      />
    </Modal>
  );
};

export default ProductModal;

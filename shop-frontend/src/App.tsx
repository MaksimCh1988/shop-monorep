import { Provider } from 'react-redux';
import { store } from './store';
import ProductsList from './components/ProductsList/ProductsList';
import ProductModal from './components/ProductModal';
import { useAppSelector, useAppDispatch } from './hooks/redux';
import { selectModalState } from './store/selectors';
import {
  openAddProductModal,
  openEditProductModal,
  closeModal,
} from './store/uiSlice';
import {
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} from './store/api';
import { useApiOperations } from './hooks/useApiOperations';
import type { Product } from 'shared';
import './App.css';

function AppContent() {
  const dispatch = useAppDispatch();
  const { selectedProduct, isModalOpen, isEditMode } =
    useAppSelector(selectModalState);
  const [createProductMutation] = useCreateProductMutation();
  const [updateProductMutation] = useUpdateProductMutation();
  const [deleteProductMutation] = useDeleteProductMutation();

  const { createProduct, updateProduct, deleteProduct } = useApiOperations({
    onSuccess: (message) => {
      console.log(message);
    },
    onError: (error) => {
      console.error(error);
    },
  });

  const handleProductClick = (product: Product) => {
    dispatch(openEditProductModal(product));
  };

  const handleAddProduct = () => {
    dispatch(openAddProductModal());
  };

  const handleCloseModal = () => {
    dispatch(closeModal());
  };

  const handleSaveProduct = createProduct(createProductMutation);
  const handleUpdateProduct = updateProduct(updateProductMutation);
  const handleDeleteProduct = deleteProduct(deleteProductMutation);

  return (
    <div className="app">
      <ProductsList
        onProductClick={handleProductClick}
        onAddProduct={handleAddProduct}
      />

      <ProductModal
        product={selectedProduct}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        onSave={handleSaveProduct}
        onUpdate={handleUpdateProduct}
        onDelete={handleDeleteProduct}
        isEditMode={isEditMode}
      />
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;

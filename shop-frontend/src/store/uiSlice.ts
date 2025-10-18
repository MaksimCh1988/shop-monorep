import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from 'shared';

interface UIState {
  selectedProduct: Product | null;
  isModalOpen: boolean;
  isEditMode: boolean;
}

const initialState: UIState = {
  selectedProduct: null,
  isModalOpen: false,
  isEditMode: false,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    openAddProductModal: (state) => {
      state.selectedProduct = null;
      state.isEditMode = false;
      state.isModalOpen = true;
    },
    openEditProductModal: (state, action: PayloadAction<Product>) => {
      state.selectedProduct = action.payload;
      state.isEditMode = true;
      state.isModalOpen = true;
    },
    closeModal: (state) => {
      state.isModalOpen = false;
      state.selectedProduct = null;
      state.isEditMode = false;
    },
  },
});

export const { openAddProductModal, openEditProductModal, closeModal } =
  uiSlice.actions;
export default uiSlice.reducer;

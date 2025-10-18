import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from './index';

export const selectUI = (state: RootState) => state.ui;
export const selectSelectedProduct = (state: RootState) =>
  state.ui.selectedProduct;
export const selectIsModalOpen = (state: RootState) => state.ui.isModalOpen;
export const selectIsEditMode = (state: RootState) => state.ui.isEditMode;

export const selectModalState = createSelector(
  [selectIsModalOpen, selectIsEditMode, selectSelectedProduct],
  (isModalOpen, isEditMode, selectedProduct) => ({
    isModalOpen,
    isEditMode,
    selectedProduct,
  })
);

import { useCallback, useState } from 'react';
import type { CreateProductRequest } from 'shared';
import {
  validateProduct,
  getFieldError,
  type ValidationError,
} from '../utils/validation';

export const useProductForm = (
  formData: CreateProductRequest,
  onFormDataChange: (formData: CreateProductRequest) => void
) => {
  const [errors, setErrors] = useState<ValidationError[]>([]);

  const handleChange = useCallback(
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >
    ) => {
      try {
        const { name, value } = e.target;

        let processedValue: string | number = value;

        if (name === 'price') {
          if (value === '' || value === null || value === undefined) {
            processedValue = 0;
          } else {
            const numValue = parseFloat(value);
            if (isNaN(numValue)) {
              processedValue = value;
            } else {
              processedValue = Math.round(numValue * 100) / 100;
            }
          }
        }

        const newFormData = {
          ...formData,
          [name]: processedValue,
        };
        onFormDataChange(newFormData);

        if (errors.length > 0) {
          const fieldName = name as keyof CreateProductRequest;
          setErrors(prev => prev.filter(error => error.field !== fieldName));
        }
      } catch (error) {
        console.error('Error in handleChange:', error);
        setErrors([
          {
            field: 'general',
            message: 'Ошибка при изменении поля',
          },
        ]);
      }
    },
    [formData, onFormDataChange, errors]
  );

  const validate = useCallback(() => {
    try {
      const validationResult = validateProduct(formData);
      setErrors(validationResult.errors);
      return validationResult.isValid;
    } catch (error) {
      console.error('Validation error:', error);
      setErrors([
        {
          field: 'general',
          message: 'Ошибка валидации данных',
        },
      ]);
      return false;
    }
  }, [formData]);

  const getError = useCallback(
    (field: keyof CreateProductRequest) => getFieldError(errors, field),
    [errors]
  );

  const clearErrors = useCallback(() => {
    setErrors([]);
  }, []);

  return {
    handleChange,
    validate,
    getError,
    clearErrors,
    hasErrors: errors.length > 0,
  };
};

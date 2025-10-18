export interface ValidationError {
  field: string;
  message: string;
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
}

export const isValidUrl = (url: string): boolean => {
  try {
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPrice = (price: number): boolean => {
  return (
    typeof price === 'number' && price >= 0 && !isNaN(price) && isFinite(price)
  );
};

export const isValidString = (str: string, minLength: number = 1): boolean => {
  return typeof str === 'string' && str.trim().length >= minLength;
};

export interface ProductValidationData {
  title?: string;
  price?: number;
  description?: string;
  category?: string;
  image?: string;
}

export const validateProduct = (
  data: ProductValidationData
): ValidationResult => {
  const errors: ValidationError[] = [];

  if (data.title !== undefined) {
    if (!isValidString(data.title, 2)) {
      errors.push({
        field: 'title',
        message: 'Название должно содержать минимум 2 символа',
      });
    }
  }

  if (data.price !== undefined) {
    if (typeof data.price !== 'number') {
      errors.push({
        field: 'price',
        message: 'Цена должна быть числом',
      });
    } else if (!isValidPrice(data.price)) {
      errors.push({
        field: 'price',
        message: 'Цена должна быть положительным числом',
      });
    } else if (data.price > 999999.99) {
      errors.push({
        field: 'price',
        message: 'Цена не может превышать 999,999.99',
      });
    }
  }

  if (data.description !== undefined) {
    if (!isValidString(data.description, 10)) {
      errors.push({
        field: 'description',
        message: 'Описание должно содержать минимум 10 символов',
      });
    }
  }

  if (data.category !== undefined) {
    if (!isValidString(data.category, 1)) {
      errors.push({
        field: 'category',
        message: 'Категория обязательна',
      });
    }
  }

  if (data.image !== undefined && data.image && data.image.trim()) {
    if (!isValidUrl(data.image)) {
      errors.push({
        field: 'image',
        message: 'Введите корректный URL изображения',
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
  };
};

export const getFieldError = (
  errors: ValidationError[],
  field: string
): string | undefined => {
  return errors.find(error => error.field === field)?.message;
};

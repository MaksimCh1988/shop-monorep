import { useCallback } from 'react';
import type {
  CreateProductRequest,
  UpdateProductRequestWithId,
  Product,
} from 'shared';
import { API_CONFIG } from '../config/api';

type MutationTrigger<TArgs, TResult> = (args: TArgs) => {
  unwrap: () => Promise<TResult>;
};

type CreateMutation = MutationTrigger<CreateProductRequest, Product>;
type UpdateMutation = MutationTrigger<UpdateProductRequestWithId, Product>;
type DeleteMutation = MutationTrigger<number, { id: number }>;

interface UseApiOperationsOptions {
  onSuccess?: (message: string) => void;
  onError?: (error: string) => void;
}

export const useApiOperations = (options: UseApiOperationsOptions = {}) => {
  const { onSuccess, onError } = options;

  const handleApiCall = useCallback(
    async <T>(
      apiCall: () => Promise<T>,
      successMessage: string,
      errorMessage: string
    ): Promise<T | undefined> => {
      try {
        const result = await apiCall();
        onSuccess?.(successMessage);
        return result;
      } catch (error) {
        let errorMsg = errorMessage;

        if (error && typeof error === 'object') {
          if ('data' in error && error.data && typeof error.data === 'object') {
            const rtkError = error.data as { message?: string; error?: string };
            errorMsg = rtkError.message || rtkError.error || errorMessage;
          } else if ('message' in error) {
            errorMsg = (error as Error).message;
          } else if ('status' in error) {
            const status = (error as { status: number }).status;
            const httpError = error as {
              data?: { message?: string; error?: string };
            };

            if (httpError.data?.message) {
              errorMsg = httpError.data.message;
            } else if (httpError.data?.error) {
              errorMsg = httpError.data.error;
            } else {
              switch (status) {
                case 400:
                  errorMsg = 'Некорректные данные запроса';
                  break;
                case 401:
                  errorMsg = 'Необходима авторизация';
                  break;
                case 403:
                  errorMsg = 'Доступ запрещен';
                  break;
                case 404:
                  errorMsg = 'Ресурс не найден';
                  break;
                case 409:
                  errorMsg = 'Конфликт данных';
                  break;
                case 422:
                  errorMsg = 'Ошибка валидации данных';
                  break;
                case 429:
                  errorMsg = 'Слишком много запросов, попробуйте позже';
                  break;
                case 500:
                  errorMsg = 'Внутренняя ошибка сервера';
                  break;
                case 502:
                  errorMsg = 'Сервер недоступен';
                  break;
                case 503:
                  errorMsg = 'Сервис временно недоступен';
                  break;
                default:
                  if (status >= 500) {
                    errorMsg = 'Ошибка сервера';
                  } else if (status >= 400) {
                    errorMsg = 'Ошибка клиента';
                  } else {
                    errorMsg = 'Неизвестная ошибка';
                  }
              }
            }
          } else if ('name' in error && (error as Error).name === 'TypeError') {
            errorMsg = 'Ошибка сети. Проверьте подключение к интернету';
          }
        }

        if (import.meta.env.DEV) {
          console.error('API Error:', {
            originalError: error,
            processedMessage: errorMsg,
            timestamp: new Date().toISOString(),
          });
        }

        onError?.(errorMsg);
        throw error;
      }
    },
    [onSuccess, onError]
  );

  const createProduct = useCallback(
    (createMutation: CreateMutation) => (productData: CreateProductRequest) =>
      handleApiCall(
        () => createMutation(productData).unwrap(),
        'Товар успешно создан',
        'Ошибка при создании товара'
      ),
    [handleApiCall]
  );

  const updateProduct = useCallback(
    (updateMutation: UpdateMutation) =>
      (productData: UpdateProductRequestWithId) =>
        handleApiCall(
          () => updateMutation(productData).unwrap(),
          'Товар успешно обновлен',
          'Ошибка при обновлении товара'
        ),
    [handleApiCall]
  );

  const deleteProduct = useCallback(
    (deleteMutation: DeleteMutation) => (productId: number) =>
      handleApiCall(
        () => deleteMutation(productId).unwrap(),
        'Товар успешно удален',
        'Ошибка при удалении товара'
      ),
    [handleApiCall]
  );

  return {
    createProduct,
    updateProduct,
    deleteProduct,
    handleApiCall,
  };
};

export const useDefaultImage = () => {
  return API_CONFIG.defaultImage;
};

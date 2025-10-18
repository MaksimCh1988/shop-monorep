import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import type {
  Product,
  CreateProductRequest,
  UpdateProductRequestWithId,
} from 'shared';
import { API_CONFIG, REQUEST_TIMEOUT } from '../config/api';

const baseQueryWithRetry: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const maxRetries = 3;
  let retryCount = 0;

  while (retryCount < maxRetries) {
    try {
      const result = await fetchBaseQuery({
        baseUrl: API_CONFIG.baseUrl,
        timeout: REQUEST_TIMEOUT,
      })(args, api, extraOptions);

      if (result.data || result.error?.status !== 'FETCH_ERROR') {
        return result;
      }

      if (result.error?.status === 'FETCH_ERROR') {
        retryCount++;
        if (retryCount < maxRetries) {
          const delay = Math.pow(2, retryCount - 1) * 1000;
          await new Promise(resolve => setTimeout(resolve, delay));
          continue;
        }
      }

      return result;
    } catch (error) {
      retryCount++;
      if (retryCount >= maxRetries) {
        throw error;
      }

      const delay = Math.pow(2, retryCount - 1) * 1000;
      await new Promise(resolve => setTimeout(resolve, delay));
    }
  }

  throw new Error('Max retries exceeded');
};

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: baseQueryWithRetry,
  tagTypes: ['Product', 'Category'],
  keepUnusedDataFor: 60,
  refetchOnMountOrArgChange: 30,
  refetchOnFocus: true,
  refetchOnReconnect: true,
  endpoints: builder => ({
    getProducts: builder.query<Product[], void>({
      query: () => API_CONFIG.endpoints.products,
      providesTags: ['Product'],
    }),
    getProduct: builder.query<Product, number>({
      query: id => `${API_CONFIG.endpoints.products}/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Product', id }],
    }),
    getCategories: builder.query<string[], void>({
      query: () => API_CONFIG.endpoints.categories,
      providesTags: ['Category'],
      keepUnusedDataFor: 300,
    }),
    createProduct: builder.mutation<Product, CreateProductRequest>({
      query: newProduct => ({
        url: API_CONFIG.endpoints.products,
        method: 'POST',
        body: newProduct,
      }),
      invalidatesTags: ['Product'],
    }),
    updateProduct: builder.mutation<Product, UpdateProductRequestWithId>({
      query: ({ id, ...patch }) => ({
        url: `${API_CONFIG.endpoints.products}/${id}`,
        method: 'PUT',
        body: patch,
      }),
      invalidatesTags: ['Product'],
    }),
    deleteProduct: builder.mutation<{ id: number }, number>({
      query: id => ({
        url: `${API_CONFIG.endpoints.products}/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Product'],
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetProductQuery,
  useGetCategoriesQuery,
  useCreateProductMutation,
  useUpdateProductMutation,
  useDeleteProductMutation,
} = productsApi;

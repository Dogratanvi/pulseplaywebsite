import { useQuery, useMutation } from "@apollo/react-hooks";
import { toast } from "react-toastify";
import {
  ADD_PRODUCTS,
  ADD_PRODUCT,
  EDIT_PRODUCTS,
  EDIT_PRODUCT,
  ALL_PRODUCTS,
  GET_ALL_PRODUCT,
  ALL_SINGLE_PRODUCTS,
  GET_PRODUCT_BY_ID,
  SORT_PRODUCTS,
  GET_PRODUCTS_SEO,
  EDIT_PRODUCTS_SEO,
} from "@apolloo/queries/product";

export const useGetAllProducts = () => useQuery(ALL_PRODUCTS);
export const getAllProduct = () => useQuery(ALL_PRODUCTS, {});
export const useGetAllProduct = getAllProduct;

export const useGetSingleProducts = (options: any) =>
  useQuery(ALL_SINGLE_PRODUCTS, options);
export const getProductById = (options: any) =>
  useQuery(ALL_SINGLE_PRODUCTS, options);
export const useGetProductById = getProductById;

export const useAddProducts = () =>
  useMutation(ADD_PRODUCTS, {
    update(cache, { data: { addProducts } }) {
      try {
        const result: any = cache.readQuery({
          query: ALL_PRODUCTS,
        });
        const currentList = result?.getAllProducts || [];
        const data = [...currentList, addProducts];

        cache.writeQuery({
          query: ALL_PRODUCTS,
          data: { getAllProducts: [...data] },
        });

        const name = addProducts?.productName || addProducts?.productsName || "Product";
        toast.success(`${name} added to products`);
      } catch (err) {
        console.log(err);
      }
    },
  });

export const useAddProduct = useAddProducts;

export const useEditProducts = () =>
  useMutation(EDIT_PRODUCTS, {
    update(cache, { data: { editProducts } }) {
      try {
        const result: any = cache.readQuery({
          query: ALL_PRODUCTS,
        });

        if (result?.getAllProducts) {
          const arr = [...result.getAllProducts];
          const objIndex = arr.findIndex(
            (set: any) => set.id === editProducts.id
          );
          if (objIndex !== -1) {
            arr[objIndex] = editProducts;
          }

          cache.writeQuery({
            query: ALL_PRODUCTS,
            data: { getAllProducts: [...arr] },
          });
        }
        toast.success("Product updated successfully");
      } catch (err) {
        console.log(err);
      }
    },
  });

export const useEditProduct = useEditProducts;

export const useSortProducts = () =>
  useMutation(SORT_PRODUCTS, {
    update(cache, { data: { sortProducts } }) {
      try {
        cache.writeQuery({
          query: ALL_PRODUCTS,
          data: { getAllProducts: sortProducts },
        });
        toast.success("Products order updated");
      } catch (err) {
        console.log(err);
      }
    },
  });

export const useProductSeo = (options: any) =>
  useQuery(GET_PRODUCTS_SEO, options);

export const useProductEditSeo = () =>
  useMutation(EDIT_PRODUCTS_SEO, {
    update(cache, { data: { editProductsSeo } }) {
      try {
        cache.writeQuery({
          query: GET_PRODUCTS_SEO,
          data: { getProductsSeo: editProductsSeo },
          variables: {
            id: editProductsSeo?.id,
          },
        });
      } catch (err) {
        console.log(err);
      }
    },
  });

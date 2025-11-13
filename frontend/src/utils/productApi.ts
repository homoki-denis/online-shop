import axios from "axios";
import type { Product } from "../types";
import { API_ENDPOINTS } from "@/constants/productForm";

export const productApi = {
  create: async (product: Product) => {
    const response = await axios.post(API_ENDPOINTS.PRODUCTS, product);
    return response.data;
  },

  update: async (id: number, product: Product) => {
    const response = await axios.put(
      `${API_ENDPOINTS.PRODUCTS}/${id}`,
      product
    );
    return response.data;
  },

  delete: async (id: number) => {
    const response = await axios.delete(`${API_ENDPOINTS.PRODUCTS}/${id}`);
    return response.data;
  },
};

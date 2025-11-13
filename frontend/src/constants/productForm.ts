import type { Product } from "@/types";

export const INITIAL_PRODUCT_STATE: Product = {
  name: "",
  description: "",
  category: "",
  subcategory: "",
  seller_name: "",
  price: 0,
  quantity: 0,
};

export const API_ENDPOINTS = {
  PRODUCTS: "http://localhost:8080/api/products",
} as const;

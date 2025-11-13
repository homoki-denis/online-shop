import type { Product } from "../types";

export const formFields: {
  name: keyof Product;
  placeholder: string;
  type?: string;
  required?: boolean;
}[] = [
  { name: "name", placeholder: "Name", required: true },
  { name: "description", placeholder: "Description" },
  { name: "category", placeholder: "Category" },
  { name: "subcategory", placeholder: "Subcategory" },
  { name: "seller_name", placeholder: "Seller" },
  { name: "price", placeholder: "Price", type: "number" },
  { name: "quantity", placeholder: "Quantity", type: "number" },
];

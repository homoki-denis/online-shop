import { INITIAL_PRODUCT_STATE } from "@/constants/productForm";
import type { Product } from "@/types";
import { useState } from "react";

export default function useProductForm() {
  const [product, setProduct] = useState<Product>(INITIAL_PRODUCT_STATE);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type } = e.target;

    setProduct((prev) => ({
      ...prev,
      [name]: type === "number" ? Number(value) : value,
    }));
  };

  const resetForm = () => {
    setProduct(INITIAL_PRODUCT_STATE);
  };

  return {
    product,
    handleChange,
    resetForm,
    setProduct,
  };
}

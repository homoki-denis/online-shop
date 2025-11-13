import { useState, useCallback, useEffect } from "react";
import axios from "axios";
import { useDebounce } from "@uidotdev/usehooks"; // ✅ import din librărie
import type { Product } from "../types";

type Filters = { name: string; minPrice: string; maxPrice: string };

export function useProducts(refresh: boolean) {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<Filters>({
    name: "",
    minPrice: "",
    maxPrice: "",
  });


  const debouncedFilters = useDebounce(filters, 700);

  const fetchProducts = useCallback(async () => {
    try {
      const params: Record<string, string | number> = {};

      if (debouncedFilters.name) params.name = debouncedFilters.name;
      if (debouncedFilters.minPrice && debouncedFilters.maxPrice) {
        params.minPrice = Number(debouncedFilters.minPrice);
        params.maxPrice = Number(debouncedFilters.maxPrice);
      }

      const { data } = await axios.get<Product[]>(
        "http://localhost:8080/api/products",
        { params }
      );

      setProducts(data);
    } catch (err) {
      console.error("Error fetching products:", err);
    }
  }, [debouncedFilters]);


  useEffect(() => {
    fetchProducts();
  }, [fetchProducts, refresh]);

  const updateFilter = useCallback((key: keyof Filters, value: string) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  return { products, filters, fetchProducts, updateFilter };
}

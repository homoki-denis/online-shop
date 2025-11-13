import { useEffect } from "react";
import { useProducts } from "@/hooks/useOverviewProducts";

import OverviewHeading from "./OverviewProducts/OverviewHeading";
import { OverviewProductsList } from "./OverviewProducts/OverviewProductsList";
import OverviewFilterFields from "./OverviewProducts/OverviewFilterFields";

type OverviewProps = {
  refresh: boolean;
};

export default function Overview({ refresh }: OverviewProps) {
  const { products, filters, fetchProducts, updateFilter } =
    useProducts(refresh);

  useEffect(() => {
    fetchProducts();
  }, [refresh, fetchProducts]);

  const handleFilterChange = (key: string, value: string) => {
    updateFilter(key as keyof typeof filters, value);
  };

  return (
    <div className="flex flex-col gap-6">
      <OverviewHeading />

      <OverviewFilterFields
        filters={filters}
        onFilterChange={handleFilterChange}
        onApply={fetchProducts}
      />

      <OverviewProductsList products={products} onChange={fetchProducts} />
    </div>
  );
}

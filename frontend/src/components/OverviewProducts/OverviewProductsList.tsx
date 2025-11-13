import type { Product } from "@/types";
import { OverviewProductCard } from "./OverviewProductCard";
import { useState } from "react";
import { OverviewProductModal } from "./OverviewProductModal";

type OverviewProductsListProps = {
  products: Product[];
  onChange?: () => void;
};

export function OverviewProductsList({
  products,
  onChange,
}: OverviewProductsListProps) {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProduct(null);
    setIsModalOpen(false);
  };

  if (products.length === 0) {
    return (
      <div className="text-center py-10 text-gray-500 italic">
        No products found.
      </div>
    );
  }

  return (
    <>
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {products.map((product) => (
          <div key={product.id} onClick={() => openModal(product)}>
            <OverviewProductCard product={product} />
          </div>
        ))}
      </section>

      {isModalOpen && selectedProduct && (
        <OverviewProductModal
          product={selectedProduct}
          onClose={closeModal}
          onChange={onChange}
        />
      )}
    </>
  );
}

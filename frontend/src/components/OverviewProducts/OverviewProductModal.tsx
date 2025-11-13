import type { Product } from "@/types";
import { productApi } from "@/utils/productApi";

type OverviewProductModalProps = {
  product: Product;
  onClose: () => void;
  onChange?: () => void;
};

export function OverviewProductModal({
  product,
  onClose,
  onChange,
}: OverviewProductModalProps) {
  const handleDelete = async () => {
    if (!product.id) {
      alert("Product ID is missing.");
      return;
    }
    if (confirm(`Are you sure you want to delete "${product.name}"?`)) {
      await productApi.delete(product.id);
      onClose();
      onChange?.();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl relative">
        <button
          className="absolute top-2 right-3 text-gray-500 hover:text-gray-800"
          onClick={onClose}
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
        <p className="text-gray-500 mb-3">{product.description}</p>

        <div className="space-y-1 text-sm text-gray-700">
          <p>
            <strong>Category:</strong> {product.category} /{" "}
            {product.subcategory}
          </p>
          <p>
            <strong>Seller:</strong> {product.seller_name}
          </p>
          <p>
            <strong>Price:</strong> {product.price} lei
          </p>
          <p>
            <strong>Quantity:</strong> {product.quantity}
          </p>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={handleDelete}
            className="bg-red-500 text-white px-4 py-2 rounded-md hover:bg-red-600 transition"
          >
            Delete
          </button>
          <button
            onClick={() => alert("Edit modal coming soon!")}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}

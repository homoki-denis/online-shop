import type { Product } from "@/types";

type OverviewProductCardProps = {
  product: Product;
};

export function OverviewProductCard({ product }: OverviewProductCardProps) {
  return (
    <div className="border border-gray-200 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all bg-white flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-1">
          {product.name}
        </h3>
        <p className="text-sm text-gray-500 mb-3">{product.description}</p>
      </div>

      <div className="flex justify-between items-center mt-auto">
        <span className="text-blue-600 font-medium">{product.price} lei</span>
        <span className="text-gray-400 text-sm">Stoc: {product.quantity}</span>
      </div>

      <p className="text-xs text-gray-400 mt-2 italic">
        Seller: {product.seller_name || "Unknown"}
      </p>
    </div>
  );
}

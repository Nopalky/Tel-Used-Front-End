import { MapPin as Pin } from "lucide-react";
import { Link } from "react-router";
import { fileUrl } from "../api/client";
import { formatRupiah } from "../utils/filterProducts";

export default function Card({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="flex h-full w-full flex-col md:w-50 gap-2 rounded-lg border border-line bg-white p-2.5"
    >
      <img
        src={fileUrl(product.imageUrls[0])}
        alt={product.name}
        className="aspect-square w-full rounded-xl object-cover bg-gray-100"
      />
      <p className="text-sm text-muted">{product.category?.name}</p>
      <p className="line-clamp-2 font-medium leading-snug">{product.name}</p>
      <p className="text-lg font-semibold">{formatRupiah(product.price)}</p>
      <p className="mt-auto flex items-center gap-1.5 text-sm text-muted">
        <Pin className="size-4 fill-red-500 text-white" />
        {product.city}
      </p>
    </Link>
  );
}

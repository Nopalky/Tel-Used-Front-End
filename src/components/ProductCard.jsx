import { MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { fileUrl } from '../api/client'
import { formatRupiah } from '../utils/filterProducts'

function ProductCard({ product }) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="block rounded-lg border border-gray-100 bg-white p-2 shadow-sm transition-shadow hover:shadow-md"
    >
      <img
        src={fileUrl(product.imageUrls[0])}
        alt={product.name}
        className="aspect-square w-full rounded-md bg-gray-100 object-cover"
      />
      <p className="mt-2 text-[10px] text-gray-400">{product.subcategory}</p>
      <h3 className="line-clamp-2 min-h-8 text-xs font-semibold leading-4 text-gray-900">{product.name}</h3>
      <p className="mt-1 text-xs font-bold text-gray-900">{formatRupiah(product.price)}</p>
      <p className="mt-1.5 flex items-center gap-1 text-[10px] text-gray-400">
        <MapPin className="h-3 w-3 text-brand" aria-hidden="true" />
        {product.city}
      </p>
    </Link>
  )
}

export default ProductCard

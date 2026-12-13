import { Heart, ShieldCheck, Truck, ShoppingCart, MessageSquareText } from 'lucide-react'

import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'

import api, { errorMessage, fileUrl, getToken } from '../api/client'
import Card from '../components/Card'
import { formatRupiah } from '../utils/filterProducts'

const shipping = { cost: 'Rp 12.000 - Rp 15.000', courier: 'Sukabirus' }

const ProductDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => setData(res.data))
      .catch((e) => setError(errorMessage(e)))
  }, [id])

  async function addToCart(thenOpenCart) {
    if (!getToken()) return navigate('/login')
    try {
      await api.post('/cart', { productId: Number(id) })
      if (thenOpenCart) navigate('/cart')
      else setNotice('Produk masuk ke keranjang')
    } catch (e) {
      setNotice(errorMessage(e))
    }
  }

  if (error) return <p className="px-4 py-10 md:px-10">{error}</p>

  if (!data) {
    return (
      <div className="flex w-full justify-center py-20">
        <div className="size-8 animate-spin rounded-full border-4 border-gray-200 border-t-brand" />
      </div>
    )
  }

  const item = data.product
  const seller = item.seller
  const lastActive = `Terakhir aktif ${new Date(seller.lastActiveAt).toLocaleDateString('id-ID')}`

  return (
    <>
      <div className="product-detail flex flex-col gap-6 px-4 py-6 md:flex-row md:gap-10 md:px-10 md:py-10">
        <div className="relative w-full shrink-0 md:w-80">
          <img
            src={fileUrl(item.imageUrls[0])}
            alt={item.name}
            className="aspect-square w-full rounded-xl object-cover"
          />
          <button
            type="button"
            aria-label="Add to wishlist"
            className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/70 text-gray-500 hover:text-brand"
          >
            <Heart className="size-4" />
          </button>
        </div>

        <div className="flex flex-1 flex-col gap-5">
          <div className="flex items-start justify-between gap-4">
            <h1 className="text-xl font-semibold">{item.name}</h1>
            <button type="button" className="text-sm text-muted hover:text-brand">
              Laporkan
            </button>
          </div>

          <p className="bg-gray-50 px-6 py-4 text-3xl font-bold text-brand">
            {formatRupiah(item.price)}
          </p>

          <p className="flex items-start gap-2 text-sm">
            <ShieldCheck className="mt-0.5 size-4 shrink-0 fill-brand text-white" />
            Semua pembelian melalui TelUsed dilindungi oleh Perlindungan Pembeli.
          </p>

          <div className="flex gap-6 text-sm">
            <p className="flex items-center gap-2 text-muted">
              Pengiriman <Truck className="size-4" />
            </p>
            <div className="flex flex-col gap-2">
              <p className="flex gap-6">
                <span className="text-muted">Ongkos Kirim</span>
                <span className="font-semibold">{shipping.courier}</span>
              </p>
              <p className="flex gap-6">
                <span className="text-muted">Pengiriman Ke</span>
                <span className="text-muted">{shipping.cost}</span>
              </p>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-3 sm:flex-row sm:justify-center sm:gap-8">
            <button
              type="button"
              onClick={() => addToCart(false)}
              className="flex items-center justify-center gap-2 rounded-md border border-brand bg-brand-soft px-6 py-3 text-sm text-brand hover:bg-brand hover:text-white duration-200 hover:cursor-pointer"
            >
              <ShoppingCart className="size-4" />
              Masukkan Keranjang
            </button>
            <button
              type="button"
              onClick={() => addToCart(true)}
              className="rounded-md bg-brand px-10 py-3 text-sm font-semibold text-white hover:bg-brand-dark duration-200 hover:cursor-pointer"
            >
              Beli Sekarang
            </button>
          </div>
          {notice && <p role="status" className="text-center text-sm text-brand">{notice}</p>}
        </div>
      </div>

      <hr className="border-t border-gray-300" />

      <div className="seller flex flex-wrap items-center gap-4 px-4 py-5 md:px-10">
        <div className="flex size-14 items-center justify-center rounded-full bg-gray-900 text-xl font-bold text-white">
          {seller.username[0].toUpperCase()}
        </div>
        <div className="mr-4">
          <p className="font-semibold">{seller.username}</p>
          <p className="text-sm text-muted">{lastActive}</p>
        </div>
        <button
          type="button"
          className="flex items-center gap-2 rounded-full border border-brand bg-brand-soft px-4 py-1.5 text-sm text-brand hover:cursor-pointer"
        >
          <MessageSquareText className="size-4" />
          Chat Sekarang
        </button>
        <button
          type="button"
          className="rounded-full border border-brand px-4 py-1.5 text-sm text-brand hover:cursor-pointer"
        >
          Kunjungi Toko
        </button>
      </div>

      <hr className="border-t border-gray-300" />

      <div className="description flex flex-col gap-3 px-4 py-6 md:px-10">
        <h3 className="font-semibold">Deskripsi Produk</h3>
        <p className="max-w-3xl text-sm leading-relaxed text-gray-700">{item.description}</p>
      </div>

      <hr className="border-t border-gray-300" />

      <div className="related flex flex-col gap-6 px-4 py-6 md:px-10">
        <h3 className="font-semibold">Anda mungkin menyukai</h3>
        <div className="grid grid-cols-2 items-stretch gap-3 sm:grid-cols-3 md:flex md:flex-wrap md:gap-4">
          {data.similar.map((p) => (
            <Card key={p.id} product={p} />
          ))}
        </div>
      </div>
    </>
  )
}

// A new product gets a fresh page, so nothing from the previous one stays
function ProductDetailRoute() {
  const { id } = useParams()
  return <ProductDetailPage key={id} />
}

export default ProductDetailRoute

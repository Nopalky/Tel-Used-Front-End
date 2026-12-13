import { useEffect, useState } from 'react'
import api, { errorMessage } from '../api/client'

export default function useProducts() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    api
      .get('/products', { params: { limit: 50 } })
      .then((res) => setProducts(res.data.items))
      .catch((e) => setError(errorMessage(e)))
      .finally(() => setLoading(false))
  }, [])

  return { products, loading, error }
}

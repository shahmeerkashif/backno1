import { useEffect, useState } from 'react'
import { api } from '../api/http'

function ProductCard({ p }) {
  return (
    <div className="border border-black/10 p-3">
      <div className="aspect-square bg-black/5 mb-2" />
      <div className="text-sm font-medium">{p.name}</div>
      <div className="text-xs opacity-70">{p.category}</div>
      <div className="mt-1 text-sm">
        {p.isOnSale && p.salePrice ? (
          <>
            <span className="line-through mr-2">Rs {p.price}</span>
            <span className="font-semibold">Rs {p.salePrice}</span>
          </>
        ) : (
          <span>Rs {p.price}</span>
        )}
      </div>
    </div>
  )
}

export default function Home() {
  const [newArrivals, setNewArrivals] = useState([])
  const [sales, setSales] = useState([])

  useEffect(() => {
    Promise.all([
      api.get('/products', { params: { newArrival: true, limit: 6 } }),
      api.get('/products', { params: { onSale: true, limit: 6 } }),
    ]).then(([a, s]) => {
      setNewArrivals(a.data.items || [])
      setSales(s.data.items || [])
    }).catch(() => {})
  }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h2 className="text-xl font-semibold mb-3">New Arrivals</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
        {newArrivals.map((p) => (<ProductCard key={p._id} p={p} />))}
      </div>
      <h2 className="text-xl font-semibold mb-3">Sales</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {sales.map((p) => (<ProductCard key={p._id} p={p} />))}
      </div>
    </div>
  )
}


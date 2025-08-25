import { useEffect, useState } from 'react'
import { api } from '../api/http'
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom'

export default function Products() {
  const params = useParams()
  const { pathname } = useLocation()
  const [sp, setSp] = useSearchParams()
  const [data, setData] = useState({ items: [], total: 0, page: 1, pages: 1 })
  const limit = 12
  const category = params.category

  function fetch() {
    const query = Object.fromEntries(sp.entries())
    if (pathname === '/new') query.newArrival = true
    if (pathname === '/sale') query.onSale = true
    api
      .get('/products', { params: { ...query, category, limit } })
      .then((res) => setData(res.data))
      .catch(() => {})
  }

  useEffect(() => { fetch() }, [category, sp.toString()])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="flex gap-4 mb-6 flex-wrap">
        <input placeholder="Min Price" className="border px-2 py-1" value={sp.get('minPrice') || ''} onChange={(e)=>setSp({ ...Object.fromEntries(sp.entries()), minPrice: e.target.value })} />
        <input placeholder="Max Price" className="border px-2 py-1" value={sp.get('maxPrice') || ''} onChange={(e)=>setSp({ ...Object.fromEntries(sp.entries()), maxPrice: e.target.value })} />
        <select className="border px-2 py-1" value={sp.get('stockStatus') || ''} onChange={(e)=>setSp({ ...Object.fromEntries(sp.entries()), stockStatus: e.target.value })}>
          <option value="">Stock</option>
          <option value="in">In Stock</option>
          <option value="out">Out of Stock</option>
        </select>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {data.items.map((p)=> (
          <Link key={p._id} to={`/product/${p._id}`} className="border border-black/10 p-3 block">
            <div className="aspect-square bg-black/5 mb-2" />
            <div className="text-sm font-medium">{p.name}</div>
            <div className="text-xs opacity-70">{p.category}</div>
          </Link>
        ))}
      </div>
      <div className="mt-6 flex gap-2">
        {Array.from({ length: data.pages }, (_, i) => i + 1).map((p) => (
          <button key={p} className={`px-3 py-1 border ${p === data.page ? 'bg-black text-white' : ''}`} onClick={()=> setSp({ ...Object.fromEntries(sp.entries()), page: p })}>{p}</button>
        ))}
      </div>
    </div>
  )
}


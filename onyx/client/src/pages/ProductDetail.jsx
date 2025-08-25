import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { api } from '../api/http'
import { useCart } from '../store/cart'
import Slider from 'react-slick'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

export default function ProductDetail() {
  const { id } = useParams()
  const [p, setP] = useState(null)
  const addItem = useCart((s) => s.addItem)

  useEffect(() => {
    api.get(`/products/${id}`).then((res) => setP(res.data)).catch(() => {})
  }, [id])

  if (!p) return <div className="p-8">Loading...</div>

  const price = p.isOnSale && p.salePrice ? p.salePrice : p.price

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
      <div>
        {p.images && p.images.length > 0 ? (
          <Slider dots arrows={false} autoplay autoplaySpeed={2500}>
            {p.images.map((img) => (
              <div key={img.url} className="aspect-square bg-black/5" />
            ))}
          </Slider>
        ) : (
          <div className="aspect-square bg-black/5" />
        )}
      </div>
      <div>
        <h1 className="text-2xl font-semibold">{p.name}</h1>
        <div className="mt-2 opacity-70">{p.category}</div>
        <div className="mt-4">
          {p.isOnSale && p.salePrice ? (
            <>
              <span className="line-through mr-2">Rs {p.price}</span>
              <span className="font-semibold">Rs {p.salePrice}</span>
            </>
          ) : (
            <span className="font-semibold">Rs {p.price}</span>
          )}
        </div>
        <p className="mt-4 text-sm leading-6 whitespace-pre-line">{p.description}</p>
        <button className="mt-6 px-4 py-2 bg-black text-white" onClick={()=> addItem(p, 1)}>Add to Cart</button>
      </div>
    </div>
  )
}


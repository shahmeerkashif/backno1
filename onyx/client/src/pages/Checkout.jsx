import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../store/cart'
import { api } from '../api/http'

export default function Checkout() {
  const { items, clear, subtotal } = useCart()
  const [cities, setCities] = useState([])
  const [city, setCity] = useState('')
  const [delivery, setDelivery] = useState(0)
  const [customer, setCustomer] = useState({ name: '', address: '', phone: '', email: '' })
  const [placed, setPlaced] = useState(null)

  useEffect(() => {
    api.get('/delivery-charges').then((res)=> setCities(res.data)).catch(()=>{})
  }, [])

  useEffect(() => {
    const match = cities.find((c)=> c.city === city)
    setDelivery(match ? match.price : 0)
  }, [city, cities])

  const total = useMemo(() => subtotal() + delivery, [subtotal, delivery])

  function placeOrder(e) {
    e.preventDefault()
    const payload = {
      items: items.map(({ product, quantity }) => ({ product: product._id, quantity })),
      deliveryCity: city,
      customer,
    }
    api.post('/orders', payload).then((res)=>{ setPlaced(res.data); clear() }).catch(()=>{})
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 grid md:grid-cols-2 gap-8">
      <form onSubmit={placeOrder} className="space-y-3">
        <h1 className="text-xl font-semibold">Checkout</h1>
        <input className="border px-3 py-2 w-full" placeholder="Name" value={customer.name} onChange={(e)=> setCustomer({ ...customer, name: e.target.value })} required />
        <input className="border px-3 py-2 w-full" placeholder="Address" value={customer.address} onChange={(e)=> setCustomer({ ...customer, address: e.target.value })} required />
        <input className="border px-3 py-2 w-full" placeholder="Phone" value={customer.phone} onChange={(e)=> setCustomer({ ...customer, phone: e.target.value })} required />
        <input className="border px-3 py-2 w-full" placeholder="Email" type="email" value={customer.email} onChange={(e)=> setCustomer({ ...customer, email: e.target.value })} required />
        <select className="border px-3 py-2 w-full" value={city} onChange={(e)=> setCity(e.target.value)} required>
          <option value="">Select City</option>
          {cities.map((c)=> (<option key={c._id} value={c.city}>{c.city}</option>))}
        </select>
        <button type="submit" className="px-4 py-2 bg-black text-white">Place Order</button>
        {placed && <div className="text-green-600">Order placed. ID: {placed._id}</div>}
      </form>
      <div>
        <h2 className="font-semibold mb-2">Summary</h2>
        <div className="space-y-1 text-sm">
          <div>Subtotal: Rs {subtotal()}</div>
          <div>Delivery: Rs {delivery}</div>
          <div className="font-semibold">Total: Rs {total}</div>
        </div>
      </div>
    </div>
  )
}


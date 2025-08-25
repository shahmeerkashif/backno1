import { useEffect, useState } from 'react'
import { api } from '../api/http'

function Section({ title, children }) {
  return (
    <section className="border p-4">
      <h2 className="font-semibold mb-3">{title}</h2>
      {children}
    </section>
  )
}

export default function Admin() {
  const [products, setProducts] = useState([])
  const [charges, setCharges] = useState([])
  const [orders, setOrders] = useState([])

  function refresh() {
    api.get('/products', { params: { limit: 50 } }).then((r)=> setProducts(r.data.items))
    api.get('/delivery-charges').then((r)=> setCharges(r.data))
    api.get('/orders').then((r)=> setOrders(r.data)).catch(()=>{})
  }

  useEffect(()=> { refresh() }, [])

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <h1 className="text-xl font-semibold">Admin Dashboard</h1>
      <Section title="Products">
        <div className="text-sm">Total: {products.length}</div>
      </Section>
      <Section title="Delivery Charges">
        <div className="text-sm">Cities: {charges.length}</div>
      </Section>
      <Section title="Orders">
        <div className="text-sm">Orders: {orders.length}</div>
      </Section>
    </div>
  )
}


import { useEffect, useState } from 'react'
import { api } from '../api/http'

export default function DeliveryCharges() {
  const [rows, setRows] = useState([])
  useEffect(()=> { api.get('/delivery-charges').then((res)=> setRows(res.data)).catch(()=>{}) }, [])
  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold mb-4">Delivery Charges</h1>
      <table className="w-full text-sm border">
        <thead>
          <tr className="bg-black text-white"><th className="p-2 text-left">City</th><th className="p-2 text-left">Price (Rs)</th></tr>
        </thead>
        <tbody>
          {rows.map((r)=> (
            <tr key={r._id} className="odd:bg-black/5">
              <td className="p-2">{r.city}</td>
              <td className="p-2">{r.price}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}


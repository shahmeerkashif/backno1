import { useCart } from '../store/cart'
import { Link } from 'react-router-dom'

export default function Cart() {
  const { items, updateQty, removeItem, subtotal } = useCart()
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-xl font-semibold mb-4">Cart</h1>
      {items.length === 0 ? (
        <div>Cart is empty. <Link to="/products" className="underline">Shop now</Link></div>
      ) : (
        <div className="space-y-4">
          {items.map(({ product, quantity }) => (
            <div key={product._id} className="flex items-center justify-between border p-3">
              <div>
                <div className="font-medium">{product.name}</div>
                <div className="text-sm opacity-70">Rs {product.isOnSale && product.salePrice ? product.salePrice : product.price}</div>
              </div>
              <div className="flex items-center gap-2">
                <input type="number" min="1" value={quantity} onChange={(e)=> updateQty(product._id, Number(e.target.value))} className="w-16 border px-2 py-1" />
                <button onClick={()=> removeItem(product._id)} className="px-3 py-1 border">Remove</button>
              </div>
            </div>
          ))}
          <div className="text-right font-semibold">Subtotal: Rs {subtotal()}</div>
          <div className="text-right"><Link to="/checkout" className="inline-block px-4 py-2 bg-black text-white">Proceed to Checkout</Link></div>
        </div>
      )}
    </div>
  )
}


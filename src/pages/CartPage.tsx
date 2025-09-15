import type { FC } from 'react';
import { useCart } from '@/context/CartContext';
import type { Product } from '@/context/CartContext';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';

// Daftar produk dummy
const products: Product[] = [
  { id: 1, name: "Laptop Pro", price: 1200 },
  { id: 2, name: "Wireless Mouse", price: 25 },
  { id: 3, name: "Mechanical Keyboard", price: 80 },
  { id: 4, name: "4K Monitor", price: 400 },
];

// Komponen untuk menampilkan daftar produk
const ProductList: FC = () => {
    const { addToCart } = useCart();
    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {products.map(product => (
                    <Card key={product.id}>
                        <CardHeader><CardTitle>{product.name}</CardTitle></CardHeader>
                        <CardContent><p>${product.price}</p></CardContent>
                        <CardFooter>
                            <Button onClick={() => addToCart(product)}>Add to Cart</Button>
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    );
};

// Komponen untuk menampilkan isi keranjang
const CartView: FC = () => {
  const { cart, loading, updateQuantity, removeFromCart } = useCart();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Shopping Cart</h2>
      {loading && <p className="text-center">Updating cart...</p>}
      <div className="space-y-4">
        {cart.length > 0 ? (
          cart.map(item => (
            <Card key={item.id} className="flex items-center justify-between p-4">
              <div>
                <p className="font-bold">{item.name}</p>
                <p>${item.price}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</Button>
                <span>{item.quantity}</span>
                <Button size="sm" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</Button>
                <Button variant="destructive" size="sm" onClick={() => removeFromCart(item.id)}>Remove</Button>
              </div>
            </Card>
          ))
        ) : (
          <p>Your cart is empty.</p>
        )}
      </div>
      <h3 className="text-xl font-bold mt-4 text-right">Total: ${total.toFixed(2)}</h3>
    </div>
  );
};

// Halaman utama Cart
const CartPage: FC = () => (
    <div>
        <ProductList />
        <CartView />
    </div>
);

export default CartPage;
import { createContext, useContext, useState } from 'react';
import type { ReactNode, FC } from 'react';
import { useToast } from '@/hooks/use-toast';

// Tipe data untuk item di keranjang
export type Product = { id: number; name: string; price: number; };
export type CartItem = Product & { quantity: number; };

// Tipe untuk nilai context
interface CartContextType {
  cart: CartItem[];
  loading: boolean;
  addToCart: (product: Product) => void;
  updateQuantity: (productId: number, newQuantity: number) => void;
  removeFromCart: (productId: number) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  // Simulasi API call
  const simulateApiCall = () => new Promise(resolve => setTimeout(resolve, 500));

  const addToCart = async (product: Product) => {
    setLoading(true);
    await simulateApiCall();
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.id === product.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevCart, { ...product, quantity: 1 }];
    });
    setLoading(false);
    toast({ title: "Success", description: `${product.name} added to cart.` });
  };

  const removeFromCart = async (productId: number) => {
    setLoading(true);
    await simulateApiCall();
    setCart(prevCart => prevCart.filter(item => item.id !== productId));
    setLoading(false);
  };

  const updateQuantity = async (productId: number, newQuantity: number) => {
    // Optimistic Update
    const originalCart = [...cart];
    const itemToUpdate = cart.find(item => item.id === productId);

    if (!itemToUpdate) return;

    // 1. Update state lokal secara langsung
    const updatedCart = cart.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    ).filter(item => item.quantity > 0); // Hapus jika kuantitas 0
    
    setCart(updatedCart);

    // 2. Lakukan simulasi API call
    try {
      setLoading(true);
      await simulateApiCall();
      // Jika berhasil, tidak perlu melakukan apa-apa, state sudah benar
    } catch (error) {
      // 3. Jika gagal, kembalikan state ke semula
      setCart(originalCart);
      toast({ title: "Error", description: "Failed to update quantity.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <CartContext.Provider value={{ cart, loading, addToCart, updateQuantity, removeFromCart }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
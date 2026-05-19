'use client';

import { useEffect, useMemo, useState } from 'react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabaseClient';

const CART_KEY = 'mango-cart';

type Product = {
  id: string;
  name: string;
  price: number;
  stock: number;
  imageUrl: string;
  description: string;
};

type ProductRow = {
  id: string;
  name: string;
  price: number;
  stock: number;
  image_url: string | null;
  description: string | null;
};

type CartItem = {
  productId: string;
  qty: number;
};

export default function CartPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'stripe'>('cod');
  const [message, setMessage] = useState('');
  const [loadingProducts, setLoadingProducts] = useState(true);

  const stripeEnabled = Boolean(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id,name,price,stock,image_url,description');

      if (!active) return;

      if (error) {
        setProducts([]);
      } else {
        const mapped = (data ?? []).map((product: ProductRow) => ({
          id: product.id,
          name: product.name,
          price: product.price,
          stock: product.stock,
          imageUrl: product.image_url ?? '',
          description: product.description ?? '',
        }));
        setProducts(mapped);
      }

      setLoadingProducts(false);
    };

    const loadCart = () => {
      if (typeof window === 'undefined') return;
      const storedCart = window.localStorage.getItem(CART_KEY);
      if (!storedCart) return;
      try {
        setCartItems(JSON.parse(storedCart) as CartItem[]);
      } catch {
        setCartItems([]);
      }
    };

    loadProducts();
    loadCart();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  const productMap = useMemo(() => {
    return new Map(products.map((product) => [product.id, product]));
  }, [products]);

  const cartDetails = useMemo(() => {
    return cartItems.map((item) => {
      const product = productMap.get(item.productId);
      return {
        item,
        product,
      };
    });
  }, [cartItems, productMap]);

  const total = useMemo(() => {
    return cartDetails.reduce((sum, entry) => {
      const price = entry.product?.price ?? 0;
      return sum + price * entry.item.qty;
    }, 0);
  }, [cartDetails]);

  const updateQty = (productId: string, delta: number) => {
    setCartItems((prev) => {
      const next = prev
        .map((item) =>
          item.productId === productId
            ? { ...item, qty: item.qty + delta }
            : item
        )
        .filter((item) => item.qty > 0);
      return next;
    });
  };

  const removeItem = (productId: string) => {
    setCartItems((prev) => prev.filter((item) => item.productId !== productId));
  };

  const handleCheckout = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage('');

    if (cartItems.length === 0) {
      setMessage('Cart is empty.');
      return;
    }

    if (!name.trim() || !phone.trim() || !address.trim()) {
      setMessage('Please fill in all customer details.');
      return;
    }

    if (paymentMethod === 'stripe' && !stripeEnabled) {
      setMessage('Stripe is not configured. Please use Cash on Delivery.');
      return;
    }

    const outOfStock = cartItems.some((item) => {
      const product = productMap.get(item.productId);
      return !product || product.stock < item.qty;
    });

    if (outOfStock) {
      setMessage('Stock error. Please refresh and try again.');
      return;
    }

    const updatedProducts = products.map((product) => {
      const match = cartItems.find((item) => item.productId === product.id);
      if (!match) return product;
      return { ...product, stock: product.stock - match.qty };
    });

    const response = await fetch('/api/checkout', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        items: cartItems,
        customer: {
          name: name.trim(),
          phone: phone.trim(),
          address: address.trim(),
        },
        paymentMethod,
      }),
    });

    if (!response.ok) {
      const errorPayload = (await response.json().catch(() => null)) as { error?: string } | null;
      setMessage(errorPayload?.error ?? 'Unable to place order.');
      return;
    }

    setProducts(updatedProducts);
    setCartItems([]);
    setName('');
    setPhone('');
    setAddress('');
    setMessage('Order placed successfully.');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-dark to-darker text-slate-100">
      <Header />

      <section className="px-4 py-12 border-b border-slate-800">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl md:text-4xl font-bold mb-3">Cart</h1>
          <p className="text-slate-400">Review your items and place an order.</p>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-[1.2fr,0.8fr]">
          <div className="space-y-4">
            {loadingProducts ? (
              <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
                Loading cart items...
              </div>
            ) : cartItems.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
                Your cart is empty.
              </div>
            ) : (
              cartDetails.map(({ item, product }) => (
                <div key={item.productId} className="rounded-xl border border-slate-800 bg-slate-900/60 p-5">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div>
                      <h3 className="text-lg font-semibold">{product?.name ?? 'Unknown product'}</h3>
                      <p className="text-sm text-slate-400">{product?.description || 'No description'}</p>
                      <p className="text-sm text-yellow-300 mt-2">Price: {product?.price ?? 0}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <button type="button" className="btn btn-secondary" onClick={() => updateQty(item.productId, -1)}>-</button>
                      <span className="min-w-[32px] text-center">{item.qty}</span>
                      <button type="button" className="btn btn-secondary" onClick={() => updateQty(item.productId, 1)}>+</button>
                      <button type="button" className="btn btn-ghost text-red-400" onClick={() => removeItem(item.productId)}>Remove</button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <form onSubmit={handleCheckout} className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
            <h2 className="text-xl font-semibold">Checkout</h2>
            <div className="rounded-lg bg-slate-800/60 p-4">
              <p className="text-sm text-slate-400">Order total</p>
              <p className="text-2xl font-semibold">{total}</p>
            </div>
            <input
              type="text"
              placeholder="Customer name"
              value={name}
              onChange={(event) => setName(event.target.value)}
            />
            <input
              type="text"
              placeholder="Phone"
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
            />
            <textarea
              placeholder="Delivery address"
              value={address}
              onChange={(event) => setAddress(event.target.value)}
              rows={3}
            />
            <div className="space-y-2">
              <p className="text-sm text-slate-400">Payment method</p>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="cod"
                  checked={paymentMethod === 'cod'}
                  onChange={() => setPaymentMethod('cod')}
                />
                Cash on Delivery
              </label>
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="paymentMethod"
                  value="stripe"
                  checked={paymentMethod === 'stripe'}
                  onChange={() => setPaymentMethod('stripe')}
                />
                Stripe (requires setup)
              </label>
            </div>
            {message && <p className="text-sm text-yellow-300">{message}</p>}
            <button type="submit" className="btn btn-primary w-full">
              Place order
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}

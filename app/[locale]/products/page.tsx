'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useLocale } from 'next-intl';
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

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const locale = useLocale();

  useEffect(() => {
    let active = true;

    const loadProducts = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('id,name,price,stock,image_url,description')
        .order('created_at', { ascending: false });

      if (!active) return;

      if (error) {
        setErrorMessage('Unable to load products right now.');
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

      setLoading(false);
    };

    loadProducts();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const storedCart = window.localStorage.getItem(CART_KEY);
    if (!storedCart) return;
    try {
      const parsed = JSON.parse(storedCart) as CartItem[];
      setCartItems(parsed);
    } catch {
      setCartItems([]);
    }
  }, []);

  const cartCount = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.qty, 0);
  }, [cartItems]);

  const addToCart = (product: Product) => {
    if (typeof window === 'undefined') return;
    const storedCart = window.localStorage.getItem(CART_KEY);
    const current = storedCart ? (JSON.parse(storedCart) as CartItem[]) : [];
    const existing = current.find((item) => item.productId === product.id);
    if (existing) {
      existing.qty += 1;
    } else {
      current.push({ productId: product.id, qty: 1 });
    }
    window.localStorage.setItem(CART_KEY, JSON.stringify(current));
    setCartItems(current);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-dark to-darker text-slate-100">
      <Header />

      <section className="px-4 py-12 border-b border-slate-800">
        <div className="mx-auto max-w-7xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Products</h1>
              <p className="text-slate-400">Browse the latest mango products added by the admin.</p>
            </div>
            <Link
              href={`/${locale}/cart`}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-accent/40"
            >
              Cart ({cartCount})
            </Link>
          </div>
        </div>
      </section>

      <section className="px-4 py-12">
        <div className="mx-auto max-w-7xl">
          {loading ? (
            <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
              Loading products...
            </div>
          ) : errorMessage ? (
            <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
              {errorMessage}
            </div>
          ) : products.length === 0 ? (
            <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
              No products yet. Please check back later.
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {products.map((product) => (
                <article
                  key={product.id}
                  className="rounded-xl border border-slate-800 bg-slate-900/60 p-5 hover:border-accent/40 transition"
                >
                  <div className="h-40 rounded-lg overflow-hidden bg-slate-800 mb-4">
                    {product.imageUrl ? (
                      <img
                        src={product.imageUrl}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-500">
                        No image
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                  <p className="text-sm text-slate-400 mb-4">{product.description || 'No description'}</p>
                  <div className="flex items-center justify-between text-sm mb-4">
                    <span className="text-yellow-300 font-semibold">Price: {product.price}</span>
                    <span className="text-slate-400">Stock: {product.stock}</span>
                  </div>
                  <button
                    type="button"
                    className="btn btn-primary w-full"
                    disabled={product.stock <= 0}
                    onClick={() => addToCart(product)}
                  >
                    {product.stock > 0 ? 'Add to cart' : 'Out of stock'}
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}

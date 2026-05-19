'use client';

import { useEffect, useMemo, useState } from 'react';
import type { Session } from '@supabase/supabase-js';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { supabase } from '@/lib/supabaseClient';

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

type OrderItem = {
  productId: string;
  name: string;
  price: number;
  qty: number;
};

type Order = {
  id: string;
  items: OrderItem[];
  total: number;
  paymentMethod: 'cod' | 'stripe';
  status: 'pending' | 'paid' | 'completed';
  customer: {
    name: string;
    phone: string;
    address: string;
  };
  createdAt: string;
};

type OrderRow = {
  id: string;
  total: number;
  payment_method: 'cod' | 'stripe';
  status: 'pending' | 'paid' | 'completed';
  customer_name: string;
  customer_phone: string;
  customer_address: string;
  created_at: string;
  order_items: {
    product_id: string | null;
    name: string;
    price: number;
    qty: number;
  }[] | null;
};

const emptyForm = {
  name: '',
  price: '',
  stock: '',
  imageUrl: '',
  description: '',
};

const mapProductRow = (product: ProductRow): Product => ({
  id: product.id,
  name: product.name,
  price: product.price,
  stock: product.stock,
  imageUrl: product.image_url ?? '',
  description: product.description ?? '',
});

const mapOrderRow = (order: OrderRow): Order => ({
  id: order.id,
  items: (order.order_items ?? []).map((item) => ({
    productId: item.product_id ?? 'unknown',
    name: item.name,
    price: item.price,
    qty: item.qty,
  })),
  total: order.total,
  paymentMethod: order.payment_method,
  status: order.status,
  customer: {
    name: order.customer_name,
    phone: order.customer_phone,
    address: order.customer_address,
  },
  createdAt: order.created_at,
});

export default function AdminDashboardPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [authError, setAuthError] = useState('');
  const [actionMessage, setActionMessage] = useState('');
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ price: '', stock: '', description: '' });

  useEffect(() => {
    let active = true;

    const init = async () => {
      const { data } = await supabase.auth.getSession();
      if (!active) return;
      setSession(data.session ?? null);
    };

    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    let active = true;

    const loadAdminData = async () => {
      if (!session) {
        setIsAdmin(false);
        setProducts([]);
        setOrders([]);
        setLoading(false);
        return;
      }

      setLoading(true);
      setAuthError('');

      const { data: adminRow, error: adminError } = await supabase
        .from('admin_users')
        .select('user_id')
        .eq('user_id', session.user.id)
        .maybeSingle();

      if (!active) return;

      if (adminError || !adminRow) {
        setIsAdmin(false);
        setLoading(false);
        return;
      }

      setIsAdmin(true);

      const [productsResult, ordersResult] = await Promise.all([
        supabase
          .from('products')
          .select('id,name,price,stock,image_url,description')
          .order('created_at', { ascending: false }),
        supabase
          .from('orders')
          .select('id,total,payment_method,status,customer_name,customer_phone,customer_address,created_at,order_items(product_id,name,price,qty)')
          .order('created_at', { ascending: false }),
      ]);

      if (!active) return;

      if (productsResult.error) {
        setAuthError('Unable to load products.');
        setProducts([]);
      } else {
        const mappedProducts = (productsResult.data ?? []).map((product: ProductRow) => mapProductRow(product));
        setProducts(mappedProducts);
      }

      if (ordersResult.error) {
        setAuthError('Unable to load orders.');
        setOrders([]);
      } else {
        const mappedOrders = (ordersResult.data ?? []).map((order: OrderRow) => mapOrderRow(order));
        setOrders(mappedOrders);
      }

      setLoading(false);
    };

    loadAdminData();

    return () => {
      active = false;
    };
  }, [session]);

  const totalInventory = useMemo(() => {
    return products.reduce((sum, product) => sum + product.stock, 0);
  }, [products]);

  const pendingOrders = useMemo(() => {
    return orders.filter((order) => order.status === 'pending').length;
  }, [orders]);

  const totalRevenue = useMemo(() => {
    return orders.reduce((sum, order) => sum + order.total, 0);
  }, [orders]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthError('');

    const { error } = await supabase.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPassword,
    });

    if (error) {
      setAuthError(error.message || 'Unable to sign in.');
    }
  };

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    setSession(null);
    setIsAdmin(false);
  };

  const handleChange = (field: keyof typeof form) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const handleAddProduct = async (event: React.FormEvent) => {
    event.preventDefault();
    setActionMessage('');

    const price = Number(form.price);
    const stock = Number(form.stock);

    if (!form.name.trim() || Number.isNaN(price) || Number.isNaN(stock)) {
      setActionMessage('Please fill in product name, price, and stock.');
      return;
    }

    const { data, error } = await supabase
      .from('products')
      .insert({
        name: form.name.trim(),
        price,
        stock,
        image_url: form.imageUrl.trim(),
        description: form.description.trim(),
      })
      .select('id,name,price,stock,image_url,description')
      .single();

    if (error || !data) {
      setActionMessage('Unable to add product.');
      return;
    }

    setProducts((prev) => [mapProductRow(data as ProductRow), ...prev]);
    setForm(emptyForm);
  };

  const handleDelete = async (id: string) => {
    setActionMessage('');

    const { error } = await supabase.from('products').delete().eq('id', id);
    if (error) {
      setActionMessage('Unable to delete product.');
      return;
    }

    setProducts((prev) => prev.filter((product) => product.id !== id));
  };

  const startEdit = (product: Product) => {
    setEditingId(product.id);
    setEditForm({
      price: product.price.toString(),
      stock: product.stock.toString(),
      description: product.description,
    });
  };

  const handleEditChange = (field: keyof typeof editForm) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEditForm((prev) => ({ ...prev, [field]: event.target.value }));
  };

  const saveEdit = async (id: string) => {
    setActionMessage('');

    const price = Number(editForm.price);
    const stock = Number(editForm.stock);

    if (Number.isNaN(price) || Number.isNaN(stock)) {
      setActionMessage('Price and stock must be numbers.');
      return;
    }

    const { data, error } = await supabase
      .from('products')
      .update({
        price,
        stock,
        description: editForm.description.trim(),
      })
      .eq('id', id)
      .select('id,name,price,stock,image_url,description')
      .single();

    if (error || !data) {
      setActionMessage('Unable to update product.');
      return;
    }

    setProducts((prev) => prev.map((product) => (product.id === id ? mapProductRow(data as ProductRow) : product)));
    setEditingId(null);
  };

  const updateOrderStatus = async (id: string, status: Order['status']) => {
    setActionMessage('');
    const { error } = await supabase.from('orders').update({ status }).eq('id', id);
    if (error) {
      setActionMessage('Unable to update order status.');
      return;
    }
    setOrders((prev) => prev.map((order) => (order.id === id ? { ...order, status } : order)));
  };

  const deleteOrder = async (id: string) => {
    setActionMessage('');
    const { error } = await supabase.from('orders').delete().eq('id', id);
    if (error) {
      setActionMessage('Unable to delete order.');
      return;
    }
    setOrders((prev) => prev.filter((order) => order.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-darker via-dark to-darker text-slate-100">
      <Header />

      <section className="px-4 py-12 border-b border-slate-800">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-3">Admin Dashboard</h1>
              <p className="text-slate-400">Manage products and orders powered by Supabase.</p>
              {authError && <p className="mt-2 text-sm text-yellow-300">{authError}</p>}
              {actionMessage && <p className="mt-2 text-sm text-yellow-300">{actionMessage}</p>}
            </div>
            {session && (
              <button type="button" className="btn btn-secondary" onClick={handleSignOut}>
                Sign out
              </button>
            )}
          </div>

          {isAdmin && (
            <div className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-sm text-slate-400">Total products</p>
                <p className="text-2xl font-semibold">{products.length}</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-sm text-slate-400">Total stock</p>
                <p className="text-2xl font-semibold">{totalInventory}</p>
              </div>
              <div className="rounded-lg border border-slate-800 bg-slate-900/60 p-4">
                <p className="text-sm text-slate-400">Storage</p>
                <p className="text-2xl font-semibold">Supabase</p>
              </div>
            </div>
          )}
        </div>
      </section>

      {!session ? (
        <section className="px-4 py-12">
          <div className="mx-auto max-w-md">
            <form onSubmit={handleLogin} className="rounded-xl border border-slate-800 bg-slate-900/70 p-6 space-y-4">
              <h2 className="text-xl font-semibold">Admin login</h2>
              <input
                type="email"
                placeholder="Email"
                value={loginEmail}
                onChange={(event) => setLoginEmail(event.target.value)}
                required
              />
              <input
                type="password"
                placeholder="Password"
                value={loginPassword}
                onChange={(event) => setLoginPassword(event.target.value)}
                required
              />
              <button type="submit" className="btn btn-primary w-full">
                Sign in
              </button>
            </form>
          </div>
        </section>
      ) : loading ? (
        <section className="px-4 py-12">
          <div className="mx-auto max-w-6xl rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
            Loading admin data...
          </div>
        </section>
      ) : !isAdmin ? (
        <section className="px-4 py-12">
          <div className="mx-auto max-w-6xl rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
            You are signed in, but not an admin. Ask the owner to add your user id to the admin list.
          </div>
        </section>
      ) : (
        <>
          <section className="px-4 py-12">
            <div className="mx-auto max-w-6xl grid gap-8 lg:grid-cols-[360px,1fr]">
              <form onSubmit={handleAddProduct} className="rounded-xl border border-slate-800 bg-slate-900/70 p-6">
                <h2 className="text-xl font-semibold mb-4">Add product</h2>
                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Product name"
                    value={form.name}
                    onChange={handleChange('name')}
                  />
                  <input
                    type="number"
                    placeholder="Price"
                    value={form.price}
                    onChange={handleChange('price')}
                    min="0"
                  />
                  <input
                    type="number"
                    placeholder="Stock"
                    value={form.stock}
                    onChange={handleChange('stock')}
                    min="0"
                  />
                  <input
                    type="text"
                    placeholder="Image URL"
                    value={form.imageUrl}
                    onChange={handleChange('imageUrl')}
                  />
                  <textarea
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange('description')}
                    rows={4}
                  />
                  <button type="submit" className="w-full btn btn-primary">Add product</button>
                </div>
              </form>

              <div className="space-y-4">
                {products.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
                    No products yet. Add your first product using the form.
                  </div>
                ) : (
                  products.map((product) => (
                    <div key={product.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{product.name}</h3>
                          <p className="text-sm text-slate-400">{product.description || 'No description'}</p>
                          <div className="mt-3 flex flex-wrap gap-3 text-sm">
                            <span className="rounded-full bg-yellow-100/10 text-yellow-300 border border-yellow-400/30 px-3 py-1">
                              Price: {product.price}
                            </span>
                            <span className="rounded-full bg-slate-800 px-3 py-1">Stock: {product.stock}</span>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => startEdit(product)}
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost text-red-400 hover:text-red-300"
                            onClick={() => handleDelete(product.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </div>

                      {editingId === product.id && (
                        <div className="mt-4 grid gap-4 md:grid-cols-3">
                          <input
                            type="number"
                            placeholder="Price"
                            value={editForm.price}
                            onChange={handleEditChange('price')}
                            min="0"
                          />
                          <input
                            type="number"
                            placeholder="Stock"
                            value={editForm.stock}
                            onChange={handleEditChange('stock')}
                            min="0"
                          />
                          <input
                            type="text"
                            placeholder="Description"
                            value={editForm.description}
                            onChange={handleEditChange('description')}
                          />
                          <div className="md:col-span-3 flex gap-3">
                            <button
                              type="button"
                              className="btn btn-primary"
                              onClick={() => saveEdit(product.id)}
                            >
                              Save changes
                            </button>
                            <button
                              type="button"
                              className="btn btn-secondary"
                              onClick={() => setEditingId(null)}
                            >
                              Cancel
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          </section>

          <section className="px-4 pb-16">
            <div className="mx-auto max-w-6xl">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-semibold">Orders</h2>
                  <p className="text-slate-400 text-sm">COD and Stripe orders from users.</p>
                </div>
                <div className="flex flex-wrap gap-3 text-sm">
                  <span className="rounded-full bg-slate-800 px-3 py-1">Total: {orders.length}</span>
                  <span className="rounded-full bg-yellow-100/10 text-yellow-300 border border-yellow-400/30 px-3 py-1">Pending: {pendingOrders}</span>
                  <span className="rounded-full bg-slate-800 px-3 py-1">Revenue: {totalRevenue}</span>
                </div>
              </div>

              {orders.length === 0 ? (
                <div className="rounded-xl border border-dashed border-slate-700 p-10 text-center text-slate-400">
                  No orders yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((order) => (
                    <div key={order.id} className="rounded-xl border border-slate-800 bg-slate-900/60 p-6">
                      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                        <div>
                          <h3 className="text-lg font-semibold">{order.id}</h3>
                          <p className="text-sm text-slate-400">{order.createdAt}</p>
                          <div className="mt-3 flex flex-wrap gap-3 text-sm">
                            <span className="rounded-full bg-slate-800 px-3 py-1">Payment: {order.paymentMethod.toUpperCase()}</span>
                            <span className="rounded-full bg-slate-800 px-3 py-1">Status: {order.status}</span>
                            <span className="rounded-full bg-yellow-100/10 text-yellow-300 border border-yellow-400/30 px-3 py-1">Total: {order.total}</span>
                          </div>
                          <div className="mt-3 text-sm text-slate-400">
                            <p>Customer: {order.customer.name}</p>
                            <p>Phone: {order.customer.phone}</p>
                            <p>Address: {order.customer.address}</p>
                          </div>
                          <ul className="mt-4 text-sm text-slate-300 space-y-1">
                            {order.items.map((item) => (
                              <li key={`${order.id}-${item.productId}`}>{item.name} x {item.qty}</li>
                            ))}
                          </ul>
                        </div>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => updateOrderStatus(order.id, 'paid')}
                          >
                            Mark paid
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={() => updateOrderStatus(order.id, 'completed')}
                          >
                            Mark completed
                          </button>
                          <button
                            type="button"
                            className="btn btn-ghost text-red-400 hover:text-red-300"
                            onClick={() => deleteOrder(order.id)}
                          >
                            Delete order
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </section>
        </>
      )}

      <Footer />
    </div>
  );
}

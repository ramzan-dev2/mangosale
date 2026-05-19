import { NextResponse } from 'next/server';
import { getSupabaseServer } from '@/lib/supabaseServer';

type CheckoutItem = {
  productId: string;
  qty: number;
};

type CheckoutPayload = {
  items: CheckoutItem[];
  customer: {
    name: string;
    phone: string;
    address: string;
  };
  paymentMethod: 'cod' | 'stripe';
};

type ProductRow = {
  id: string;
  name: string;
  price: number;
  stock: number;
};

const isValidQty = (qty: number) => Number.isFinite(qty) && qty > 0;

export async function POST(request: Request) {
  let supabaseServer;

  try {
    supabaseServer = getSupabaseServer();
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Missing Supabase server env vars.';
    return NextResponse.json({ error: message }, { status: 500 });
  }

  let payload: CheckoutPayload;

  try {
    payload = (await request.json()) as CheckoutPayload;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON payload.' }, { status: 400 });
  }

  if (!payload?.items?.length) {
    return NextResponse.json({ error: 'Cart is empty.' }, { status: 400 });
  }

  if (!payload.customer?.name?.trim() || !payload.customer?.phone?.trim() || !payload.customer?.address?.trim()) {
    return NextResponse.json({ error: 'Missing customer details.' }, { status: 400 });
  }

  const productIds = payload.items.map((item) => item.productId);

  const { data: products, error: productsError } = await supabaseServer
    .from('products')
    .select('id,name,price,stock')
    .in('id', productIds);

  if (productsError) {
    return NextResponse.json({ error: 'Unable to load products.' }, { status: 500 });
  }

  const productMap = new Map((products ?? []).map((product) => [product.id, product as ProductRow]));

  const invalidItem = payload.items.find((item) => {
    const product = productMap.get(item.productId);
    return !product || !isValidQty(item.qty) || product.stock < item.qty;
  });

  if (invalidItem) {
    return NextResponse.json({ error: 'Stock error. Please refresh and try again.' }, { status: 400 });
  }

  const total = payload.items.reduce((sum, item) => {
    const product = productMap.get(item.productId) as ProductRow;
    return sum + product.price * item.qty;
  }, 0);

  const { data: order, error: orderError } = await supabaseServer
    .from('orders')
    .insert({
      total,
      payment_method: payload.paymentMethod,
      status: 'pending',
      customer_name: payload.customer.name.trim(),
      customer_phone: payload.customer.phone.trim(),
      customer_address: payload.customer.address.trim(),
    })
    .select('id')
    .single();

  if (orderError || !order) {
    return NextResponse.json({ error: 'Unable to create order.' }, { status: 500 });
  }

  const orderItems = payload.items.map((item) => {
    const product = productMap.get(item.productId) as ProductRow;
    return {
      order_id: order.id,
      product_id: product.id,
      name: product.name,
      price: product.price,
      qty: item.qty,
    };
  });

  const { error: itemsError } = await supabaseServer.from('order_items').insert(orderItems);

  if (itemsError) {
    return NextResponse.json({ error: 'Unable to create order items.' }, { status: 500 });
  }

  const stockUpdates = payload.items.map((item) => {
    const product = productMap.get(item.productId) as ProductRow;
    return {
      id: product.id,
      stock: product.stock - item.qty,
    };
  });

  const stockUpdateResults = await Promise.all(
    stockUpdates.map((update) =>
      supabaseServer
        .from('products')
        .update({ stock: update.stock })
        .eq('id', update.id)
    )
  );

  const stockError = stockUpdateResults.find((result) => result.error)?.error;

  if (stockError) {
    return NextResponse.json({ error: 'Unable to update stock.' }, { status: 500 });
  }

  return NextResponse.json({ orderId: order.id });
}

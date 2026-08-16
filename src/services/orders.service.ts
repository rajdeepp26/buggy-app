type Item = { id: string; price: number };

type Order = { id: string; items: Item[] };

const sampleOrders: Record<string, Order> = {
  '1': { id: '1', items: [{ id: 'a', price: 10 }, { id: 'b', price: 20 }] },
  '0': { id: '0', items: [] } // used to trigger the seeded "divide-by-zero / NaN" bug
};

export function getOrder(id: string): Order {
  return sampleOrders[id] || { id, items: [] };
}

export function getOrderAverage(id: string): number {
  const order = getOrder(id);
  // If the order has no items, throw so the global error handler logs it with stack trace.
  if (!order.items || order.items.length === 0) {
    const err: any = new Error(`Cannot compute average for order ${id}: no items`);
    err.status = 400; // treat as client/data error (Bad Request)
    throw err;
  }

  const total = order.items.reduce((s, it) => s + it.price, 0);
  const avg = total / order.items.length;
  return Number(avg.toFixed(2));
}

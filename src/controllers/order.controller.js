export async function listOrders(_req, res) {
  res.json([]);
}

export async function createOrder(_req, res) {
  res.status(201).json({ ok: true });
}
export async function getCart(_req, res) {
  res.json({ items: [] });
}

export async function addToCart(_req, res) {
  res.status(201).json({ ok: true });
}
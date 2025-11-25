import { getPagination } from "../utils/pagination.js";
import {
  fetchOrders,
  fetchOrderById,
  fetchStats,
  searchOrders,
  batchInsertOrders,
} from "../services/orders.services.js";
import { cacheGet, cacheSet } from "../utils/cache.js";

export const getOrders = async (req, res) => {
  const { page = 1, limit = 20 } = req.query;
  const { offset } = getPagination(page, limit);

  const data = await fetchOrders(offset, limit);
  res.json({ page, limit, data });
};

export const getOrderById = async (req, res) => {
  const data = await fetchOrderById(req.params.id);

  if (!data) return res.status(404).json({ msg: "Order not found" });

  res.json(data);
};

export const getStats = async (req, res) => {
  const cached = await cacheGet("order_stats");

  if (cached) return res.json({ cached: true, data: cached });

  const stats = await fetchStats();
  await cacheSet("order_stats", stats, 120);

  res.json({ cached: false, data: stats });
};

export const search = async (req, res) => {
  const { q = "", page = 1, limit = 20 } = req.query;
  const { offset } = getPagination(page, limit);

  const results = await searchOrders(q, offset, limit);
  res.json(results);
};

export const createOrder = async (req, res) => {
  const orders = Array.isArray(req.body) ? req.body : [req.body];

  const saved = await batchInsertOrders(orders);

  res.status(201).json({ inserted: saved.length });
};

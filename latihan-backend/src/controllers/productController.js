const productModel = require("../models/productModel");

const getAll = async (req, res) => {
  const { rows } = await productModel.getAll();
  res.json(rows);
};

const getById = async (req, res) => {
  const { id } = req.params;
  const { rows } = await productModel.getById(id);
  if (!rows.length) return res.status(404).json({ message: "Not found" });
  res.json(rows[0]);
};

const create = async (req, res) => {
  const { name, stock, price } = req.body;
  if (!name || stock == null || price == null)
    return res.status(400).json({ message: "name, stock, price required" });

  const { rows } = await productModel.create({ name, stock, price });
  res.status(201).json(rows[0]);
};

const update = async (req, res) => {
  const { id } = req.params;
  const { name, stock, price } = req.body;
  const { rows } = await productModel.update(id, { name, stock, price });
  if (!rows.length) return res.status(404).json({ message: "Not found" });
  res.json(rows[0]);
};

const remove = async (req, res) => {
  const { id } = req.params;
  const { rows } = await productModel.remove(id);
  if (!rows.length) return res.status(404).json({ message: "Not found" });
  res.json({ message: "Deleted", data: rows[0] });
};

module.exports = { getAll, getById, create, update, remove };

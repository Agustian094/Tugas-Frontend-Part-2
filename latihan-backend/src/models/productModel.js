const db = require("../config/db");

const productModel = {
  getAll: () => db.query("SELECT * FROM product ORDER BY id"),
  getById: (id) => db.query("SELECT * FROM product WHERE id = $1", [id]),
  create: ({ name, stock, price }) =>
    db.query(
      `INSERT INTO product (name, stock, price)
       VALUES ($1, $2, $3)
       RETURNING *`,
      [name, stock, price]
    ),
  update: (id, { name, stock, price }) =>
    db.query(
      `UPDATE product SET name=$1, stock=$2, price=$3 WHERE id=$4 RETURNING *`,
      [name, stock, price, id]
    ),
  remove: (id) => db.query("DELETE FROM product WHERE id=$1 RETURNING *", [id]),
};

module.exports = productModel;

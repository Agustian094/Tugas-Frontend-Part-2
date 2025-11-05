const db = require("../config/db");

const userModel = {
  findByEmail: (email) =>
    db.query("SELECT * FROM users WHERE email = $1", [email]),

  findById: (id) =>
    db.query("SELECT id, name, email, role, fullname, created_at FROM users WHERE id = $1", [id]),

  create: ({ name, email, password, fullname, role }) => {
    return db.query(
      `INSERT INTO users (name, email, password, fullname, role)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, name, email, role, fullname`,
      [name, email, password, fullname || null, role || "user"]
    );
  },
};

module.exports = userModel;

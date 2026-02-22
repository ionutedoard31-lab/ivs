const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'poster_studio',
  waitForConnections: true,
  connectionLimit: 10,
  namedPlaceholders: true
});

async function ensureSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS products (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(150) NOT NULL,
      description TEXT,
      price DECIMAL(10,2) NOT NULL DEFAULT 0,
      updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
  `);

  await pool.query(`
    CREATE TABLE IF NOT EXISTS poster_templates (
      id INT AUTO_INCREMENT PRIMARY KEY,
      template_name VARCHAR(120) NOT NULL UNIQUE,
      title VARCHAR(200) NOT NULL,
      subtitle VARCHAR(255),
      accent_color VARCHAR(20) NOT NULL DEFAULT '#1e40af',
      show_price TINYINT(1) NOT NULL DEFAULT 1,
      printer_name VARCHAR(120),
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB;
  `);
}

async function seedProductsIfEmpty() {
  const [rows] = await pool.query('SELECT COUNT(*) AS count FROM products');
  if (rows[0].count > 0) return;

  await pool.query(
    `INSERT INTO products (name, description, price) VALUES
     ('Cafea boabe premium', 'Aroma intensa, ambalaj 1kg', 89.99),
     ('Ceai verde bio', 'Cutie 50 plicuri', 24.50),
     ('Ciocolata artizanala', '70% cacao, tableta 100g', 18.00)`
  );
}

async function getProducts() {
  const [rows] = await pool.query('SELECT * FROM products ORDER BY id DESC');
  return rows;
}

async function getTemplates() {
  const [rows] = await pool.query('SELECT * FROM poster_templates ORDER BY created_at DESC');
  return rows;
}

async function getTemplateById(id) {
  const [rows] = await pool.query('SELECT * FROM poster_templates WHERE id = :id LIMIT 1', { id });
  return rows[0];
}

async function createTemplate(template) {
  const sql = `
    INSERT INTO poster_templates
      (template_name, title, subtitle, accent_color, show_price, printer_name)
    VALUES
      (:template_name, :title, :subtitle, :accent_color, :show_price, :printer_name)
  `;
  const [result] = await pool.query(sql, template);
  return result.insertId;
}

module.exports = {
  pool,
  ensureSchema,
  seedProductsIfEmpty,
  getProducts,
  getTemplates,
  getTemplateById,
  createTemplate
};

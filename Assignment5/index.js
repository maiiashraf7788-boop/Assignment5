const express = require("express");
const connection = require("./src/database/connection");

const app = express();
const port = 3000;

app.use(express.json());

app.post("/suppliers", (req, res) => {
  const { supplierName, contactNumber } = req.body;

  const query = `
    INSERT INTO suppliers (supplierName, contactNumber)
    VALUES (?, ?)
  `;

  connection.query(query, [supplierName, contactNumber], (err, result) => {
    if (err) return res.status(500).json(err);
    res.status(201).json({ message: "Supplier added successfully" });
  });
});

app.get("/suppliers/f", (req, res) => {
  connection.query(
    `SELECT * FROM suppliers WHERE supplierName LIKE 'F%'`,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});


app.post("/products", (req, res) => {
  const { productName, price, stockQuantity, supplierID } = req.body;

  const query = `
    INSERT INTO products (productName, price, stockQuantity, supplierID)
    VALUES (?, ?, ?, ?)
  `;

  connection.query(
    query,
    [productName, price, stockQuantity, supplierID],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product added successfully" });
    }
  );
});

app.put("/products/:name", (req, res) => {
  const { price } = req.body;
  const productName = req.params.name;

  connection.query(
    `UPDATE products SET price = ? WHERE productName = ?`,
    [price, productName],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product price updated" });
    }
  );
});

app.delete("/products/:name", (req, res) => {
  const productName = req.params.name;

  connection.query(
    `DELETE FROM products WHERE productName = ?`,
    [productName],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Product deleted" });
    }
  );
});


app.get("/products/highest-stock", (req, res) => {
  connection.query(
    `SELECT productName, stockQuantity
     FROM products
     ORDER BY stockQuantity DESC
     LIMIT 1`,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results[0]);
    }
  );
});

app.get("/products/never-sold", (req, res) => {
  connection.query(
    `SELECT p.productName
     FROM products p
     LEFT JOIN sales s ON p.productID = s.productID
     WHERE s.productID IS NULL`,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});


app.post("/sales", (req, res) => {
  const { productID, quantitySold, saleDate } = req.body;

  const query = `
    INSERT INTO sales (productID, quantitySold, saleDate)
    VALUES (?, ?, ?)
  `;

  connection.query(
    query,
    [productID, quantitySold, saleDate],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Sale added successfully" });
    }
  );
});

app.get("/sales/total", (req, res) => {
  connection.query(
    `SELECT p.productName,
            SUM(s.quantitySold) AS totalQuantitySold
     FROM products p
     LEFT JOIN sales s ON p.productID = s.productID
     GROUP BY p.productName`,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});


app.get("/sales", (req, res) => {
  connection.query(
    `SELECT p.productName, s.saleDate, s.quantitySold
     FROM sales s
     JOIN products p ON s.productID = p.productID`,
    (err, results) => {
      if (err) return res.status(500).json(err);
      res.json(results);
    }
  );
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

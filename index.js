require('dotenv').config();

const express = require('express');
const mysql = require('mysql2/promise');
const app = express();

app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST, 
  user: process.env.DB_USER,
  password: process.env.DB_PASS, 
  database: process.env.DB_NAME,
  port: process.env.DB_PORT
});

// CREATE
app.post('/products', async (req,res)=>{
  const {nama, harga} = req.body;
  const [r] = await pool.execute(
    'INSERT INTO products(nama,harga) VALUES (?,?)',
    [nama,harga]
  );
  res.status(201).json({id:r.insertId, nama, harga});
});

// READ ALL
app.get('/products', async (req,res)=>{
  const [rows] = await pool.execute('SELECT * FROM products');
  res.json(rows);
});

// READ ONE
app.get('/products/:id', async (req,res)=>{
  const [rows] = await pool.execute(
    'SELECT * FROM products WHERE id=?',
    [req.params.id]
  );
  if(!rows.length) return res.status(404).json({message:'Not found'});
  res.json(rows[0]);
});

// UPDATE
app.put('/products/:id', async (req,res)=>{
  const {nama, harga} = req.body;
  await pool.execute(
    'UPDATE products SET nama=?, harga=? WHERE id=?',
    [nama,harga,req.params.id]
  );
  const [rows] = await pool.execute(
    'SELECT * FROM products WHERE id=?',
    [req.params.id]
  );
  if(!rows.length) return res.status(404).json({message:'Not found'});
  res.json(rows[0]);
});

// DELETE
app.delete('/products/:id', async (req,res)=>{
  await pool.execute('DELETE FROM products WHERE id=?',[req.params.id]);
  res.status(204).end();
});

app.listen(process.env.PORT, ()=>console.log('Node running on', process.env.PORT));

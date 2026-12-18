require('dotenv').config();

const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;
const CORS_ORIGIN = process.env.CORS_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: CORS_ORIGIN }));
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.post('/api/calculate', (req, res) => {
  const { a, b, operation } = req.body;

  if (
    typeof a !== 'number' ||
    typeof b !== 'number' ||
    !Number.isFinite(a) ||
    !Number.isFinite(b)
  ) {
    return res.status(400).json({
      error: 'Input a dan b harus berupa angka yang valid.',
    });
  }

  const validOperations = ['add', 'subtract', 'multiply', 'divide'];
  if (!validOperations.includes(operation)) {
    return res.status(400).json({
      error: 'Operasi tidak valid. Gunakan add, subtract, multiply, atau divide.',
    });
  }

  if (operation === 'divide' && b === 0) {
    return res.status(400).json({
      error: 'Pembagian dengan nol tidak diperbolehkan.',
    });
  }

  let result;
  switch (operation) {
    case 'add':
      result = a + b;
      break;
    case 'subtract':
      result = a - b;
      break;
    case 'multiply':
      result = a * b;
      break;
    case 'divide':
      result = a / b;
      break;
  }

  return res.json({ a, b, operation, result });
});

app.listen(PORT, () => {
  console.log(`Server berjalan di http://localhost:${PORT}`);
});

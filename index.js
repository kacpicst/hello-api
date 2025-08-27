const express = require('express');
const app = express();

app.use(express.json());

app.get('/health', (req, res) => {
    res.json({ status: 'ok' });
})

app.get('/zdrowie', (req, res) => {
    res.json({ status: "super robota"});
})

const orders = [{ id: 1, item: 'Chair', qty: 2 }];

app.get('/orders', (req, res) => {
  res.json(orders);
});

const PORT = process.env.PORT || 3111;
app.listen(PORT, () => console.log('API listening on http://localhost:${PORT}'));

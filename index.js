// Exemplo com Express
const express = require('express');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Servidor com Express!');
});

app.get('/oi', (req, res) => {
  res.send('Hello Word!');
});

app.listen(port, () => {
  console.log(`Servidor Express rodando em http://localhost:${port}`);
});

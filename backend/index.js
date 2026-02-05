const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors()); // This lets your React app talk to this API
app.use(express.json());

app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello from the Pi's Backend!" });
});

const PORT = 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on http://0.0.0.0:${PORT}`);
});
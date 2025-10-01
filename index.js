const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Enable CORS for all origins (so frontend can call this API)
app.use(cors());
app.use(express.json());

// Sample API route
app.get('/api/hello', (req, res) => {
  res.json({ message: "Hello from Backend!" });
});

// Bind to 0.0.0.0 so Docker can expose it outside the container
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Backend running on http://0.0.0.0:${PORT}`);
});

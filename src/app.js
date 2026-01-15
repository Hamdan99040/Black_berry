const express = require('express'); // This looks inside node_modules
const app = express();
const port = 3000;

// This tells the server to send JSON data instead of plain text
app.get('/', (req, res) => {
  res.json({
    status: "Success",
    message: "Now using Express and node_modules!",
    environment: "Local PC"
  });
});

app.listen(port, () => {
  console.log(`Express server running at http://localhost:${port}`);
});